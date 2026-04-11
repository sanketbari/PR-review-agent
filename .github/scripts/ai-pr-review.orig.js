const fs = require('fs');
const https = require('https');
const { execSync } = require('child_process');
const path = require('path');

const HF_API_TOKEN = process.env.HF_API_TOKEN;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const EVENT_PATH = process.env.GITHUB_EVENT_PATH;
const REPO = process.env.GITHUB_REPOSITORY;

if (!HF_API_TOKEN || !GITHUB_TOKEN || !EVENT_PATH || !REPO) {
  console.error('Missing required environment variables: HF_API_TOKEN, GITHUB_TOKEN, GITHUB_EVENT_PATH, GITHUB_REPOSITORY');
  process.exit(1);
}

function run(command) {
  console.log(`> ${command}`);
  return execSync(command, { stdio: 'inherit' });
}

function apiRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: data ? JSON.parse(data) : null });
        } catch (error) {
          reject(new Error(`Invalid JSON response: ${error.message}\n${data}`));
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

function getEvent() {
  return JSON.parse(fs.readFileSync(EVENT_PATH, 'utf8'));
}

async function fetchPullRequest(prNumber) {
  const [owner, repo] = REPO.split('/');
  const options = {
    hostname: 'api.github.com',
    path: `/repos/${owner}/${repo}/pulls/${prNumber}`,
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'User-Agent': 'ai-pr-review',
      Accept: 'application/vnd.github.v3+json',
    },
  };

  const response = await apiRequest(options);
  if (response.status !== 200) {
    throw new Error(`Failed to fetch PR: ${response.status}`);
  }
  return response.body;
}

async function createPullRequest(title, body, head, base) {
  const [owner, repo] = REPO.split('/');
  const options = {
    hostname: 'api.github.com',
    path: `/repos/${owner}/${repo}/pulls`,
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'User-Agent': 'ai-pr-review',
      Accept: 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
  };

  const response = await apiRequest(options, { title, body, head, base });
  if (![200, 201].includes(response.status)) {
    throw new Error(`Failed to create fix PR: ${response.status} ${JSON.stringify(response.body)}`);
  }

  return response.body;
}

async function commentOnPR(prNumber, commentBody) {
  const [owner, repo] = REPO.split('/');
  const options = {
    hostname: 'api.github.com',
    path: `/repos/${owner}/${repo}/issues/${prNumber}/comments`,
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'User-Agent': 'ai-pr-review',
      Accept: 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
  };

  const response = await apiRequest(options, { body: commentBody });

  if (![200, 201].includes(response.status)) {
    throw new Error(`Failed to comment on PR: ${response.status} ${JSON.stringify(response.body)}`);
  }

  return response.body;
}

function callHuggingFace(prompt) {
  return new Promise((resolve, reject) => {
    const payload = {
      inputs: prompt,
      parameters: {
        max_new_tokens: 512,
        temperature: 0.2,
      },
    };

    const options = {
      hostname: 'api-inference.huggingface.co',
      path: '/models/bigcode/starcoder',
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.error) {
            return reject(new Error(`Hugging Face error: ${parsed.error}`));
          }
          if (Array.isArray(parsed) && parsed[0]?.generated_text) {
            return resolve(parsed[0].generated_text);
          }
          if (typeof parsed?.generated_text === 'string') {
            return resolve(parsed.generated_text);
          }
          if (typeof parsed === 'string') {
            return resolve(parsed);
          }
          reject(new Error(`Unexpected Hugging Face response format: ${data}`));
        } catch (error) {
          reject(new Error(`Failed to parse HF response: ${error.message}\n${data}`));
        }
      });
    });

    req.on('error', reject);
    req.write(JSON.stringify(payload));
    req.end();
  });
}

(async function main() {
  try {
    const event = getEvent();
    const pullRequest = event.pull_request;
    if (!pullRequest) {
      throw new Error('This action must be triggered by a pull_request event.');
    }

    const prNumber = pullRequest.number;
    const baseRef = pullRequest.base.ref;
    const headRef = pullRequest.head.ref;
    const prTitle = pullRequest.title;
    const prBody = pullRequest.body || 'No description provided.';

    console.log(`PR #${prNumber}: ${prTitle}`);

    run('git config user.name "AI Reviewer"');
    run('git config user.email "ai-reviewer@github-actions.local"');

    console.log(`Fetching base branch ${baseRef}...`);
    run(`git fetch origin ${baseRef}:${baseRef}`);

    const diff = execSync(`git diff origin/${baseRef}...HEAD`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    const diffSnippet = diff.length > 10000 ? diff.slice(0, 10000) + '\n...[truncated]' : diff;

    const prompt = `You are an expert code reviewer. Review the following PR and provide:\n1. Key issues or bugs.\n2. Suggestions for improvement.\n3. A concise code-fix plan.\n\nPR title: ${prTitle}\nPR description: ${prBody}\n\nDiff:\n${diffSnippet}\n\nProvide a clear review analysis and a short code-fix summary.`;

    const aiReview = await callHuggingFace(prompt);
    console.log('AI review completed.');

    const reviewBranch = `ai-fix/pr-${prNumber}-${Date.now()}`;
    run(`git checkout -b ${reviewBranch}`);

    const reviewFilePath = path.join('.github', `AI_PR_REVIEW_${prNumber}.md`);
    const reviewFileContent = `# AI Review for PR #${prNumber}\n\n## Pull Request\n**${prTitle}**\n\n${prBody}\n\n## AI Review Summary\n${aiReview}\n\n---\nGenerated by the AI PR review workflow.\n`;
    fs.writeFileSync(reviewFilePath, reviewFileContent, 'utf8');

    run(`git add ${reviewFilePath}`);
    run(`git commit -m "Add AI review summary for PR #${prNumber}"`);
    run(`git push origin ${reviewBranch}`);

    const fixPr = await createPullRequest(
      `AI review: fix PR for #${prNumber}`,
      `This PR contains the AI review summary and suggested next steps for PR #${prNumber}.\n\n${aiReview}`,
      reviewBranch,
      headRef
    );

    await commentOnPR(prNumber, `✅ AI review completed for this PR.\n\n**Review summary:**\n${aiReview}\n\n**Fix PR created:** ${fixPr.html_url}`);

    console.log(`Fix PR created: ${fixPr.html_url}`);
  } catch (error) {
    console.error('Error during AI PR review workflow:', error);
    process.exit(1);
  }
})();

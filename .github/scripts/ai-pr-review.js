const fs = require('fs');
const https = require('https');
const { execSync } = require('child_process');
const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const github = require('../../lib/github');
const promptLib = require('../../lib/prompt');
const hf = require('../../lib/model/hf-client');

const EVENT_PATH = process.env.GITHUB_EVENT_PATH;

if (!EVENT_PATH) {
  console.error('Missing required environment variable: GITHUB_EVENT_PATH');
  process.exit(1);
}

function run(command) {
  console.log(`> ${command}`);
  return execSync(command, { stdio: 'inherit' });
}

function getEvent() {
  return JSON.parse(fs.readFileSync(EVENT_PATH, 'utf8'));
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
    const prTitle = pullRequest.title || '';
    const prBody = pullRequest.body || 'No description provided.';

    console.log(`PR #${prNumber}: ${prTitle}`);

    // fetch base for a clean diff
    if (baseRef) {
      console.log(`Fetching base branch ${baseRef}...`);
      try { run(`git fetch origin ${baseRef}:${baseRef}`); } catch (e) { console.warn('git fetch failed', e.message); }
    }

    const diff = (() => {
      try { return execSync(`git diff origin/${baseRef}...HEAD`, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }); }
      catch (e) { return ''; }
    })();

    const prompt = promptLib.buildReviewPrompt({ prTitle, prBody, diff });

    console.log('Calling model...');
    const modelText = await hf.callHuggingFaceModel('bigcode/starcoder', prompt);
    console.log('Model returned text length:', modelText?.length ?? 0);

    // Post a comment on the PR with the model output and a truncated diff
    const safeDiff = diff.length > 8000 ? diff.slice(0, 8000) + '\n...[truncated]' : diff;
    const commentBody = `### AI PR Review\n\n**Summary / Review**\n\n${modelText}\n\n---\n\n**Diff (truncated)**\n\n\n\`\`\`diff\n${safeDiff}\n\`\`\``;

    console.log('Posting comment to PR');
    try {
      await github.commentOnPR(prNumber, commentBody);
    } catch (err) {
      console.error('Failed to post comment:', err.message || err);
      // create issue for manual review as a fallback
      try {
        await github.createIssue(`AI PR Review failed for PR #${prNumber}`, `Error: ${String(err)}\n\nEvent: ${EVENT_PATH}`);
      } catch (ie) {
        console.error('Creating issue also failed:', ie.message || ie);
      }
    }

    console.log('AI review completed and posted.');
  } catch (error) {
    console.error('Error during AI PR review workflow:', error);
    process.exit(1);
  }
})();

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

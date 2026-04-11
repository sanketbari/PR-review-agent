const { request } = require('./http');
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPO = process.env.GITHUB_REPOSITORY;

if (!GITHUB_TOKEN || !REPO) {
  // don't crash at import time in environments where tokens are not set
}

function _apiOptions(path, method = 'GET') {
  return {
    hostname: 'api.github.com',
    path,
    method,
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      'User-Agent': 'ai-pr-review',
      Accept: 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
  };
}

function _repoPath(p) {
  const [owner, repo] = (REPO || '').split('/');
  return `/repos/${owner}/${repo}${p}`;
}

async function getPullRequest(prNumber) {
  const path = _repoPath(`/pulls/${prNumber}`);
  const res = await request(_apiOptions(path, 'GET'));
  return res;
}

async function listChangedFiles(prNumber) {
  const path = _repoPath(`/pulls/${prNumber}/files`);
  const res = await request(_apiOptions(path, 'GET'));
  return res;
}

async function commentOnPR(prNumber, body) {
  const path = _repoPath(`/issues/${prNumber}/comments`);
  const res = await request(_apiOptions(path, 'POST'), { body });
  return res;
}

async function createIssue(title, body) {
  const path = _repoPath(`/issues`);
  const res = await request(_apiOptions(path, 'POST'), { title, body });
  return res;
}

module.exports = {
  getPullRequest,
  listChangedFiles,
  commentOnPR,
  createIssue,
};

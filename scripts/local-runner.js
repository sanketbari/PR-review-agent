const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');

const eventPath = process.argv[2] || path.join(process.cwd(), '.github', 'event.json');

if (!fs.existsSync(eventPath)) {
  console.error('Event file not found:', eventPath);
  console.error('Create a fixture event JSON (pull_request event) at .github/event.json or pass path as first arg.');
  process.exit(1);
}

process.env.GITHUB_EVENT_PATH = eventPath;

console.log('Using event:', eventPath);
console.log('Running AI PR review script...');

const res = spawnSync('node', ['.github/scripts/ai-pr-review.js'], { stdio: 'inherit' });
process.exit(res.status || 0);

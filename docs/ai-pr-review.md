AI PR Review Agent
==================

Overview
--------
This repo includes a simple AI-powered PR review script that can run in GitHub Actions or locally.

Quick start (local)
-------------------
1. Create a fixture pull_request event JSON at `.github/event.json` (copy a sample from GitHub webhooks).
2. Set environment variables `HF_API_TOKEN` and `GITHUB_TOKEN`.
3. Run:

```bash
npm run ai-review:local .github/event.json
```

Notes
-----
- The current implementation uses Hugging Face inference and will post a comment on the PR with the review result.
- By design the agent does not push or create fix branches automatically; it will provide suggestions and patches in a comment.
- This is a scaffolding implementation. Improve prompt engineering, chunking, and JSON validation for production use.

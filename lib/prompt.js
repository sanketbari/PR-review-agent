function buildReviewPrompt({ prTitle, prBody, diff, maxDiff = 12000 }) {
  const safeDiff = typeof diff === 'string' ? diff : '';
  const snippet = safeDiff.length > maxDiff ? safeDiff.slice(0, maxDiff) + '\n...[truncated]' : safeDiff;

  return `You are an expert code reviewer. Produce a JSON-formatted review with the following keys:\n- summary: short overall summary (1-3 sentences)\n- issues: an array of {path, line_hint, severity, message}\n- suggestions: an array of human-readable suggestions for fixes\n- patch: OPTIONAL (if small fixes suggested) include a unified diff or patch text as a string\n\nProvide only valid JSON as the top-level output.\n\nPR title: ${prTitle}\nPR description: ${prBody}\n\nDiff:\n${snippet}`;
}

module.exports = { buildReviewPrompt };

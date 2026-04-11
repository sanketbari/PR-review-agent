const { request } = require('../http');
const HF_API_TOKEN = process.env.HF_API_TOKEN;

if (!HF_API_TOKEN) {
  // allow import without token for static analysis; runtime will fail later
}

async function callHuggingFaceModel(model, prompt, opts = {}) {
  const payload = {
    inputs: prompt,
    parameters: {
      max_new_tokens: opts.max_new_tokens || 512,
      temperature: typeof opts.temperature === 'number' ? opts.temperature : 0.2,
    },
  };

  const reqOpts = {
    hostname: 'api-inference.huggingface.co',
    path: `/models/${model}`,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  };

  const res = await request(reqOpts, payload);

  // handle common HF response shapes
  if (res.body) {
    if (Array.isArray(res.body) && res.body[0] && typeof res.body[0].generated_text === 'string') {
      return res.body[0].generated_text;
    }
    if (typeof res.body.generated_text === 'string') {
      return res.body.generated_text;
    }
  }

  // fallback to raw response
  if (res.raw) return res.raw;

  throw new Error('Unexpected response from Hugging Face model');
}

module.exports = { callHuggingFaceModel };

const https = require('https');

function request(options, body = null, timeout = 60000) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, { timeout }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const status = res.statusCode;
        try {
          const parsed = data ? JSON.parse(data) : null;
          resolve({ status, body: parsed, raw: data });
        } catch (err) {
          // return raw body if JSON parse fails
          resolve({ status, body: null, raw: data });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (body) {
      try {
        req.write(JSON.stringify(body));
      } catch (err) {
        return reject(err);
      }
    }

    req.end();
  });
}

module.exports = { request };

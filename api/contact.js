import {
  extractClientIp,
  handleContactSubmission,
} from '../server/contactService.js';

const MAX_BODY_BYTES = 16 * 1024;

function readRawJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });

    req.on('end', () => {
      if (!raw) {
        resolve(null);
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', () => reject(new Error('READ_ERROR')));
  });
}

export default async function handler(req, res) {
  let parsedBody = req.body;

  if (parsedBody === undefined) {
    try {
      parsedBody = await readRawJsonBody(req);
    } catch (err) {
      const status = err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
      const errorMsg =
        err.message === 'PAYLOAD_TOO_LARGE'
          ? 'Request payload is too large.'
          : 'Invalid JSON request body.';
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, error: errorMsg }));
      return;
    }
  } else if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody);
    } catch {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({ ok: false, error: 'Invalid JSON request body.' })
      );
      return;
    }
  }

  const clientIp = extractClientIp(req.headers, req.socket?.remoteAddress);
  const result = await handleContactSubmission({
    method: req.method,
    body: parsedBody,
    clientIp,
    env: process.env,
  });

  Object.entries(result.headers || {}).forEach(([k, v]) => {
    res.setHeader(k, v);
  });
  res.statusCode = result.status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(result.body));
}

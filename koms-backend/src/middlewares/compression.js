const zlib = require('zlib');

function shouldCompress(req, res) {
  if (req.headers['x-no-compression']) return false;
  const contentType = res.getHeader('content-type');
  if (!contentType) return false;
  return /json|text|javascript|css|html|xml|svg/.test(contentType);
}

function compression(options = {}) {
  const threshold = options.threshold || 1024;

  return function compressionMiddleware(req, res, next) {
    const acceptEncoding = req.headers['accept-encoding'] || '';
    if (!acceptEncoding.includes('gzip')) return next();

    const originalWrite = res.write;
    const originalEnd = res.end;
    const chunks = [];

    res.write = function (chunk, encoding, callback) {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      if (typeof encoding === 'function') callback = encoding;
      if (callback) callback();
      return true;
    };

    res.end = function (chunk, encoding, callback) {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      if (typeof encoding === 'function') callback = encoding;

      const body = Buffer.concat(chunks);

      if (body.length < threshold || !shouldCompress(req, res)) {
        res.write = originalWrite;
        res.end = originalEnd;
        if (body.length > 0) res.write(body);
        return res.end(callback);
      }

      zlib.gzip(body, (err, compressed) => {
        if (err) {
          res.write = originalWrite;
          res.end = originalEnd;
          if (body.length > 0) res.write(body);
          return res.end(callback);
        }

        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Content-Length', compressed.length);
        res.removeHeader('Content-Length');
        res.write = originalWrite;
        res.end = originalEnd;
        res.write(compressed);
        res.end(callback);
      });
    };

    next();
  };
}

module.exports = compression;

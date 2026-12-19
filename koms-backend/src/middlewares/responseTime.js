export default function responseTime(req, res, next) {
  const start = process.hrtime.bigint();

  const originalWriteHead = res.writeHead;
  res.writeHead = function (...args) {
    const durationNs = Number(process.hrtime.bigint() - start);
    const durationMs = (durationNs / 1e6).toFixed(2);
    res.setHeader('X-Response-Time', `${durationMs}ms`);
    return originalWriteHead.apply(this, args);
  };

  next();
}

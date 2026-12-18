export default function responseTime(req, res, next) {
  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const durationNs = Number(process.hrtime.bigint() - start);
    const durationMs = (durationNs / 1e6).toFixed(2);
    res.setHeader('X-Response-Time', `${durationMs}ms`);
  });

  next();
}

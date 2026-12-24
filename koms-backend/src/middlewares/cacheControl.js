export default function cacheControl({ maxAge = 0, isPublic = false } = {}) {
  return (req, res, next) => {
    if (req.method !== 'GET') {
      res.setHeader('Cache-Control', 'no-store');
    } else if (maxAge > 0) {
      const visibility = isPublic ? 'public' : 'private';
      res.setHeader('Cache-Control', `${visibility}, max-age=${maxAge}`);
    } else {
      res.setHeader('Cache-Control', 'no-cache');
    }
    next();
  };
}

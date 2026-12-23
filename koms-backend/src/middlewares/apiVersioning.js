const API_VERSION = '1.0.0';

export default function apiVersioning(req, res, next) {
  res.setHeader('X-API-Version', API_VERSION);

  const requested = req.headers['x-api-version'];
  if (requested && requested !== API_VERSION) {
    res.setHeader('X-API-Version-Warning', `Requested ${requested}, serving ${API_VERSION}`);
  }

  next();
}

import logger from '../utils/logger.js';

const REQUIRED_VARS = ['MONGODB_URI', 'JWT_SECRET', 'PORT'];
const OPTIONAL_VARS = ['NODE_ENV', 'LOG_LEVEL', 'CLIENT_ORIGIN'];

export default function validateEnv() {
  const missing = REQUIRED_VARS.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    logger.error(`Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }

  const present = OPTIONAL_VARS.filter((key) => process.env[key]);
  const absent = OPTIONAL_VARS.filter((key) => !process.env[key]);

  logger.info('Environment validation passed', {
    required: REQUIRED_VARS.length,
    optional: `${present.length}/${OPTIONAL_VARS.length}`,
  });

  if (absent.length > 0) {
    logger.warn(`Optional environment variables not set: ${absent.join(', ')}`);
  }

  if (process.env.NODE_ENV === 'production' && process.env.JWT_SECRET === 'changeme') {
    logger.error('JWT_SECRET must not use the default value in production');
    process.exit(1);
  }
}

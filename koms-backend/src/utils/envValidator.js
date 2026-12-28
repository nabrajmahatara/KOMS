/**
 * Validate required environment variables at startup.
 * Logs warnings for optional vars and throws for missing required ones.
 */
export function validateEnv(required = [], optional = []) {
  const missing = [];
  const warnings = [];

  for (const key of required) {
    if (!process.env[key]) {
      missing.push(key);
    }
  }

  for (const key of optional) {
    if (!process.env[key]) {
      warnings.push(key);
    }
  }

  return { missing, warnings, valid: missing.length === 0 };
}

export function assertEnv(required, optional = []) {
  const result = validateEnv(required, optional);

  if (result.warnings.length > 0) {
    console.warn(`[env] Optional vars not set: ${result.warnings.join(', ')}`);
  }

  if (!result.valid) {
    throw new Error(
      `Missing required environment variables: ${result.missing.join(', ')}`
    );
  }

  return result;
}

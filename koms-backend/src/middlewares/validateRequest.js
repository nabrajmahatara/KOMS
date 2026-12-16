import ApiError from '../utils/ApiError.js';

function validateBody(rules) {
  return (req, res, next) => {
    const errors = [];

    for (const [field, checks] of Object.entries(rules)) {
      const value = req.body[field];

      if (checks.required && (value === undefined || value === null || value === '')) {
        errors.push(`${field} is required`);
        continue;
      }

      if (value === undefined || value === null) continue;

      if (checks.type === 'string' && typeof value !== 'string') {
        errors.push(`${field} must be a string`);
      }

      if (checks.type === 'number' && (typeof value !== 'number' || Number.isNaN(value))) {
        errors.push(`${field} must be a number`);
      }

      if (checks.min !== undefined && typeof value === 'number' && value < checks.min) {
        errors.push(`${field} must be at least ${checks.min}`);
      }

      if (checks.max !== undefined && typeof value === 'number' && value > checks.max) {
        errors.push(`${field} must be at most ${checks.max}`);
      }

      if (checks.maxLength !== undefined && typeof value === 'string' && value.length > checks.maxLength) {
        errors.push(`${field} must not exceed ${checks.maxLength} characters`);
      }

      if (checks.enum && !checks.enum.includes(value)) {
        errors.push(`${field} must be one of: ${checks.enum.join(', ')}`);
      }

      if (checks.isMongoId && typeof value === 'string' && !/^[0-9a-fA-F]{24}$/.test(value)) {
        errors.push(`${field} must be a valid ID`);
      }
    }

    if (errors.length > 0) {
      throw new ApiError(400, 'Validation failed', errors);
    }

    next();
  };
}

export default validateBody;

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isStrongPassword(password) {
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
  if (!/[0-9]/.test(password)) return "Password must contain a number";
  if (!/[!@#$%^&*]/.test(password))
    return "Password must contain a special character (!@#$%^&*)";
  return null;
}

export function isRequired(value, fieldName) {
  if (!value || (typeof value === "string" && !value.trim())) {
    return `${fieldName} is required`;
  }
  return null;
}

export function isInRange(value, min, max, fieldName) {
  const num = Number(value);
  if (isNaN(num)) return `${fieldName} must be a number`;
  if (num < min || num > max) return `${fieldName} must be between ${min} and ${max}`;
  return null;
}

export function validateForm(fields) {
  const errors = {};
  for (const [key, validations] of Object.entries(fields)) {
    for (const validate of validations) {
      const error = validate();
      if (error) {
        errors[key] = error;
        break;
      }
    }
  }
  return Object.keys(errors).length > 0 ? errors : null;
}

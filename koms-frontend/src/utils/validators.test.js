import { describe, it, expect } from 'vitest';
import {
  isValidEmail,
  isStrongPassword,
  isRequired,
  isInRange,
  validateForm,
} from './validators';

describe('isValidEmail', () => {
  it('accepts valid emails', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('a.b@c.co')).toBe(true);
  });

  it('rejects invalid emails', () => {
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail('no-at-sign')).toBe(false);
    expect(isValidEmail('missing@domain')).toBe(false);
    expect(isValidEmail('@no-local.com')).toBe(false);
  });
});

describe('isStrongPassword', () => {
  it('returns null for a strong password', () => {
    expect(isStrongPassword('Str0ng!Pass')).toBeNull();
  });

  it('rejects short passwords', () => {
    expect(isStrongPassword('Ab1!')).toMatch(/at least 8/);
  });

  it('requires uppercase', () => {
    expect(isStrongPassword('lowercase1!')).toMatch(/uppercase/);
  });

  it('requires lowercase', () => {
    expect(isStrongPassword('UPPERCASE1!')).toMatch(/lowercase/);
  });

  it('requires a number', () => {
    expect(isStrongPassword('NoNumber!!')).toMatch(/number/);
  });

  it('requires a special character', () => {
    expect(isStrongPassword('NoSpecial1a')).toMatch(/special/);
  });
});

describe('isRequired', () => {
  it('returns null for non-empty values', () => {
    expect(isRequired('hello', 'Name')).toBeNull();
    expect(isRequired(42, 'Age')).toBeNull();
  });

  it('returns error for empty/null/undefined', () => {
    expect(isRequired('', 'Name')).toMatch(/required/);
    expect(isRequired(null, 'Name')).toMatch(/required/);
    expect(isRequired(undefined, 'Name')).toMatch(/required/);
    expect(isRequired('   ', 'Name')).toMatch(/required/);
  });
});

describe('isInRange', () => {
  it('returns null when value is in range', () => {
    expect(isInRange(5, 1, 10, 'Rating')).toBeNull();
    expect(isInRange('3', 1, 5, 'Stars')).toBeNull();
  });

  it('returns error when out of range', () => {
    expect(isInRange(0, 1, 10, 'Rating')).toMatch(/between/);
    expect(isInRange(11, 1, 10, 'Rating')).toMatch(/between/);
  });

  it('returns error for non-numeric values', () => {
    expect(isInRange('abc', 1, 10, 'Rating')).toMatch(/number/);
  });
});

describe('validateForm', () => {
  it('returns null when all validations pass', () => {
    const result = validateForm({
      email: [() => null],
      name: [() => null],
    });
    expect(result).toBeNull();
  });

  it('returns errors object when validations fail', () => {
    const result = validateForm({
      email: [() => 'Email is required'],
      name: [() => null],
    });
    expect(result).toEqual({ email: 'Email is required' });
  });

  it('returns first error per field', () => {
    const result = validateForm({
      password: [
        () => 'Too short',
        () => 'No uppercase',
      ],
    });
    expect(result).toEqual({ password: 'Too short' });
  });
});

import { describe, it, expect, vi } from 'vitest';
import validateBody from './validateRequest.js';
import ApiError from '../utils/ApiError.js';

function callMiddleware(rules, body) {
  const req = { body };
  const res = {};
  const next = vi.fn();
  try {
    validateBody(rules)(req, res, next);
  } catch (err) {
    return { error: err, next };
  }
  return { error: null, next };
}

describe('validateBody middleware', () => {
  it('calls next when body is valid', () => {
    const rules = { name: { required: true, type: 'string' } };
    const { error, next } = callMiddleware(rules, { name: 'Test' });
    expect(error).toBeNull();
    expect(next).toHaveBeenCalled();
  });

  it('throws ApiError for missing required field', () => {
    const rules = { name: { required: true, type: 'string' } };
    const { error } = callMiddleware(rules, {});
    expect(error).toBeInstanceOf(ApiError);
    expect(error.statusCode).toBe(400);
    expect(error.errors).toContain('name is required');
  });

  it('throws ApiError for wrong type', () => {
    const rules = { rating: { required: true, type: 'number' } };
    const { error } = callMiddleware(rules, { rating: 'five' });
    expect(error).toBeInstanceOf(ApiError);
    expect(error.errors).toContain('rating must be a number');
  });

  it('validates min and max for numbers', () => {
    const rules = { rating: { type: 'number', min: 1, max: 5 } };

    const tooLow = callMiddleware(rules, { rating: 0 });
    expect(tooLow.error).toBeInstanceOf(ApiError);
    expect(tooLow.error.errors).toContain('rating must be at least 1');

    const tooHigh = callMiddleware(rules, { rating: 10 });
    expect(tooHigh.error).toBeInstanceOf(ApiError);
    expect(tooHigh.error.errors).toContain('rating must be at most 5');

    const justRight = callMiddleware(rules, { rating: 3 });
    expect(justRight.error).toBeNull();
  });

  it('validates maxLength for strings', () => {
    const rules = { comment: { type: 'string', maxLength: 10 } };
    const { error } = callMiddleware(rules, { comment: 'a'.repeat(11) });
    expect(error).toBeInstanceOf(ApiError);
    expect(error.errors).toContain('comment must not exceed 10 characters');
  });

  it('validates enum values', () => {
    const rules = { status: { type: 'string', enum: ['active', 'inactive'] } };
    const { error } = callMiddleware(rules, { status: 'deleted' });
    expect(error).toBeInstanceOf(ApiError);
    expect(error.errors).toContain('status must be one of: active, inactive');
  });

  it('validates MongoDB ObjectId format', () => {
    const rules = { orderId: { type: 'string', isMongoId: true } };
    const invalid = callMiddleware(rules, { orderId: 'not-an-id' });
    expect(invalid.error).toBeInstanceOf(ApiError);

    const valid = callMiddleware(rules, { orderId: '507f1f77bcf86cd799439011' });
    expect(valid.error).toBeNull();
  });

  it('skips optional fields that are not present', () => {
    const rules = {
      name: { required: true, type: 'string' },
      description: { type: 'string', maxLength: 100 },
    };
    const { error, next } = callMiddleware(rules, { name: 'Test' });
    expect(error).toBeNull();
    expect(next).toHaveBeenCalled();
  });

  it('collects multiple errors at once', () => {
    const rules = {
      name: { required: true },
      rating: { required: true, type: 'number' },
    };
    const { error } = callMiddleware(rules, {});
    expect(error).toBeInstanceOf(ApiError);
    expect(error.errors.length).toBe(2);
  });
});

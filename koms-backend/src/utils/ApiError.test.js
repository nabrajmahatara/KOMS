import { describe, it, expect } from 'vitest';
import ApiError from './ApiError.js';

describe('ApiError', () => {
  it('extends Error', () => {
    const err = new ApiError(400, 'Bad request');
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(ApiError);
  });

  it('sets statusCode, message, success and errors', () => {
    const err = new ApiError(404, 'Not found', ['id is invalid']);
    expect(err.statusCode).toBe(404);
    expect(err.message).toBe('Not found');
    expect(err.success).toBe(false);
    expect(err.errors).toEqual(['id is invalid']);
  });

  it('defaults message to "Something went wrong"', () => {
    const err = new ApiError(500);
    expect(err.message).toBe('Something went wrong');
  });

  it('defaults errors to empty array', () => {
    const err = new ApiError(400, 'Bad');
    expect(err.errors).toEqual([]);
  });

  it('has a stack trace', () => {
    const err = new ApiError(500, 'Server error');
    expect(err.stack).toBeDefined();
    expect(err.stack).toContain('Server error');
  });

  it('works with common HTTP error codes', () => {
    expect(new ApiError(400).statusCode).toBe(400);
    expect(new ApiError(401).statusCode).toBe(401);
    expect(new ApiError(403).statusCode).toBe(403);
    expect(new ApiError(404).statusCode).toBe(404);
    expect(new ApiError(409).statusCode).toBe(409);
    expect(new ApiError(422).statusCode).toBe(422);
    expect(new ApiError(500).statusCode).toBe(500);
  });
});

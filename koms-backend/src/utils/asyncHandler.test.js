import { describe, it, expect, vi } from 'vitest';
import asyncHandler from './asyncHandler.js';

describe('asyncHandler', () => {
  it('calls the wrapped function with req, res, next', async () => {
    const fn = vi.fn().mockResolvedValue('ok');
    const handler = asyncHandler(fn);
    const req = {};
    const res = {};
    const next = vi.fn();

    await handler(req, res, next);
    expect(fn).toHaveBeenCalledWith(req, res, next);
  });

  it('does not call next when the function resolves', async () => {
    const fn = vi.fn().mockResolvedValue('ok');
    const next = vi.fn();

    await asyncHandler(fn)({}, {}, next);
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next with the error when the function rejects', async () => {
    const error = new Error('fail');
    const fn = vi.fn().mockRejectedValue(error);
    const next = vi.fn();

    await asyncHandler(fn)({}, {}, next);
    expect(next).toHaveBeenCalledWith(error);
  });

  it('returns a function', () => {
    expect(typeof asyncHandler(() => {})).toBe('function');
  });
});

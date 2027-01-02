import { describe, it, expect, vi } from 'vitest';
import cacheControl from './cacheControl.js';

function createMocks(method = 'GET') {
  return {
    req: { method },
    res: { setHeader: vi.fn() },
    next: vi.fn(),
  };
}

describe('cacheControl middleware', () => {
  it('sets no-store for non-GET requests', () => {
    const { req, res, next } = createMocks('POST');
    cacheControl()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'no-store');
    expect(next).toHaveBeenCalled();
  });

  it('sets no-cache when maxAge is 0 (default)', () => {
    const { req, res, next } = createMocks();
    cacheControl()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'no-cache');
  });

  it('sets private max-age when maxAge > 0', () => {
    const { req, res, next } = createMocks();
    cacheControl({ maxAge: 3600 })(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'private, max-age=3600');
  });

  it('sets public max-age when isPublic is true', () => {
    const { req, res, next } = createMocks();
    cacheControl({ maxAge: 600, isPublic: true })(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'public, max-age=600');
  });

  it('treats DELETE as non-GET', () => {
    const { req, res, next } = createMocks('DELETE');
    cacheControl({ maxAge: 3600 })(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'no-store');
  });

  it('always calls next()', () => {
    const { req, res, next } = createMocks();
    cacheControl({ maxAge: 60 })(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});

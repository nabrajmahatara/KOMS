import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadCJS(file) {
  const source = readFileSync(join(__dirname, file), 'utf8');
  const module = { exports: {} };
  const fn = new Function('module', 'exports', source);
  fn(module, module.exports);
  return module.exports;
}

const securityHeaders = loadCJS('./securityHeaders.js');

describe('securityHeaders middleware', () => {
  function createMocks() {
    return {
      req: {},
      res: { setHeader: vi.fn(), removeHeader: vi.fn() },
      next: vi.fn(),
    };
  }

  it('sets X-Content-Type-Options to nosniff', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('X-Content-Type-Options', 'nosniff');
  });

  it('sets X-Frame-Options to DENY', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('X-Frame-Options', 'DENY');
  });

  it('sets X-XSS-Protection', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('X-XSS-Protection', '1; mode=block');
  });

  it('sets strict referrer policy', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Referrer-Policy', 'strict-origin-when-cross-origin');
  });

  it('disables camera, microphone and geolocation', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  });

  it('removes X-Powered-By header', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(res.removeHeader).toHaveBeenCalledWith('X-Powered-By');
  });

  it('calls next()', () => {
    const { req, res, next } = createMocks();
    securityHeaders()(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});

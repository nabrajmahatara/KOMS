import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadCJS(relativePath) {
  const source = readFileSync(join(__dirname, relativePath), 'utf8');
  const module = { exports: {} };
  const fn = new Function('module', 'exports', 'require', source);
  const fakeRequire = (id) => {
    if (id === '../utils/ApiError') {
      const apiErrorSrc = readFileSync(join(__dirname, '..', 'utils', 'ApiError.js'), 'utf8');
      return loadESMDefault(apiErrorSrc);
    }
    throw new Error(`Unexpected require: ${id}`);
  };
  fn(module, module.exports, fakeRequire);
  return module.exports;
}

function loadESMDefault(source) {
  const cleaned = source
    .replace(/^export\s+default\s+/m, 'module.exports = ')
    .replace(/^export\s+/gm, '');
  const module = { exports: {} };
  const fn = new Function('module', 'exports', cleaned);
  fn(module, module.exports);
  return module.exports;
}

describe('notFound middleware', () => {
  const notFound = loadCJS('./notFound.js');

  it('calls next with a 404 ApiError', () => {
    const req = { method: 'GET', originalUrl: '/api/nonexistent' };
    const next = vi.fn();

    notFound(req, {}, next);

    expect(next).toHaveBeenCalledTimes(1);
    const error = next.mock.calls[0][0];
    expect(error.statusCode).toBe(404);
    expect(error.message).toContain('/api/nonexistent');
    expect(error.message).toContain('GET');
  });

  it('includes HTTP method in the error message', () => {
    const req = { method: 'POST', originalUrl: '/api/orders' };
    const next = vi.fn();

    notFound(req, {}, next);

    const error = next.mock.calls[0][0];
    expect(error.message).toContain('POST');
    expect(error.message).toContain('/api/orders');
  });

  it('creates an error that is an instance of Error', () => {
    const req = { method: 'DELETE', originalUrl: '/api/test' };
    const next = vi.fn();

    notFound(req, {}, next);

    expect(next.mock.calls[0][0]).toBeInstanceOf(Error);
  });
});

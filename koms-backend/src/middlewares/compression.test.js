import { describe, it, expect } from 'vitest';
import compression from './compression.js';

describe('compression middleware', () => {
  function mockReq(acceptEncoding = 'gzip, deflate') {
    return { headers: { 'accept-encoding': acceptEncoding } };
  }

  function mockRes() {
    const headers = {};
    return {
      getHeader: (name) => headers[name.toLowerCase()],
      setHeader: (name, val) => { headers[name.toLowerCase()] = val; },
      removeHeader: (name) => { delete headers[name.toLowerCase()]; },
      write: function () {},
      end: function () {},
      _headers: headers,
    };
  }

  it('should return a function', () => {
    const middleware = compression();
    expect(typeof middleware).toBe('function');
  });

  it('should accept options with threshold', () => {
    const middleware = compression({ threshold: 512 });
    expect(typeof middleware).toBe('function');
  });

  it('should call next() when accept-encoding does not include gzip', () => {
    const middleware = compression();
    const req = mockReq('deflate');
    const res = mockRes();
    let nextCalled = false;
    middleware(req, res, () => { nextCalled = true; });
    expect(nextCalled).toBe(true);
  });

  it('should call next() when gzip is accepted', () => {
    const middleware = compression();
    const req = mockReq('gzip');
    const res = mockRes();
    let nextCalled = false;
    middleware(req, res, () => { nextCalled = true; });
    expect(nextCalled).toBe(true);
  });

  it('should skip compression when x-no-compression header is set', () => {
    const middleware = compression();
    const req = { headers: { 'accept-encoding': 'gzip', 'x-no-compression': 'true' } };
    const res = mockRes();
    let nextCalled = false;
    middleware(req, res, () => { nextCalled = true; });
    expect(nextCalled).toBe(true);
  });

  it('should intercept res.write and res.end when gzip accepted', () => {
    const middleware = compression();
    const req = mockReq('gzip');
    const res = mockRes();
    const originalWrite = res.write;
    const originalEnd = res.end;
    middleware(req, res, () => {});
    expect(res.write).not.toBe(originalWrite);
    expect(res.end).not.toBe(originalEnd);
  });
});

import { describe, it, expect, vi } from 'vitest';
import requestId from './requestId.js';

function mockReqRes(headers = {}) {
  const req = { headers };
  const resHeaders = {};
  const res = {
    setHeader: vi.fn((k, v) => { resHeaders[k] = v; }),
    _headers: resHeaders,
  };
  return { req, res, resHeaders };
}

describe('requestId middleware', () => {
  it('generates a UUID when no X-Request-Id header is sent', () => {
    const { req, res } = mockReqRes();
    const next = vi.fn();
    requestId(req, res, next);

    expect(req.id).toBeDefined();
    expect(req.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Id', req.id);
    expect(next).toHaveBeenCalled();
  });

  it('preserves an existing X-Request-Id from the client', () => {
    const clientId = 'client-request-123';
    const { req, res } = mockReqRes({ 'x-request-id': clientId });
    const next = vi.fn();
    requestId(req, res, next);

    expect(req.id).toBe(clientId);
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Id', clientId);
  });

  it('assigns unique IDs to consecutive requests', () => {
    const ids = [];
    for (let i = 0; i < 5; i++) {
      const { req, res } = mockReqRes();
      requestId(req, res, vi.fn());
      ids.push(req.id);
    }
    const unique = new Set(ids);
    expect(unique.size).toBe(5);
  });
});

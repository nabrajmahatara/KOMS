import { describe, it, expect } from 'vitest';
import HTTP_STATUS from './httpStatus.js';

describe('HTTP_STATUS', () => {
  it('is a frozen object', () => {
    expect(Object.isFrozen(HTTP_STATUS)).toBe(true);
  });

  it('contains all standard success codes', () => {
    expect(HTTP_STATUS.OK).toBe(200);
    expect(HTTP_STATUS.CREATED).toBe(201);
    expect(HTTP_STATUS.NO_CONTENT).toBe(204);
  });

  it('contains all standard client error codes', () => {
    expect(HTTP_STATUS.BAD_REQUEST).toBe(400);
    expect(HTTP_STATUS.UNAUTHORIZED).toBe(401);
    expect(HTTP_STATUS.FORBIDDEN).toBe(403);
    expect(HTTP_STATUS.NOT_FOUND).toBe(404);
    expect(HTTP_STATUS.CONFLICT).toBe(409);
    expect(HTTP_STATUS.UNPROCESSABLE).toBe(422);
    expect(HTTP_STATUS.TOO_MANY_REQUESTS).toBe(429);
  });

  it('contains server error codes', () => {
    expect(HTTP_STATUS.INTERNAL_SERVER_ERROR).toBe(500);
    expect(HTTP_STATUS.SERVICE_UNAVAILABLE).toBe(503);
  });

  it('cannot be modified', () => {
    expect(() => { HTTP_STATUS.NEW_CODE = 999; }).toThrow();
  });
});

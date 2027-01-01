import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(__dirname, 'constants.js'), 'utf8');

// Execute the CJS module in a sandboxed scope
function loadConstants() {
  const module = { exports: {} };
  const fn = new Function('module', 'exports', source);
  fn(module, module.exports);
  return module.exports;
}

describe('constants', () => {
  const { ROLES, TABLE_STATUSES, HTTP_STATUS } = loadConstants();

  describe('ROLES', () => {
    it('defines all five user roles', () => {
      expect(ROLES.OWNER).toBe('owner');
      expect(ROLES.MANAGER).toBe('manager');
      expect(ROLES.WAITER).toBe('waiter');
      expect(ROLES.KITCHEN_STAFF).toBe('kitchen_staff');
      expect(ROLES.CASHIER).toBe('cashier');
    });

    it('has exactly 5 roles', () => {
      expect(Object.keys(ROLES)).toHaveLength(5);
    });
  });

  describe('TABLE_STATUSES', () => {
    it('defines available, occupied, and reserved', () => {
      expect(TABLE_STATUSES.AVAILABLE).toBe('available');
      expect(TABLE_STATUSES.OCCUPIED).toBe('occupied');
      expect(TABLE_STATUSES.RESERVED).toBe('reserved');
    });

    it('has exactly 3 statuses', () => {
      expect(Object.keys(TABLE_STATUSES)).toHaveLength(3);
    });
  });

  describe('HTTP_STATUS', () => {
    it('maps success codes correctly', () => {
      expect(HTTP_STATUS.OK).toBe(200);
      expect(HTTP_STATUS.CREATED).toBe(201);
    });

    it('maps client error codes correctly', () => {
      expect(HTTP_STATUS.BAD_REQUEST).toBe(400);
      expect(HTTP_STATUS.UNAUTHORIZED).toBe(401);
      expect(HTTP_STATUS.FORBIDDEN).toBe(403);
      expect(HTTP_STATUS.NOT_FOUND).toBe(404);
      expect(HTTP_STATUS.CONFLICT).toBe(409);
      expect(HTTP_STATUS.UNPROCESSABLE).toBe(422);
      expect(HTTP_STATUS.TOO_MANY_REQUESTS).toBe(429);
    });

    it('maps server error code correctly', () => {
      expect(HTTP_STATUS.INTERNAL_ERROR).toBe(500);
    });

    it('has exactly 10 status codes', () => {
      expect(Object.keys(HTTP_STATUS)).toHaveLength(10);
    });
  });
});

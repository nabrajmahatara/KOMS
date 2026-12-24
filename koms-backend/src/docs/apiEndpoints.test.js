import { describe, it, expect } from 'vitest';
import endpoints, { generateMarkdownDocs } from './apiEndpoints.js';

describe('API Endpoint Documentation', () => {
  it('exports an array of endpoint definitions', () => {
    expect(Array.isArray(endpoints)).toBe(true);
    expect(endpoints.length).toBeGreaterThan(10);
  });

  it('every endpoint has method, path, and description', () => {
    for (const ep of endpoints) {
      expect(ep).toHaveProperty('method');
      expect(ep).toHaveProperty('path');
      expect(ep).toHaveProperty('description');
      expect(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).toContain(ep.method);
      expect(ep.path).toMatch(/^\//);
      expect(ep.description.length).toBeGreaterThan(5);
    }
  });

  it('every endpoint has an auth flag', () => {
    for (const ep of endpoints) {
      expect(typeof ep.auth).toBe('boolean');
    }
  });

  it('authenticated endpoints with roles list valid roles', () => {
    const validRoles = ['owner', 'manager', 'waiter', 'kitchen_staff', 'cashier'];
    for (const ep of endpoints) {
      if (ep.roles) {
        expect(ep.auth).toBe(true);
        for (const role of ep.roles) {
          expect(validRoles).toContain(role);
        }
      }
    }
  });

  it('no duplicate method+path combinations', () => {
    const seen = new Set();
    for (const ep of endpoints) {
      const key = `${ep.method} ${ep.path}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);
    }
  });

  it('generateMarkdownDocs returns valid markdown', () => {
    const md = generateMarkdownDocs();
    expect(md).toContain('# KOMS API Documentation');
    expect(md).toContain('## Auth');
    expect(md).toContain('## Menu');
    expect(md).toContain('## Orders');
    expect(md).toContain('POST /api/auth/login');
    expect(md).toContain('**Auth:** Required');
    expect(md).toContain('**Auth:** Public');
  });
});

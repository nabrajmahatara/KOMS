import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { validateEnv, assertEnv } from './envValidator.js';

describe('validateEnv', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv, DB_HOST: 'localhost', PORT: '4000' };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('returns valid when all required vars are set', () => {
    const result = validateEnv(['DB_HOST', 'PORT']);
    expect(result.valid).toBe(true);
    expect(result.missing).toEqual([]);
  });

  it('returns invalid when a required var is missing', () => {
    const result = validateEnv(['DB_HOST', 'SECRET_KEY']);
    expect(result.valid).toBe(false);
    expect(result.missing).toContain('SECRET_KEY');
  });

  it('reports warnings for missing optional vars', () => {
    const result = validateEnv([], ['REDIS_URL', 'PORT']);
    expect(result.warnings).toContain('REDIS_URL');
    expect(result.warnings).not.toContain('PORT');
  });

  it('returns valid with empty required list', () => {
    const result = validateEnv([]);
    expect(result.valid).toBe(true);
  });
});

describe('assertEnv', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv, MONGO_URI: 'mongodb://localhost' };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('does not throw when all required vars are present', () => {
    expect(() => assertEnv(['MONGO_URI'])).not.toThrow();
  });

  it('throws when a required var is missing', () => {
    expect(() => assertEnv(['MONGO_URI', 'JWT_SECRET'])).toThrow(
      /Missing required environment variables.*JWT_SECRET/
    );
  });

  it('logs warnings for missing optional vars', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    assertEnv(['MONGO_URI'], ['OPTIONAL_VAR']);
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('OPTIONAL_VAR'));
    spy.mockRestore();
  });
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('logger', () => {
  let originalEnv;
  let consoleErrorSpy, consoleWarnSpy, consoleLogSpy;

  beforeEach(() => {
    originalEnv = process.env.LOG_LEVEL;
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    process.env.LOG_LEVEL = originalEnv;
    vi.restoreAllMocks();
    vi.resetModules();
  });

  it('logger.error outputs to console.error', async () => {
    const { default: logger } = await import('./logger.js');
    logger.error('test error');
    expect(consoleErrorSpy).toHaveBeenCalled();
    expect(consoleErrorSpy.mock.calls[0][0]).toContain('ERROR');
    expect(consoleErrorSpy.mock.calls[0][0]).toContain('test error');
  });

  it('logger.info outputs to console.log', async () => {
    const { default: logger } = await import('./logger.js');
    logger.info('test info');
    expect(consoleLogSpy).toHaveBeenCalled();
    expect(consoleLogSpy.mock.calls[0][0]).toContain('INFO');
  });

  it('logger.warn outputs to console.warn', async () => {
    const { default: logger } = await import('./logger.js');
    logger.warn('test warning');
    expect(consoleWarnSpy).toHaveBeenCalled();
    expect(consoleWarnSpy.mock.calls[0][0]).toContain('WARN');
  });

  it('includes ISO timestamp in output', async () => {
    const { default: logger } = await import('./logger.js');
    logger.info('timestamp check');
    const output = consoleLogSpy.mock.calls[0][0];
    expect(output).toMatch(/\[\d{4}-\d{2}-\d{2}T/);
  });

  it('includes meta as JSON when provided', async () => {
    const { default: logger } = await import('./logger.js');
    logger.info('with meta', { userId: 123 });
    const output = consoleLogSpy.mock.calls[0][0];
    expect(output).toContain('"userId":123');
  });

  it('does not include meta when empty object', async () => {
    const { default: logger } = await import('./logger.js');
    logger.info('no meta', {});
    const output = consoleLogSpy.mock.calls[0][0];
    expect(output).not.toContain('{');
  });
});

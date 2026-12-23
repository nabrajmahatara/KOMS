import { describe, it, expect } from 'vitest';
import { startOfDay, endOfDay, daysAgo, formatDuration } from './dateHelpers.js';

describe('startOfDay', () => {
  it('sets time to midnight', () => {
    const result = startOfDay(new Date('2026-12-23T14:30:00'));
    expect(result.getHours()).toBe(0);
    expect(result.getMinutes()).toBe(0);
    expect(result.getSeconds()).toBe(0);
    expect(result.getMilliseconds()).toBe(0);
  });

  it('defaults to today', () => {
    const result = startOfDay();
    const today = new Date();
    expect(result.getDate()).toBe(today.getDate());
  });
});

describe('endOfDay', () => {
  it('sets time to 23:59:59.999', () => {
    const result = endOfDay(new Date('2026-12-23T14:30:00'));
    expect(result.getHours()).toBe(23);
    expect(result.getMinutes()).toBe(59);
    expect(result.getSeconds()).toBe(59);
    expect(result.getMilliseconds()).toBe(999);
  });
});

describe('daysAgo', () => {
  it('returns a date n days before today', () => {
    const result = daysAgo(7);
    const expected = new Date();
    expected.setDate(expected.getDate() - 7);
    expect(result.getDate()).toBe(expected.getDate());
  });

  it('returns start of that day', () => {
    const result = daysAgo(1);
    expect(result.getHours()).toBe(0);
  });
});

describe('formatDuration', () => {
  it('formats milliseconds', () => {
    expect(formatDuration(500)).toBe('500ms');
  });

  it('formats seconds', () => {
    expect(formatDuration(5000)).toBe('5s');
  });

  it('formats minutes and seconds', () => {
    expect(formatDuration(125000)).toBe('2m 5s');
  });
});

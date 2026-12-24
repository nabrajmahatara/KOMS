import { describe, it, expect } from 'vitest';
import { formatCurrency, formatDate, formatDateTime, timeAgo, truncate, pluralize } from './formatters';

describe('formatCurrency', () => {
  it('formats a number as NPR', () => {
    expect(formatCurrency(500)).toBe('NPR 500.00');
  });

  it('handles NaN input', () => {
    expect(formatCurrency('abc')).toBe('NPR 0.00');
  });

  it('formats decimal amounts', () => {
    expect(formatCurrency(99.5)).toBe('NPR 99.50');
  });
});

describe('formatDate', () => {
  it('formats a valid date string', () => {
    const result = formatDate('2026-12-24T10:00:00Z');
    expect(result).toContain('24');
    expect(result).toContain('Dec');
    expect(result).toContain('2026');
  });

  it('returns empty string for invalid date', () => {
    expect(formatDate('not-a-date')).toBe('');
  });
});

describe('formatDateTime', () => {
  it('includes time in output', () => {
    const result = formatDateTime('2026-12-24T14:30:00Z');
    expect(result).toContain('24');
    expect(result).toContain('Dec');
  });

  it('returns empty string for invalid date', () => {
    expect(formatDateTime('invalid')).toBe('');
  });
});

describe('timeAgo', () => {
  it('returns "Just now" for recent dates', () => {
    expect(timeAgo(new Date().toISOString())).toBe('Just now');
  });

  it('returns minutes ago', () => {
    const fiveMinAgo = new Date(Date.now() - 5 * 60000).toISOString();
    expect(timeAgo(fiveMinAgo)).toBe('5 min ago');
  });

  it('returns hours ago', () => {
    const threeHoursAgo = new Date(Date.now() - 3 * 3600000).toISOString();
    expect(timeAgo(threeHoursAgo)).toBe('3h ago');
  });
});

describe('truncate', () => {
  it('returns short strings unchanged', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates long strings with ellipsis', () => {
    expect(truncate('hello world this is long', 10)).toBe('hello wor\u2026');
  });

  it('handles null/undefined', () => {
    expect(truncate(null)).toBe('');
    expect(truncate(undefined)).toBe('');
  });
});

describe('pluralize', () => {
  it('returns singular for count 1', () => {
    expect(pluralize(1, 'item')).toBe('item');
  });

  it('adds s for other counts', () => {
    expect(pluralize(0, 'item')).toBe('items');
    expect(pluralize(5, 'item')).toBe('items');
  });

  it('uses custom plural', () => {
    expect(pluralize(2, 'category', 'categories')).toBe('categories');
  });
});

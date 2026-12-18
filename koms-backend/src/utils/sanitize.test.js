import { describe, it, expect } from 'vitest';
import { trimStrings, escapeRegex, stripHtml } from './sanitize.js';

describe('trimStrings', () => {
  it('trims whitespace from string values', () => {
    expect(trimStrings({ name: '  hello  ', age: 25 })).toEqual({ name: 'hello', age: 25 });
  });

  it('returns non-object inputs unchanged', () => {
    expect(trimStrings(null)).toBeNull();
    expect(trimStrings('text')).toBe('text');
    expect(trimStrings(undefined)).toBeUndefined();
  });

  it('handles empty object', () => {
    expect(trimStrings({})).toEqual({});
  });

  it('preserves non-string values', () => {
    expect(trimStrings({ a: true, b: 0, c: null })).toEqual({ a: true, b: 0, c: null });
  });
});

describe('escapeRegex', () => {
  it('escapes special regex characters', () => {
    expect(escapeRegex('hello.world')).toBe('hello\\.world');
    expect(escapeRegex('a+b*c?')).toBe('a\\+b\\*c\\?');
    expect(escapeRegex('[test]')).toBe('\\[test\\]');
  });

  it('leaves normal strings unchanged', () => {
    expect(escapeRegex('hello')).toBe('hello');
  });

  it('escapes all special characters', () => {
    const result = escapeRegex('.*+?^${}()|[]\\');
    expect(result).toBe('\\.\\*\\+\\?\\^\\$\\{\\}\\(\\)\\|\\[\\]\\\\');
  });
});

describe('stripHtml', () => {
  it('removes HTML tags from a string', () => {
    expect(stripHtml('<b>bold</b>')).toBe('bold');
    expect(stripHtml('<script>alert("xss")</script>')).toBe('alert("xss")');
  });

  it('handles strings with no HTML', () => {
    expect(stripHtml('plain text')).toBe('plain text');
  });

  it('removes nested tags', () => {
    expect(stripHtml('<div><p>hello</p></div>')).toBe('hello');
  });

  it('returns non-string input unchanged', () => {
    expect(stripHtml(42)).toBe(42);
    expect(stripHtml(null)).toBeNull();
  });
});

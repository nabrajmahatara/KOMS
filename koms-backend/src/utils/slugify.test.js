import { describe, it, expect } from 'vitest';
import slugify from './slugify.js';

describe('slugify', () => {
  it('converts text to lowercase', () => {
    expect(slugify('Chicken Momo')).toBe('chicken-momo');
  });

  it('replaces spaces with hyphens', () => {
    expect(slugify('butter chicken pizza')).toBe('butter-chicken-pizza');
  });

  it('removes special characters', () => {
    expect(slugify('Momo (Spicy!)')).toBe('momo-spicy');
  });

  it('collapses multiple hyphens', () => {
    expect(slugify('dal---bhat')).toBe('dal-bhat');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify(' -hello world- ')).toBe('hello-world');
  });

  it('replaces underscores with hyphens', () => {
    expect(slugify('kitchen_staff_menu')).toBe('kitchen-staff-menu');
  });

  it('handles empty string', () => {
    expect(slugify('')).toBe('');
  });

  it('handles numbers', () => {
    expect(slugify('Table 5 Order 12')).toBe('table-5-order-12');
  });
});

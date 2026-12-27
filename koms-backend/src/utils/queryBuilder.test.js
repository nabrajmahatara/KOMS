import { describe, it, expect } from 'vitest';
import { buildFilter, buildSort } from './queryBuilder.js';

describe('buildFilter', () => {
  it('returns empty object for empty query', () => {
    expect(buildFilter({}, {})).toEqual({});
  });

  it('ignores undefined and empty string values', () => {
    expect(buildFilter({ status: undefined, name: '' }, {})).toEqual({});
  });

  it('adds exact match filters', () => {
    const result = buildFilter({ status: 'paid', role: 'waiter' }, {});
    expect(result).toEqual({ status: 'paid', role: 'waiter' });
  });

  it('converts boolean strings to actual booleans', () => {
    const result = buildFilter({ isAvailable: 'true', isActive: 'false' }, {});
    expect(result).toEqual({ isAvailable: true, isActive: false });
  });

  it('builds $or search across searchFields', () => {
    const schema = { searchFields: ['name', 'description'] };
    const result = buildFilter({ search: 'pizza' }, schema);
    expect(result.$or).toEqual([
      { name: { $regex: 'pizza', $options: 'i' } },
      { description: { $regex: 'pizza', $options: 'i' } },
    ]);
  });

  it('builds date range filters from From/To suffixes', () => {
    const result = buildFilter({
      createdAtFrom: '2026-01-01',
      createdAtTo: '2026-12-31',
    }, {});
    expect(result.createdAt.$gte).toBeInstanceOf(Date);
    expect(result.createdAt.$lte).toBeInstanceOf(Date);
  });

  it('handles mixed filters together', () => {
    const schema = { searchFields: ['name'] };
    const result = buildFilter({
      search: 'momo',
      isAvailable: 'true',
      status: 'active',
    }, schema);
    expect(result.$or).toBeDefined();
    expect(result.isAvailable).toBe(true);
    expect(result.status).toBe('active');
  });
});

describe('buildSort', () => {
  it('defaults to -createdAt when no param given', () => {
    expect(buildSort()).toEqual({ createdAt: -1 });
  });

  it('parses ascending field', () => {
    expect(buildSort('name')).toEqual({ name: 1 });
  });

  it('parses descending field with dash prefix', () => {
    expect(buildSort('-price')).toEqual({ price: -1 });
  });

  it('parses multiple comma-separated fields', () => {
    expect(buildSort('-createdAt,name')).toEqual({ createdAt: -1, name: 1 });
  });

  it('uses custom default sort', () => {
    expect(buildSort(undefined, 'name')).toEqual({ name: 1 });
  });
});

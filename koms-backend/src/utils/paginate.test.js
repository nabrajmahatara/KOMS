import { describe, it, expect } from 'vitest';
import parsePagination, { paginatedResponse } from './paginate.js';

describe('parsePagination', () => {
  it('returns defaults when no query params given', () => {
    const result = parsePagination({});
    expect(result).toEqual({ page: 1, limit: 20, skip: 0, sort: '-createdAt' });
  });

  it('parses page and limit from query', () => {
    const result = parsePagination({ page: '3', limit: '10' });
    expect(result).toEqual({ page: 3, limit: 10, skip: 20, sort: '-createdAt' });
  });

  it('clamps limit to max 100', () => {
    const result = parsePagination({ limit: '500' });
    expect(result.limit).toBe(100);
  });

  it('clamps page to minimum 1', () => {
    const result = parsePagination({ page: '-5' });
    expect(result.page).toBe(1);
    expect(result.skip).toBe(0);
  });

  it('uses custom sort when provided', () => {
    const result = parsePagination({ sort: 'name' });
    expect(result.sort).toBe('name');
  });
});

describe('paginatedResponse', () => {
  it('builds correct pagination metadata', () => {
    const result = paginatedResponse(['a', 'b'], 50, { page: 2, limit: 10 });
    expect(result.data).toEqual(['a', 'b']);
    expect(result.pagination).toEqual({
      page: 2,
      limit: 10,
      total: 50,
      totalPages: 5,
      hasNext: true,
      hasPrev: true,
    });
  });

  it('marks hasNext false on last page', () => {
    const result = paginatedResponse([], 20, { page: 2, limit: 10 });
    expect(result.pagination.hasNext).toBe(false);
    expect(result.pagination.hasPrev).toBe(true);
  });

  it('marks hasPrev false on first page', () => {
    const result = paginatedResponse([], 5, { page: 1, limit: 10 });
    expect(result.pagination.hasPrev).toBe(false);
    expect(result.pagination.hasNext).toBe(false);
  });
});

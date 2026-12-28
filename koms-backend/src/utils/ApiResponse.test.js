import { describe, it, expect } from 'vitest';
import ApiResponse from './ApiResponse.js';

describe('ApiResponse', () => {
  it('marks 2xx as success', () => {
    const res = new ApiResponse(200, { id: 1 }, 'OK');
    expect(res.success).toBe(true);
    expect(res.statusCode).toBe(200);
    expect(res.data).toEqual({ id: 1 });
    expect(res.message).toBe('OK');
  });

  it('marks 201 as success', () => {
    expect(new ApiResponse(201).success).toBe(true);
  });

  it('marks 3xx as success', () => {
    expect(new ApiResponse(301).success).toBe(true);
  });

  it('marks 400+ as failure', () => {
    expect(new ApiResponse(400).success).toBe(false);
    expect(new ApiResponse(404).success).toBe(false);
    expect(new ApiResponse(500).success).toBe(false);
  });

  it('defaults data to null and message to "Success"', () => {
    const res = new ApiResponse(200);
    expect(res.data).toBeNull();
    expect(res.message).toBe('Success');
  });
});

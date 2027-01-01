// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useLocalStorage from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns the initial value when key is not in storage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));
    expect(result.current[0]).toBe('default');
  });

  it('reads existing value from localStorage', () => {
    localStorage.setItem('existing', JSON.stringify('saved'));
    const { result } = renderHook(() => useLocalStorage('existing', 'default'));
    expect(result.current[0]).toBe('saved');
  });

  it('writes value to localStorage on setValue', () => {
    const { result } = renderHook(() => useLocalStorage('write-key', ''));

    act(() => result.current[1]('new-value'));
    expect(result.current[0]).toBe('new-value');
    expect(JSON.parse(localStorage.getItem('write-key'))).toBe('new-value');
  });

  it('supports function updater', () => {
    const { result } = renderHook(() => useLocalStorage('counter', 0));

    act(() => result.current[1]((prev) => prev + 1));
    expect(result.current[0]).toBe(1);
  });

  it('removeValue clears the key and resets to initial', () => {
    const { result } = renderHook(() => useLocalStorage('remove-key', 'init'));

    act(() => result.current[1]('changed'));
    expect(result.current[0]).toBe('changed');

    act(() => result.current[2]());
    expect(result.current[0]).toBe('init');
    expect(localStorage.getItem('remove-key')).toBeNull();
  });

  it('handles objects', () => {
    const { result } = renderHook(() => useLocalStorage('obj-key', { a: 1 }));

    act(() => result.current[1]({ a: 2, b: 3 }));
    expect(result.current[0]).toEqual({ a: 2, b: 3 });
    expect(JSON.parse(localStorage.getItem('obj-key'))).toEqual({ a: 2, b: 3 });
  });
});

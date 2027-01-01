// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useToggle from './useToggle';

describe('useToggle', () => {
  it('defaults to false', () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current[0]).toBe(false);
  });

  it('accepts a custom initial value', () => {
    const { result } = renderHook(() => useToggle(true));
    expect(result.current[0]).toBe(true);
  });

  it('toggle flips the value', () => {
    const { result } = renderHook(() => useToggle());

    act(() => result.current[1].toggle());
    expect(result.current[0]).toBe(true);

    act(() => result.current[1].toggle());
    expect(result.current[0]).toBe(false);
  });

  it('setTrue forces value to true', () => {
    const { result } = renderHook(() => useToggle(false));

    act(() => result.current[1].setTrue());
    expect(result.current[0]).toBe(true);

    act(() => result.current[1].setTrue());
    expect(result.current[0]).toBe(true);
  });

  it('setFalse forces value to false', () => {
    const { result } = renderHook(() => useToggle(true));

    act(() => result.current[1].setFalse());
    expect(result.current[0]).toBe(false);
  });

  it('setValue sets an arbitrary value', () => {
    const { result } = renderHook(() => useToggle());

    act(() => result.current[1].setValue(true));
    expect(result.current[0]).toBe(true);
  });
});

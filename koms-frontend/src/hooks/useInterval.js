import { useEffect, useRef, useCallback } from 'react';

export default function useInterval(callback, delay, immediate = false) {
  const savedCallback = useRef(callback);
  const intervalRef = useRef(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const clear = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (delay === null) return;

    if (immediate) savedCallback.current();

    intervalRef.current = setInterval(() => savedCallback.current(), delay);

    return clear;
  }, [delay, immediate, clear]);

  return clear;
}

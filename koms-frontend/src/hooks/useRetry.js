import { useState, useCallback, useRef } from 'react';

export default function useRetry(asyncFn, { maxAttempts = 3, delayMs = 1000 } = {}) {
  const [attempts, setAttempts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const cancelled = useRef(false);

  const execute = useCallback(async (...args) => {
    cancelled.current = false;
    setLoading(true);
    setError(null);

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (cancelled.current) break;
      setAttempts(attempt);

      try {
        const result = await asyncFn(...args);
        if (!cancelled.current) {
          setData(result);
          setLoading(false);
        }
        return result;
      } catch (err) {
        if (attempt === maxAttempts || cancelled.current) {
          if (!cancelled.current) {
            setError(err);
            setLoading(false);
          }
          throw err;
        }
        await new Promise((r) => setTimeout(r, delayMs * attempt));
      }
    }
  }, [asyncFn, maxAttempts, delayMs]);

  const cancel = useCallback(() => {
    cancelled.current = true;
    setLoading(false);
  }, []);

  const reset = useCallback(() => {
    setAttempts(0);
    setError(null);
    setData(null);
    setLoading(false);
  }, []);

  return { execute, cancel, reset, attempts, loading, error, data };
}

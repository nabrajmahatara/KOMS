import { useEffect, useCallback } from "react";

export default function useKeyPress(targetKey, handler, options = {}) {
  const { ctrl = false, shift = false, alt = false, enabled = true } = options;

  const onKeyDown = useCallback(
    (event) => {
      if (!enabled) return;
      if (event.key !== targetKey) return;
      if (ctrl && !event.ctrlKey) return;
      if (shift && !event.shiftKey) return;
      if (alt && !event.altKey) return;

      event.preventDefault();
      handler(event);
    },
    [targetKey, handler, ctrl, shift, alt, enabled]
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown, enabled]);
}

import { useState, useEffect, useCallback } from 'react';

const TOAST_DURATION = 4000;

const typeStyles = {
  success: { background: '#059669', color: '#fff' },
  error: { background: '#dc2626', color: '#fff' },
  info: { background: '#2563eb', color: '#fff' },
  warning: { background: '#d97706', color: '#fff' },
};

export function Toast({ message, type = 'info', onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!visible) return null;

  const style = {
    position: 'fixed',
    bottom: '1.5rem',
    right: '1.5rem',
    padding: '0.75rem 1.25rem',
    borderRadius: '0.5rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 9999,
    fontSize: '0.875rem',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    ...typeStyles[type],
  };

  return (
    <div role="alert" aria-live="polite" style={style}>
      <span>{message}</span>
      <button
        onClick={() => { setVisible(false); if (onClose) onClose(); }}
        style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '1rem' }}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    return id;
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const ToastContainer = () => (
    <>
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => dismiss(t.id)} />
      ))}
    </>
  );

  return { show, dismiss, ToastContainer };
}

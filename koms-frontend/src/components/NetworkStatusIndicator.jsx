import { useState, useEffect, useCallback } from 'react';

const STATUS = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  SLOW: 'slow',
};

export default function NetworkStatusIndicator({ apiUrl = '/health' }) {
  const [status, setStatus] = useState(STATUS.ONLINE);
  const [latency, setLatency] = useState(null);
  const [lastChecked, setLastChecked] = useState(null);

  const checkConnection = useCallback(async () => {
    if (!navigator.onLine) {
      setStatus(STATUS.OFFLINE);
      setLatency(null);
      return;
    }

    const start = performance.now();
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);

      await fetch(apiUrl, { signal: controller.signal, cache: 'no-store' });
      clearTimeout(timeout);

      const duration = Math.round(performance.now() - start);
      setLatency(duration);
      setStatus(duration > 2000 ? STATUS.SLOW : STATUS.ONLINE);
    } catch {
      setStatus(STATUS.OFFLINE);
      setLatency(null);
    }
    setLastChecked(new Date());
  }, [apiUrl]);

  useEffect(() => {
    checkConnection();
    const interval = setInterval(checkConnection, 30000);

    const handleOnline = () => checkConnection();
    const handleOffline = () => {
      setStatus(STATUS.OFFLINE);
      setLatency(null);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [checkConnection]);

  const styles = {
    container: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: 500,
      backgroundColor:
        status === STATUS.ONLINE ? '#e8f5e9' :
        status === STATUS.SLOW ? '#fff3e0' : '#ffebee',
      color:
        status === STATUS.ONLINE ? '#2e7d32' :
        status === STATUS.SLOW ? '#e65100' : '#c62828',
    },
    dot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor:
        status === STATUS.ONLINE ? '#4caf50' :
        status === STATUS.SLOW ? '#ff9800' : '#f44336',
    },
  };

  return (
    <div style={styles.container} role="status" aria-live="polite">
      <span style={styles.dot} />
      <span>
        {status === STATUS.ONLINE && `Connected${latency ? ` (${latency}ms)` : ''}`}
        {status === STATUS.SLOW && `Slow connection (${latency}ms)`}
        {status === STATUS.OFFLINE && 'Disconnected'}
      </span>
    </div>
  );
}

import { useState, useEffect } from 'react';

export default function LoadingSkeleton({ rows = 3, showHeader = true }) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-skeleton" style={{ padding: '1rem' }}>
      {showHeader && (
        <div
          style={{
            height: '1.5rem',
            width: '40%',
            backgroundColor: '#e0e0e0',
            borderRadius: '4px',
            marginBottom: '1rem',
            animation: 'pulse 1.5s ease-in-out infinite',
          }}
        />
      )}
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          style={{
            height: '1rem',
            width: `${80 - i * 10}%`,
            backgroundColor: '#e0e0e0',
            borderRadius: '4px',
            marginBottom: '0.75rem',
            animation: 'pulse 1.5s ease-in-out infinite',
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
      <p style={{ color: '#888', fontSize: '0.875rem' }}>Loading{dots}</p>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

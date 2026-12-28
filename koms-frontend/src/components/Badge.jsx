const variantStyles = {
  success: { background: '#dcfce7', color: '#166534' },
  error: { background: '#fee2e2', color: '#991b1b' },
  warning: { background: '#fef3c7', color: '#92400e' },
  info: { background: '#dbeafe', color: '#1e40af' },
  neutral: { background: '#f3f4f6', color: '#374151' },
};

export default function Badge({ children, variant = 'neutral', className = '' }) {
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.125rem 0.5rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 500,
    lineHeight: '1.25rem',
    whiteSpace: 'nowrap',
    ...variantStyles[variant],
  };

  return (
    <span className={className} style={style}>
      {children}
    </span>
  );
}

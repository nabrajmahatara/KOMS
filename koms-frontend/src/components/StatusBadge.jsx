const STATUS_COLORS = {
  pending: { bg: '#fff3cd', text: '#856404' },
  confirmed: { bg: '#cce5ff', text: '#004085' },
  preparing: { bg: '#d4edda', text: '#155724' },
  ready: { bg: '#d1ecf1', text: '#0c5460' },
  served: { bg: '#e2e3e5', text: '#383d41' },
  paid: { bg: '#d4edda', text: '#155724' },
  cancelled: { bg: '#f8d7da', text: '#721c24' },
  awaiting_confirmation: { bg: '#fff3cd', text: '#856404' },
};

export default function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] || { bg: '#e2e3e5', text: '#383d41' };

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.25rem 0.75rem',
        borderRadius: '12px',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'capitalize',
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      {status?.replace(/_/g, ' ') || 'unknown'}
    </span>
  );
}

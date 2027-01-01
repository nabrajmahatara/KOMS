const sizeMap = { sm: 4, md: 8, lg: 12 };

export default function ProgressBar({
  value,
  max = 100,
  size = 'md',
  color = '#2563eb',
  label,
  showPercent = false,
  className = '',
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const height = sizeMap[size] || sizeMap.md;

  return (
    <div className={className} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '0.75rem' }}>
          <span>{label}</span>
          {showPercent && <span>{Math.round(pct)}%</span>}
        </div>
      )}
      <div style={{ background: '#e5e7eb', borderRadius: height / 2, overflow: 'hidden', height }}>
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: color,
            borderRadius: height / 2,
            transition: 'width 0.3s ease',
          }}
        />
      </div>
    </div>
  );
}

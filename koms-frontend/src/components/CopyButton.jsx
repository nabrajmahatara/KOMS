import useClipboard from '../hooks/useClipboard';

export default function CopyButton({ text, label = 'Copy', className = '' }) {
  const { copied, copy } = useClipboard();

  return (
    <button
      type="button"
      className={className}
      onClick={() => copy(text)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.25rem',
        padding: '0.25rem 0.5rem',
        fontSize: '0.8rem',
        border: '1px solid #d1d5db',
        borderRadius: '4px',
        background: copied ? '#d1fae5' : '#fff',
        color: copied ? '#065f46' : '#374151',
        cursor: 'pointer',
      }}
      aria-label={copied ? 'Copied!' : label}
    >
      {copied ? '✓ Copied' : label}
    </button>
  );
}

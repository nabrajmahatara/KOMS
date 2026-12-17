export default function EmptyState({ icon = '📋', title, message, children }) {
  return (
    <section
      className="panel"
      style={{
        textAlign: 'center',
        padding: '3rem 1.5rem',
      }}
    >
      <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.75rem' }}>
        {icon}
      </span>
      <h3 style={{ marginBottom: '0.5rem' }}>{title || 'Nothing here yet'}</h3>
      {message && (
        <p style={{ color: '#666', marginBottom: children ? '1rem' : 0 }}>{message}</p>
      )}
      {children}
    </section>
  );
}

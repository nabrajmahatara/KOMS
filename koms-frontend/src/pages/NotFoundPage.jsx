import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="page-shell" style={{ textAlign: 'center', paddingTop: '4rem' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>404</h1>
      <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '2rem' }}>
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="button">
        Go to Dashboard
      </Link>
    </main>
  );
}

import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="wrap not-found">
      <title>Page not found | Greania Build Solutions</title>
      <h1>Page not found</h1>
      <p className="lead" style={{ marginBlock: '1.25rem 2rem' }}>The link may be old or mistyped.</p>
      <Link to="/" className="btn btn-dark">Go to the home page</Link>
    </section>
  );
}

export default NotFound;

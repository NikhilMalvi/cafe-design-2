import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { cafe } from '../data/cafe';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={`Page not found — ${cafe.name}`}
        description={`The page you requested could not be found on ${cafe.name}.`}
      />

      <section className="not-found">
        <div className="container motion-enter-up">
          <p className="not-found-code mono">404</p>
          <h1>Page not found</h1>
          <p className="not-found-lead">
            The link may be old or mistyped. Head back home or open the menu.
          </p>
          <div className="actions-row">
            <Link to="/" className="btn btn-primary">
              Home
            </Link>
            <Link to="/menu" className="btn btn-secondary">
              Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

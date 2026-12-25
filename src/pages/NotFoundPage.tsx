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
          <h1>Page not found</h1>
          <p className="not-found-lead">
            That page could not be found. Go back home or open the menu.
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

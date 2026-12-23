import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <section className="bg-dark-radial text-ivory min-h-[70vh] flex items-center py-20">
      <SEO
        title="Page Not Found (404)"
        description="The page you requested could not be found."
        path="/404"
        noIndex
      />
      <div className="container-lux text-center max-w-xl mx-auto space-y-6">
        <p className="font-heading font-bold text-7xl sm:text-8xl text-gold-sheen leading-none">
          404
        </p>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl text-ivory">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-ivory/70">
          The page you are looking for may have moved, been renamed, or no longer exists.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link to="/" className="btn-gold">
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link to="/products" className="btn-outline-gold">
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}

import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumb({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 font-nav text-[11px] uppercase tracking-[0.14em] ${
          dark ? 'text-ivory/65' : 'text-charcoal/60'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors ${dark ? 'hover:text-gold' : 'hover:text-gold-luxury'}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={dark ? 'text-gold-light' : 'text-matte font-semibold'}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className="w-3.5 h-3.5 opacity-55" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

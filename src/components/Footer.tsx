import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE } from '../config/site';
import { trackPhoneClick } from '../lib/analytics';

export function Footer() {
  return (
    <footer className="bg-matte text-ivory/75 border-t border-gold/25">
      <div className="container-lux py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={SITE.logoMark}
                alt={SITE.name}
                width={48}
                height={48}
                className="h-12 w-auto object-contain"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-heading font-bold text-sm tracking-[0.14em] text-gold uppercase">
                  {SITE.shortName}
                </span>
                <span className="font-nav text-[10px] tracking-[0.2em] text-ivory/80 uppercase">
                  {SITE.subName}
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-ivory/65">
              Established in {SITE.established} in Chalai, Thiruvananthapuram. Offering
              Textile &amp; Garments Trading, Promotional Textile Printing Works, Fashion
              Accessories, and Cosmetics &amp; Beauty Products.
            </p>
            <p className="font-nav text-[11px] uppercase tracking-[0.18em] text-gold-light">
              {SITE.tagline}
            </p>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.15em] text-gold mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/products" className="hover:text-gold transition-colors">All Products</Link></li>
              <li><Link to="/textiles-fabrics" className="hover:text-gold transition-colors">Textiles &amp; Fabrics</Link></li>
              <li><Link to="/garments" className="hover:text-gold transition-colors">Garments</Link></li>
              <li><Link to="/fashion-accessories" className="hover:text-gold transition-colors">Fashion Accessories</Link></li>
              <li><Link to="/cosmetics-beauty" className="hover:text-gold transition-colors">Cosmetics &amp; Beauty</Link></li>
              <li><Link to="/textile-printing" className="hover:text-gold transition-colors">Textile Printing</Link></li>
            </ul>
          </div>

          {/* Company & Policies */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.15em] text-gold mb-4">
              Company &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link to="/orders" className="hover:text-gold transition-colors">Order History</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="hover:text-gold transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/shipping-delivery-policy" className="hover:text-gold transition-colors">Shipping &amp; Delivery</Link></li>
              <li><Link to="/return-refund-policy" className="hover:text-gold transition-colors">Return &amp; Refund</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.15em] text-gold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackPhoneClick()}
                  className="hover:text-gold transition-colors font-medium text-ivory"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={SITE.emailHref}
                  className="hover:text-gold transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={SITE.mapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-gold transition-colors"
                >
                  {SITE.address}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="container-lux py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/55">
          <p>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</p>
          <p className="text-center sm:text-right">
            Demo prices &amp; editable policy templates shown during development. Confirm before launch.
          </p>
        </div>
      </div>
    </footer>
  );
}

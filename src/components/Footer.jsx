import { ArrowUpRight } from 'lucide-react';
import { CAFE_INFO, NAV_LINKS } from '../data/cafeData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__wordmark">{CAFE_INFO.brandWordmark}</span>
            <p className="footer__tagline">{CAFE_INFO.tagline}</p>
            <p className="footer__desc">
              Specialty coffee, matcha, tea, French toast, desserts, and comfort food in
              Pandaripuram, Ongole.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Visit &amp; Hours</h3>
            <p className="footer__text">{CAFE_INFO.address.full}</p>
            <p className="footer__text footer__hours">{CAFE_INFO.hours.label}</p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Connect</h3>
            <a href={CAFE_INFO.phoneHref} className="footer__link">
              {CAFE_INFO.phone}
            </a>
            <a
              href={CAFE_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              WhatsApp Enquiry
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              Google Maps Location
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {year} {CAFE_INFO.brandName}, Ongole. All rights reserved.
          </p>
          <p className="footer__rating">
            Google Rating: {CAFE_INFO.rating.score}/{CAFE_INFO.rating.outOf} (
            {CAFE_INFO.rating.totalReviews} Reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}

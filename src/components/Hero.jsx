import { ArrowRight, MapPin, Clock, Star } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow reveal-up">{CAFE_INFO.tagline}</span>

          <h1 className="hero__title reveal-up reveal-delay-1">
            Good Coffee.
            <br />
            <em>Better Moments.</em>
          </h1>

          <p className="hero__subtitle reveal-up reveal-delay-2">
            From carefully crafted coffee and refreshing matcha to indulgent desserts and delicious
            bites, find your perfect cafe moment.
          </p>

          <div className="hero__actions reveal-up reveal-delay-3">
            <a href="#menu" className="btn btn--primary">
              Explore Our Menu
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--secondary">
              <MapPin size={15} aria-hidden="true" />
              Find Our Cafe
            </a>
          </div>

          <div className="hero__meta reveal-up reveal-delay-3">
            <div className="hero__meta-item">
              <Clock size={15} aria-hidden="true" />
              <span>{CAFE_INFO.hours.label}</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <Star size={15} fill="currentColor" aria-hidden="true" />
              <span>
                {CAFE_INFO.rating.score}/{CAFE_INFO.rating.outOf} · {CAFE_INFO.rating.totalReviews}{' '}
                Google Reviews
              </span>
            </div>
          </div>
        </div>

        <div className="hero__visual reveal-up reveal-delay-1">
          <figure className="hero__primary-frame">
            <img
              src="/images/hero-coffee.jpg"
              alt="Freshly poured specialty cappuccino with Rosetta latte art on warm wood"
              className="hero__primary-img"
            />
          </figure>

          <figure className="hero__secondary-frame">
            <img
              src="/images/gallery-iced-coffee.jpg"
              alt="Iced latte swirling with cold milk at Cappuccino Cafe"
              className="hero__secondary-img"
            />
          </figure>

          <aside className="hero__editorial-note" aria-label="Cafe Location and Services">
            <span className="hero__note-label">Pandaripuram · Ongole</span>
            <p className="hero__note-text">Dine-in · Outdoor Seating · Takeaway · Delivery</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

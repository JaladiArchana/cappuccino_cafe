import { Coffee, Armchair, Sun, Laptop } from 'lucide-react';
import { CAFE_INFO, EXPERIENCE_FEATURES } from '../data/cafeData';
import './CafeExperience.css';

const ICONS = {
  'coffee-desserts': Coffee,
  'comfortable-seating': Armchair,
  'outdoor-seating': Sun,
  'laptop-friendly': Laptop,
};

export default function CafeExperience() {
  return (
    <section id="experience" className="experience">
      <div className="container experience__grid">
        <div className="experience__content">
          <span className="eyebrow">The Cafe Experience</span>
          <h2 className="experience__title">
            Designed for Quiet Mornings, Friends &amp; Focused Afternoons
          </h2>
          <p className="experience__lead">
            Whether you are stopping by with friends for coffee and desserts, working on your
            laptop, or choosing outdoor seating for a casual evening, Cappuccino Cafe fits your
            pace.
          </p>

          <div className="experience__list">
            {EXPERIENCE_FEATURES.map((feat) => {
              const Icon = ICONS[feat.id] || Coffee;
              return (
                <div key={feat.id} className="experience__item">
                  <div className="experience__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="experience__item-title">{feat.title}</h3>
                    <p className="experience__item-desc">{feat.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="experience__services" aria-label="Available Services">
            <span className="experience__services-label">Available Services</span>
            <ul className="experience__services-list">
              {CAFE_INFO.services.map((service) => (
                <li key={service} className="experience__service-item">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="experience__visual">
          <figure className="experience__figure">
            <img
              src="/images/experience-interior.jpg"
              alt="Wooden tables, warm lighting, and casual seating inside Cappuccino Cafe"
              loading="lazy"
            />
          </figure>
          <div className="experience__caption">
            <span className="experience__caption-title">Casual &amp; Trendy Atmosphere</span>
            <p className="experience__caption-text">
              Great coffee, tea selection, and desserts — available for dine-in, outdoor seating,
              takeaway, and delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

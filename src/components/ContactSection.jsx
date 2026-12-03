import { Phone, MessageCircle, MapPin, Clock, Navigation } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import './ContactSection.css';

export default function ContactSection() {
  const generalWhatsApp = `${CAFE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    'Hello Cappuccino Cafe, I would like to enquire about visiting or ordering.'
  )}`;

  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <div className="contact__details">
          <span className="eyebrow">Visit Us</span>
          <h2 className="contact__title">Find Cappuccino Cafe in Ongole</h2>
          <p className="contact__lead">
            Drop in for morning coffee, an afternoon matcha break, or evening plates with friends —
            open every day of the week.
          </p>

          <dl className="contact__info-list">
            <div className="contact__info-item">
              <dt>
                <MapPin size={16} aria-hidden="true" />
                <span>Address</span>
              </dt>
              <dd>
                {CAFE_INFO.address.line1}
                <br />
                {CAFE_INFO.address.line2}
                <br />
                {CAFE_INFO.address.line3}
              </dd>
            </div>

            <div className="contact__info-item">
              <dt>
                <Clock size={16} aria-hidden="true" />
                <span>Opening Hours</span>
              </dt>
              <dd>{CAFE_INFO.hours.label}</dd>
            </div>

            <div className="contact__info-item">
              <dt>
                <Phone size={16} aria-hidden="true" />
                <span>Phone</span>
              </dt>
              <dd>
                <a href={CAFE_INFO.phoneHref} className="contact__phone-link">
                  {CAFE_INFO.phone}
                </a>
              </dd>
            </div>
          </dl>

          <div className="contact__actions">
            <a href={CAFE_INFO.phoneHref} className="btn btn--primary">
              <Phone size={15} aria-hidden="true" />
              Call Now
            </a>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--tan"
            >
              <Navigation size={15} aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>

        <aside className="contact__location-card" aria-label="Cafe Location Card">
          <figure className="contact__location-photo">
            <img
              src="/images/story-barista.jpg"
              alt="Cappuccino Cafe counter and warm seating in Pandaripuram, Ongole"
              loading="lazy"
            />
          </figure>
          <div className="contact__location-body">
            <div className="contact__location-pin">
              <MapPin size={18} aria-hidden="true" />
              <span>Near SBI Bank · Pandaripuram</span>
            </div>
            <h3 className="contact__location-name">{CAFE_INFO.brandName}</h3>
            <p className="contact__location-addr">{CAFE_INFO.address.full}</p>
            <div className="contact__location-services">
              {CAFE_INFO.services.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

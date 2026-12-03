import { CAFE_INFO } from '../data/cafeData';
import './OurStory.css';

export default function OurStory() {
  return (
    <section id="our-story" className="story">
      <div className="container story__grid">
        <div className="story__images">
          <figure className="story__img-main">
            <img
              src="/images/story-interior.jpg"
              alt="Warm sunlit window table inside Cappuccino Cafe with wooden seating and greenery"
              loading="lazy"
            />
          </figure>
          <figure className="story__img-inset">
            <img
              src="/images/story-barista.jpg"
              alt="Barista preparing fresh coffee behind the wooden counter at Cappuccino Cafe"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="story__content">
          <span className="eyebrow">Our Story</span>
          <h2 className="story__title">More Than Just a Coffee Break</h2>

          <div className="story__copy">
            <p>
              At Cappuccino Cafe in Ongole, every visit is built around unhurried moments — whether
              you are dropping in for an early morning espresso at 7:00 AM, cooling down with an
              iced matcha or signature shake, or sharing warm French toast and pasta with friends.
            </p>
            <p>
              Designed with a casual, contemporary feel and welcoming indoor and outdoor seating,
              the space fits effortlessly into your day. Settle in with your laptop for a focused
              work session, catch up over tea and desserts, or stop by for a quick takeaway cup on
              Mangamuru Road.
            </p>
          </div>

          <dl className="story__pillars">
            <div className="story__pillar">
              <dt>Crafted Menu</dt>
              <dd>Hot &amp; cold coffees, matcha, teas, shakes, French toast, and savory bites.</dd>
            </div>
            <div className="story__pillar">
              <dt>Work &amp; Hangout Ready</dt>
              <dd>Casual atmosphere suited equally for laptops, solo reading, and group catch-ups.</dd>
            </div>
            <div className="story__pillar">
              <dt>Open All Week</dt>
              <dd>{CAFE_INFO.hours.label}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

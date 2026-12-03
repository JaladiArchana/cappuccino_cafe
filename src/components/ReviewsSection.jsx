import { Star, ExternalLink } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import './ReviewsSection.css';

export default function ReviewsSection() {
  const fullStars = 4;

  return (
    <section id="reviews" className="reviews">
      <div className="container reviews__grid">
        <div className="reviews__summary">
          <span className="eyebrow">Guest Feedback</span>
          <h2 className="reviews__title">Rated on Google by Ongole Guests</h2>

          <div className="reviews__score-block">
            <div className="reviews__score-number">
              <span className="reviews__score-big">{CAFE_INFO.rating.score}</span>
              <span className="reviews__score-denom">/ {CAFE_INFO.rating.outOf}</span>
            </div>

            <div className="reviews__score-meta">
              <div className="reviews__stars" aria-label="4.2 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={18}
                    fill={idx < fullStars ? 'currentColor' : 'none'}
                    className={idx < fullStars ? 'star--filled' : 'star--partial'}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="reviews__count">
                Based on <strong>{CAFE_INFO.rating.totalReviews} Google Reviews</strong>
              </p>
            </div>
          </div>

          <p className="reviews__honest-note">
            Across {CAFE_INFO.rating.totalReviews} public Google reviews, visitors highlight the
            everyday value, coffee selection, flavor consistency, and relaxed ambience — alongside
            occasional constructive guest feedback typical of a busy local cafe.
          </p>

          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            View Google Reviews
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="reviews__themes" aria-label="Common Google Review Themes">
          {CAFE_INFO.reviewThemes.map((theme, index) => (
            <article key={theme.title} className="review-theme">
              <span className="review-theme__index">0{index + 1}</span>
              <div>
                <h3 className="review-theme__title">{theme.title}</h3>
                <p className="review-theme__desc">{theme.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

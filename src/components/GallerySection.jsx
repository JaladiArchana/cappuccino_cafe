import { GALLERY_ITEMS } from '../data/cafeData';
import './GallerySection.css';

export default function GallerySection() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <header className="gallery__header">
          <div>
            <span className="eyebrow">Visual Journal</span>
            <h2 className="gallery__title">Inside Cappuccino Cafe</h2>
          </div>
          <p className="gallery__subtitle">
            Morning espresso pours, chilled matcha, warm plates, and the everyday rhythm of our
            Pandaripuram space.
          </p>
        </header>

        <div className="gallery__mosaic">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className={`gallery-card gallery-card--${item.layout}`}>
              <div className="gallery-card__frame">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <figcaption className="gallery-card__caption">
                <span className="gallery-card__cat">{item.category}</span>
                <span className="gallery-card__title">{item.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

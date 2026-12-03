import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { SIGNATURE_SPECIALS } from '../data/cafeData';
import { getWhatsAppEnquiryUrl } from '../data/menuData';
import './SignatureSpecials.css';

export default function SignatureSpecials() {
  const [biscoffToast, biscoffShake, biscoffAffogato, cranberryMontBlanc, mangoMatcha, vietnameseLatte] =
    SIGNATURE_SPECIALS;

  return (
    <section id="specials" className="specials">
      <div className="container">
        <header className="specials__header">
          <div>
            <span className="eyebrow eyebrow--light">Curated Selection</span>
            <h2 className="specials__title">Signature Specials</h2>
          </div>
          <p className="specials__intro">
            Six house favorites across the espresso bar, matcha counter, and dessert kitchen —
            crafted to order every day.
          </p>
        </header>

        {/* Spread 1: Asymmetric Lead Feature (01 + 02) */}
        <div className="specials__lead-spread">
          <article className="special-feature">
            <div className="special-feature__media">
              <img src={biscoffToast.image} alt={biscoffToast.imageAlt} loading="lazy" />
            </div>
            <div className="special-feature__body">
              <div className="special-feature__top">
                <span className="special-num">{biscoffToast.editorialNumber}</span>
                <span className="special-tag">{biscoffToast.subtitle}</span>
              </div>
              <h3 className="special-feature__name">{biscoffToast.name}</h3>
              <div className="special-feature__footer">
                <span className="special-price">₹{biscoffToast.price}</span>
                <a
                  href={getWhatsAppEnquiryUrl(biscoffToast.name, biscoffToast.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--tan special-btn"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </article>

          <article className="special-vertical">
            <div className="special-vertical__meta">
              <span className="special-num">{biscoffShake.editorialNumber}</span>
              <span className="special-tag">{biscoffShake.subtitle}</span>
            </div>
            <div className="special-vertical__media">
              <img src={biscoffShake.image} alt={biscoffShake.imageAlt} loading="lazy" />
            </div>
            <div className="special-vertical__footer">
              <div>
                <h3 className="special-vertical__name">{biscoffShake.name}</h3>
                <span className="special-price special-price--sm">₹{biscoffShake.price}</span>
              </div>
              <a
                href={getWhatsAppEnquiryUrl(biscoffShake.name, biscoffShake.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="special-link"
                aria-label={`Enquire about ${biscoffShake.name}`}
              >
                Enquire
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Spread 2: Staggered Editorial Trio (03 + 04 + 05) */}
        <div className="specials__trio">
          <article className="special-trio-a">
            <div className="special-trio-a__head">
              <span className="special-num">{biscoffAffogato.editorialNumber}</span>
              <span className="special-tag">{biscoffAffogato.subtitle}</span>
            </div>
            <h3 className="special-trio__name">{biscoffAffogato.name}</h3>
            <div className="special-trio-a__media">
              <img src={biscoffAffogato.image} alt={biscoffAffogato.imageAlt} loading="lazy" />
            </div>
            <div className="special-trio__bar">
              <span className="special-price special-price--sm">₹{biscoffAffogato.price}</span>
              <a
                href={getWhatsAppEnquiryUrl(biscoffAffogato.name, biscoffAffogato.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="special-link"
              >
                Enquire
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="special-trio-b">
            <div className="special-trio-b__media">
              <img
                src={cranberryMontBlanc.image}
                alt={cranberryMontBlanc.imageAlt}
                loading="lazy"
              />
            </div>
            <div className="special-trio-b__content">
              <div className="special-trio-b__meta">
                <span className="special-num">{cranberryMontBlanc.editorialNumber}</span>
                <span className="special-tag">{cranberryMontBlanc.subtitle}</span>
              </div>
              <h3 className="special-trio__name">{cranberryMontBlanc.name}</h3>
              <div className="special-trio__bar">
                <span className="special-price special-price--sm">₹{cranberryMontBlanc.price}</span>
                <a
                  href={getWhatsAppEnquiryUrl(cranberryMontBlanc.name, cranberryMontBlanc.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="special-link"
                >
                  Enquire
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          <article className="special-trio-c">
            <div className="special-trio-c__media">
              <img src={mangoMatcha.image} alt={mangoMatcha.imageAlt} loading="lazy" />
            </div>
            <div className="special-trio-c__content">
              <span className="special-tag special-tag--sage">{mangoMatcha.subtitle}</span>
              <h3 className="special-trio__name">{mangoMatcha.name}</h3>
              <div className="special-trio__bar">
                <span className="special-price special-price--sm">₹{mangoMatcha.price}</span>
                <a
                  href={getWhatsAppEnquiryUrl(mangoMatcha.name, mangoMatcha.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light-outline special-btn-sm"
                >
                  Enquire
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Spread 3: Closing Horizontal Pour Feature (06) */}
        <article className="special-closing">
          <div className="special-closing__copy">
            <div className="special-closing__meta">
              <span className="special-num">{vietnameseLatte.editorialNumber}</span>
              <span className="special-tag">{vietnameseLatte.subtitle}</span>
            </div>
            <h3 className="special-closing__name">{vietnameseLatte.name}</h3>
            <div className="special-closing__actions">
              <span className="special-price">₹{vietnameseLatte.price}</span>
              <a
                href={getWhatsAppEnquiryUrl(vietnameseLatte.name, vietnameseLatte.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--tan special-btn"
              >
                <MessageCircle size={15} aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
          <div className="special-closing__media">
            <img src={vietnameseLatte.image} alt={vietnameseLatte.imageAlt} loading="lazy" />
          </div>
        </article>
      </div>
    </section>
  );
}

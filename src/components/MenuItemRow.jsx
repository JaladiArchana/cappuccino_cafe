import { MessageCircle } from 'lucide-react';
import { getWhatsAppEnquiryUrl } from '../data/menuData';

export default function MenuItemRow({ item, categoryName }) {
  const enquiryUrl = getWhatsAppEnquiryUrl(item.name, item.price);

  return (
    <article className="menu-row">
      {item.image && (
        <div className="menu-row__thumb">
          <img src={item.image} alt={item.name} loading="lazy" />
        </div>
      )}

      <div className="menu-row__main">
        <div className="menu-row__title-group">
          <h3 className="menu-row__name">{item.name}</h3>
          <div className="menu-row__badges">
            {categoryName && <span className="menu-row__cat-label">{categoryName}</span>}
            {item.signature && <span className="menu-row__sig-badge">Signature</span>}
          </div>
        </div>
        {item.description && <p className="menu-row__desc">{item.description}</p>}
      </div>

      <div className="menu-row__right">
        <span className="menu-row__price">₹{item.price}</span>
        <a
          href={enquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="menu-row__enquire"
          aria-label={`Enquire about ${item.name} priced at ₹${item.price} on WhatsApp`}
        >
          <MessageCircle size={14} aria-hidden="true" />
          <span>Enquire</span>
        </a>
      </div>
    </article>
  );
}

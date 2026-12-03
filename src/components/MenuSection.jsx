import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import MenuItemRow from './MenuItemRow';
import './MenuSection.css';

export default function MenuSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(MENU_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const categoryMap = useMemo(() => {
    const map = new Map();
    MENU_CATEGORIES.forEach((cat) => map.set(cat.id, cat));
    return map;
  }, []);

  const itemCountsByCategory = useMemo(() => {
    const counts = {};
    MENU_ITEMS.forEach((item) => {
      counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
    });
    return counts;
  }, []);

  const activeCategory = categoryMap.get(activeCategoryId) || MENU_CATEGORIES[0];

  const displayedItems = useMemo(() => {
    if (isSearching) {
      return MENU_ITEMS.filter((item) => item.name.toLowerCase().includes(trimmedQuery));
    }
    return MENU_ITEMS.filter((item) => item.categoryId === activeCategoryId);
  }, [activeCategoryId, isSearching, trimmedQuery]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategoryId(categoryId);
    if (isSearching) {
      setSearchQuery('');
    }
  };

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <header className="menu-section__header">
          <div className="menu-section__heading">
            <span className="eyebrow">Digital Menu</span>
            <h2 className="menu-section__title">Crafted From Morning to Night</h2>
          </div>

          <div className="menu-search" role="search">
            <label htmlFor="menu-search-input" className="sr-only">
              Search menu items by name
            </label>
            <Search size={17} className="menu-search__icon" aria-hidden="true" />
            <input
              id="menu-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee, matcha, French toast, momos..."
              className="menu-search__input"
            />
            {isSearching && (
              <button
                type="button"
                className="menu-search__clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear menu search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </header>

        {/* Category Filter Navigation */}
        <div className="menu-categories" role="tablist" aria-label="Menu Categories">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = !isSearching && cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(cat.id)}
                className={`menu-tab ${isActive ? 'menu-tab--active' : ''}`}
              >
                <span>{cat.name}</span>
                <span className="menu-tab__count">{itemCountsByCategory[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Banner / Search Status */}
        <div className="menu-board">
          {!isSearching ? (
            <aside className="menu-board__aside">
              <figure className="menu-board__cover">
                <img
                  src={activeCategory.image}
                  alt={`${activeCategory.name} at Cappuccino Cafe`}
                  key={activeCategory.id}
                />
              </figure>
              <div className="menu-board__aside-meta">
                <span className="menu-board__aside-kicker">Category</span>
                <h3 className="menu-board__aside-title">{activeCategory.name}</h3>
                <p className="menu-board__aside-count">
                  {displayedItems.length} {displayedItems.length === 1 ? 'selection' : 'selections'}{' '}
                  available
                </p>
                <p className="menu-board__aside-note">
                  Tap <strong>Enquire</strong> on any item to message Cappuccino Cafe directly on
                  WhatsApp.
                </p>
              </div>
            </aside>
          ) : (
            <div className="menu-search-status">
              <p>
                Showing <strong>{displayedItems.length}</strong>{' '}
                {displayedItems.length === 1 ? 'result' : 'results'} for &ldquo;{searchQuery.trim()}
                &rdquo;
              </p>
              <button
                type="button"
                className="menu-search-status__reset"
                onClick={() => setSearchQuery('')}
              >
                Return to {activeCategory.name}
              </button>
            </div>
          )}

          {/* Menu Rows */}
          <div
            className={`menu-board__list ${isSearching ? 'menu-board__list--full' : ''}`}
            key={isSearching ? `search-${trimmedQuery}` : activeCategoryId}
          >
            {displayedItems.length > 0 ? (
              displayedItems.map((item) => (
                <MenuItemRow
                  key={item.id}
                  item={item}
                  categoryName={isSearching ? categoryMap.get(item.categoryId)?.name : undefined}
                />
              ))
            ) : (
              <div className="menu-empty">
                <p className="menu-empty__title">No menu items matched &ldquo;{searchQuery.trim()}&rdquo;</p>
                <p className="menu-empty__subtitle">
                  Try searching for cappuccino, matcha, Biscoff, pasta, momos, or clear your search
                  to browse by category.
                </p>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

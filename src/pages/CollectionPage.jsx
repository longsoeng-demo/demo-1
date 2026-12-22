import { useEffect, useMemo, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import VesselCard from '../components/VesselCard';
import VesselModal from '../components/VesselModal';
import {
  CATEGORIES,
  GLAZE_FAMILIES,
  KILN_CYCLE,
  STUDIO_FAQS,
  VESSELS,
} from '../data/studioData';

export default function CollectionPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGlaze, setSelectedGlaze] = useState('all');
  const [sortBy, setSortBy] = useState('curated');
  const [inspectedVessel, setInspectedVessel] = useState(null);

  useEffect(() => {
    document.title = `Objects · Firing #${KILN_CYCLE.cycleNumber} — KŌBŌ`;
  }, []);

  const filteredVessels = useMemo(() => {
    let list = VESSELS.filter((vessel) => {
      const matchCategory = selectedCategory === 'all' || vessel.category === selectedCategory;
      const matchGlaze = selectedGlaze === 'all' || vessel.glazeId === selectedGlaze;
      return matchCategory && matchGlaze;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rarity') {
      list = [...list].sort((a, b) => a.editionRemaining - b.editionRemaining);
    }
    return list;
  }, [selectedCategory, selectedGlaze, sortBy]);

  const hasActiveFilters = selectedCategory !== 'all' || selectedGlaze !== 'all';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedGlaze('all');
    setSortBy('curated');
  };

  return (
    <>
      <section className="page-header" aria-labelledby="page-heading">
        <div className="container page-header__grid">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" /> Archive Release · Firing #
              {KILN_CYCLE.cycleNumber}
            </span>
            <h1 id="page-heading" tabIndex={-1} className="page-header__title">
              Numbered Stoneware Objects
            </h1>
          </div>
          <p className="page-header__lead">
            Unloaded from our Kyoto tunnel kiln after nine days of cooling. Filter by form or raw
            ash glaze family, inspect kiln notes, and reserve directly into your Studio Bag.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }} aria-label="Ceramic catalog">
        <div className="container">
          <div className="catalog-controls">
            <div className="catalog-controls__row">
              <div className="filter-pills" role="group" aria-label="Filter by object category">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className="filter-pill"
                    aria-pressed={selectedCategory === category.id}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <label className="catalog-sort">
                <span>Sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort objects"
                >
                  <option value="curated">Studio Curated</option>
                  <option value="rarity">Rarest Remaining</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>

            <div className="catalog-controls__row">
              <div className="filter-pills" role="group" aria-label="Filter by glaze family">
                {GLAZE_FAMILIES.map((glaze) => (
                  <button
                    key={glaze.id}
                    type="button"
                    className="filter-pill"
                    aria-pressed={selectedGlaze === glaze.id}
                    onClick={() => setSelectedGlaze(glaze.id)}
                  >
                    {glaze.swatch && (
                      <span
                        className="glaze-dot"
                        style={{ backgroundColor: glaze.swatch }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{glaze.label}</span>
                  </button>
                ))}
              </div>

              <div className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                Showing {filteredVessels.length} of {VESSELS.length} editions
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={resetFilters}
                    style={{ marginLeft: '0.6rem' }}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {filteredVessels.length === 0 ? (
            <div className="empty-catalog">
              <h3>No vessels match that pairing</h3>
              <p>
                Wood-ash glazes are limited to specific kiln shelves each firing. Try clearing one
                filter to view available pieces.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Show All Firing #{KILN_CYCLE.cycleNumber} Objects
              </button>
            </div>
          ) : (
            <div className="vessel-grid">
              {filteredVessels.map((vessel, index) => (
                <VesselCard
                  key={vessel.id}
                  vessel={vessel}
                  onInspect={setInspectedVessel}
                  isLcp={index === 0}
                  eager={index < 3}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Studio Care & Archival Notes Accordion (native <details name="...">) */}
      <section className="section section--tinted" aria-labelledby="faq-heading">
        <div className="container faq-section">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> Collector Notes
          </span>
          <h2 id="faq-heading" className="process-heading">
            Firing variation, crating &amp; bespoke commissions
          </h2>

          <div className="faq-list">
            {STUDIO_FAQS.map((faq, idx) => (
              <details
                key={faq.id}
                name="studio-faq"
                className="faq-item"
                open={idx === 0}
              >
                <summary>
                  <span>{faq.question}</span>
                  <Plus className="faq-item__icon" size={20} aria-hidden="true" />
                </summary>
                <div className="faq-item__answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <VesselModal vessel={inspectedVessel} onClose={() => setInspectedVessel(null)} />
    </>
  );
}

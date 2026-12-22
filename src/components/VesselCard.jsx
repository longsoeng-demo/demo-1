import { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import { useBag } from '../context/useBag';

export default function VesselCard({ vessel, onInspect, eager = false, isLcp = false }) {
  const { addItem } = useBag();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(vessel);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="vessel-card reveal-on-scroll">
      <div className="vessel-card__media">
        <img
          className="vessel-card__img"
          src={vessel.image}
          alt={vessel.alt}
          width="600"
          height="800"
          loading={eager || isLcp ? undefined : 'lazy'}
          fetchPriority={isLcp ? 'high' : undefined}
        />
        <span className="vessel-card__edition">
          {vessel.editionRemaining} / {vessel.editionTotal} left
        </span>
      </div>

      <div className="vessel-card__body">
        <div className="vessel-card__meta">
          <span>{vessel.code}</span>
          <span className="glaze-pill">
            <span
              className="glaze-dot"
              style={{ backgroundColor: vessel.glazeSwatch }}
              aria-hidden="true"
            />
            {vessel.glazeName}
          </span>
        </div>

        <div className="vessel-card__title-row">
          <h3 className="vessel-card__title">{vessel.name}</h3>
          <span className="vessel-card__price">${vessel.price}</span>
        </div>
        <p className="vessel-card__jp">{vessel.japaneseName}</p>
        <p className="vessel-card__desc">{vessel.summary}</p>

        <div className="vessel-card__actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onInspect(vessel)}
          >
            <Eye size={14} aria-hidden="true" />
            Inspect
          </button>
          <button
            type="button"
            className={justAdded ? 'btn btn-accent btn-sm' : 'btn btn-primary btn-sm'}
            onClick={handleAdd}
          >
            {justAdded ? (
              <>
                <Check size={14} aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <Plus size={14} aria-hidden="true" />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

import { useRef } from 'react';
import { Plus, X } from 'lucide-react';
import { useBag } from '../context/useBag';
import { closeTopLayer, useModalDialog } from '../utils/topLayer';

export default function VesselModal({ vessel, onClose }) {
  const dialogRef = useRef(null);
  const { addItem, openDrawer } = useBag();

  useModalDialog(dialogRef, Boolean(vessel), onClose);

  const handleClose = () => {
    closeTopLayer(dialogRef.current).then(onClose);
  };

  const handleAcquire = () => {
    if (!vessel) return;
    addItem(vessel);
    closeTopLayer(dialogRef.current).then(() => {
      onClose();
      openDrawer();
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="kobo-dialog kobo-dialog--modal"
      aria-labelledby="vessel-modal-title"
      {...{ closedby: 'any' }}
    >
      {vessel && (
        <div className="vessel-modal-grid">
          <div className="vessel-modal__media">
            <img
              src={vessel.image}
              alt={vessel.alt}
              width="600"
              height="800"
              fetchPriority="low"
            />
          </div>

          <div className="vessel-modal__content">
            <div className="vessel-modal__header">
              <div>
                <span className="eyebrow">
                  {vessel.code} · {vessel.categoryLabel}
                </span>
                <h2 id="vessel-modal-title" className="vessel-modal__title">
                  {vessel.name}
                </h2>
                <p className="vessel-card__jp">{vessel.japaneseName}</p>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={handleClose}
                aria-label="Close object details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="vessel-modal__note">{vessel.summary}</p>
            <p className="vessel-modal__note">{vessel.craftNotes}</p>

            <dl className="vessel-modal__specs">
              <div>
                <dt>Clay Body</dt>
                <dd>{vessel.clayBody}</dd>
              </div>
              <div>
                <dt>Glaze</dt>
                <dd className="glaze-pill">
                  <span
                    className="glaze-dot"
                    style={{ backgroundColor: vessel.glazeSwatch }}
                    aria-hidden="true"
                  />
                  {vessel.glazeName}
                </dd>
              </div>
              <div>
                <dt>Firing</dt>
                <dd>{vessel.firingTemp}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{vessel.dimensions}</dd>
              </div>
              <div>
                <dt>Capacity / Weight</dt>
                <dd>
                  {vessel.volume} · {vessel.weight}
                </dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>
                  {vessel.editionRemaining} of {vessel.editionTotal} remaining
                </dd>
              </div>
            </dl>

            <p className="vessel-modal__care">
              <strong>Care:</strong> {vessel.care}
            </p>

            <div className="vessel-modal__footer">
              <div>
                <span className="eyebrow">Studio Price</span>
                <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                  ${vessel.price} USD
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={handleAcquire}>
                <Plus size={16} aria-hidden="true" />
                Add to Studio Bag
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

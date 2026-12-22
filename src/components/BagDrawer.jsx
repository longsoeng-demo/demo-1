import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useBag } from '../context/useBag';
import { closeTopLayer, useModalDialog } from '../utils/topLayer';
import { navigateWithTransition } from '../utils/viewTransition';

export default function BagDrawer() {
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const { items, totalItems, subtotal, isDrawerOpen, closeDrawer, updateQty, removeItem, clearBag } =
    useBag();
  const [inquiryCode, setInquiryCode] = useState(null);

  useModalDialog(dialogRef, isDrawerOpen, () => {
    closeDrawer();
    setInquiryCode(null);
  });

  const handleClose = () => {
    closeTopLayer(dialogRef.current).then(() => {
      closeDrawer();
      setInquiryCode(null);
    });
  };

  const handleBrowse = () => {
    closeTopLayer(dialogRef.current).then(() => {
      closeDrawer();
      navigateWithTransition(navigate, '/collection');
    });
  };

  const handleSubmitInquiry = () => {
    const code = `KB-048-${Math.floor(1000 + Math.random() * 9000)}`;
    setInquiryCode(code);
    clearBag();
  };

  return (
    <dialog
      ref={dialogRef}
      className="kobo-dialog kobo-dialog--drawer"
      aria-labelledby="bag-drawer-title"
      {...{ closedby: 'any' }}
    >
      <div className="drawer-surface">
        <div className="drawer-header">
          <div>
            <span className="eyebrow">Acquisition Tray</span>
            <h2 id="bag-drawer-title">Studio Bag ({totalItems})</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={handleClose}
            aria-label="Close studio bag"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {inquiryCode ? (
            <div className="bag-confirmation" role="status">
              <span className="eyebrow">
                <Check size={14} aria-hidden="true" /> Acquisition Reserved
              </span>
              <h3>Reference {inquiryCode}</h3>
              <p>
                Your selected Firing #048 pieces have been placed on a 48-hour gallery hold. Our
                Kyoto registrar will share archival crating and insured courier details shortly.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleClose}>
                Return to Studio
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="bag-empty">
              <ShoppingBag size={28} strokeWidth={1.4} aria-hidden="true" />
              <h3>Your studio bag is empty</h3>
              <p>
                Each piece in Firing Cycle #048 is thrown by hand and released in limited numbered
                editions from Kyoto.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleBrowse}>
                Explore Firing #048 Objects
              </button>
            </div>
          ) : (
            <div className="bag-items">
              {items.map(({ vessel, quantity }) => (
                <article className="bag-item" key={vessel.id}>
                  <img
                    className="bag-item__img"
                    src={vessel.image}
                    alt={vessel.alt}
                    width="152"
                    height="196"
                  />
                  <div>
                    <div className="bag-item__top">
                      <div>
                        <h3 className="bag-item__title">{vessel.name}</h3>
                        <p className="bag-item__meta">
                          {vessel.glazeName} · {vessel.code}
                        </p>
                      </div>
                      <span className="mono" style={{ fontSize: 'var(--text-sm)' }}>
                        ${vessel.price * quantity}
                      </span>
                    </div>

                    <div className="bag-item__controls">
                      <div className="qty-stepper" role="group" aria-label={`Quantity for ${vessel.name}`}>
                        <button
                          type="button"
                          onClick={() => updateQty(vessel.id, -1)}
                          aria-label={`Decrease quantity of ${vessel.name}`}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(vessel.id, 1)}
                          disabled={quantity >= vessel.editionRemaining}
                          aria-label={`Increase quantity of ${vessel.name}`}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="bag-remove-btn"
                        onClick={() => removeItem(vessel.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !inquiryCode && (
          <div className="drawer-footer">
            <div className="bag-summary-row">
              <span>Estimated Subtotal</span>
              <strong className="mono" style={{ fontSize: '1.1rem' }}>
                ${subtotal.toLocaleString()} USD
              </strong>
            </div>
            <p className="bag-summary-note">
              Includes signed Paulownia wood box (kiribako) &amp; worldwide insured courier.
            </p>
            <button
              type="button"
              className="btn btn-accent"
              style={{ width: '100%' }}
              onClick={handleSubmitInquiry}
            >
              Reserve Studio Acquisition
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

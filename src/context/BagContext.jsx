import { useCallback, useEffect, useMemo, useState } from 'react';
import { VESSELS } from '../data/studioData';
import { BagContext } from './useBag';

const STORAGE_KEY = 'kobo_studio_bag_v1';

function loadInitialBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(({ id, quantity }) => {
        const vessel = VESSELS.find((v) => v.id === id);
        if (!vessel) return null;
        return {
          vessel,
          quantity: Math.max(1, Math.min(Number(quantity) || 1, vessel.editionRemaining)),
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function BagProvider({ children }) {
  const [items, setItems] = useState(loadInitialBag);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      const compact = items.map(({ vessel, quantity }) => ({
        id: vessel.id,
        quantity,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((vessel) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.vessel.id === vessel.id);
      if (existing) {
        if (existing.quantity >= vessel.editionRemaining) {
          setToastMessage(
            `All ${vessel.editionRemaining} available ${vessel.name} pieces are in your bag.`
          );
          return prev;
        }
        setToastMessage(`Added another ${vessel.name} to your Studio Bag.`);
        return prev.map((entry) =>
          entry.vessel.id === vessel.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      setToastMessage(`Added ${vessel.name} to your Studio Bag.`);
      return [...prev, { vessel, quantity: 1 }];
    });
  }, []);

  const updateQty = useCallback((vesselId, delta) => {
    setItems((prev) =>
      prev
        .map((entry) => {
          if (entry.vessel.id !== vesselId) return entry;
          const next = entry.quantity + delta;
          if (next <= 0) return null;
          return {
            ...entry,
            quantity: Math.min(next, entry.vessel.editionRemaining),
          };
        })
        .filter(Boolean)
    );
  }, []);

  const removeItem = useCallback((vesselId) => {
    setItems((prev) => prev.filter((entry) => entry.vessel.id !== vesselId));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.vessel.price * entry.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      toastMessage,
      addItem,
      updateQty,
      removeItem,
      clearBag,
      openDrawer,
      closeDrawer,
    }),
    [
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      toastMessage,
      addItem,
      updateQty,
      removeItem,
      clearBag,
      openDrawer,
      closeDrawer,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

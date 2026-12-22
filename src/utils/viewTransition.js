import { flushSync } from 'react-dom';

/**
 * Navigates in an SPA with the View Transitions API when supported,
 * falling back cleanly to an immediate update and routing focus
 * to the primary page heading after navigation for accessibility.
 */
export function navigateWithTransition(navigate, to, options) {
  const focusPageHeading = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => {
      const heading = document.getElementById('page-heading');
      if (heading) {
        heading.focus({ preventScroll: true });
      }
    });
  };

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!document.startViewTransition || prefersReducedMotion) {
    navigate(to, options);
    focusPageHeading();
    return;
  }

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      navigate(to, options);
    });
  });

  transition.finished.finally(() => {
    focusPageHeading();
  });
}

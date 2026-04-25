import { useEffect, useCallback } from 'react';

export const useVoterA11y = () => {
  useEffect(() => {
    // Add a live region to the document if it doesn't exist
    if (!document.getElementById('a11y-announcer')) {
      const announcer = document.createElement('div');
      announcer.id = 'a11y-announcer';
      announcer.setAttribute('aria-live', 'polite');
      announcer.setAttribute('aria-atomic', 'true');
      announcer.className = 'sr-only'; // Tailwind class for screen readers only
      document.body.appendChild(announcer);
    }
  }, []);

  const announce = useCallback((message: string) => {
    const announcer = document.getElementById('a11y-announcer');
    if (announcer) {
      // Small timeout ensures screen readers catch the text change
      setTimeout(() => {
        announcer.textContent = message;
      }, 100);
    }
  }, []);

  const setFocus = useCallback((elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.focus();
    }
  }, []);

  return { announce, setFocus };
};

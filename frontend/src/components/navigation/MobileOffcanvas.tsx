import { useEffect, useRef, type ReactNode, type RefObject } from 'react';

interface MobileOffcanvasProps {
  id: string;
  title: string;
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  children: ReactNode;
}

export function MobileOffcanvas({
  id,
  title,
  open,
  onClose,
  triggerRef,
  children,
}: MobileOffcanvasProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusable = [
        ...panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ),
      ];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (trigger?.isConnected) {
        trigger.focus();
      }
    };
  }, [onClose, open, triggerRef]);

  return (
    <>
      <button
        className="sl-offcanvas-backdrop"
        type="button"
        hidden={!open}
        aria-label="Close navigation menu"
        onClick={onClose}
      />
      <div
        className="sl-mobile-offcanvas"
        id={id}
        ref={panelRef}
        hidden={!open}
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-hidden={!open}
        aria-labelledby={`${id}-title`}
      >
        <div className="sl-mobile-offcanvas-header">
          <h2 className="h5 mb-0" id={`${id}-title`}>
            {title}
          </h2>
          <button
            className="btn btn-outline-secondary icon-button"
            type="button"
            ref={closeButtonRef}
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}

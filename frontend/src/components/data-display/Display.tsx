import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export function Card({
  title,
  children,
  footer,
  className = '',
}: {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card sl-card ${className}`}>
      {title && (
        <div className="card-header">
          <h2 className="h6 mb-0">{title}</h2>
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </section>
  );
}

export function StatusBadge({
  status,
  tone,
}: {
  status: string;
  tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}) {
  return (
    <span className={`sl-status-badge sl-status-${tone}`}>
      <span className="sl-status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

export function Avatar({
  name,
  src,
  size = 'md',
}: {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  return src ? (
    <img className={`sl-avatar sl-avatar-${size}`} src={src} alt={name} />
  ) : (
    <span
      className={`sl-avatar sl-avatar-${size}`}
      aria-label={name}
      role="img"
    >
      {initials || '?'}
    </span>
  );
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="sl-section-heading d-flex flex-wrap justify-content-between align-items-start gap-3">
      <div>
        <h2 className="h4 mb-1">{title}</h2>
        {description && <p className="text-secondary mb-0">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Divider({ label }: { label?: string }) {
  return label ? (
    <div className="sl-divider-with-label" role="separator" aria-label={label}>
      <span>{label}</span>
    </div>
  ) : (
    <hr className="sl-divider" />
  );
}

export function Tabs({
  tabs,
  label = 'Content tabs',
}: {
  tabs: readonly { id: string; label: string; content: ReactNode }[];
  label?: string;
}) {
  const generatedId = useId();
  const [active, setActive] = useState(tabs[0]?.id ?? '');
  const activeTab = tabs.find((tab) => tab.id === active);
  return (
    <div className="sl-tabs">
      <div className="nav nav-tabs" role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            className={`nav-link${active === tab.id ? ' active' : ''}`}
            id={`${generatedId}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`${generatedId}-panel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)}
            onKeyDown={(event) => {
              if (
                !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
              )
                return;
              event.preventDefault();
              const next =
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? tabs.length - 1
                    : (index +
                        (event.key === 'ArrowRight' ? 1 : -1) +
                        tabs.length) %
                      tabs.length;
              const target = tabs[next];
              if (target) {
                setActive(target.id);
                document
                  .getElementById(`${generatedId}-tab-${target.id}`)
                  ?.focus();
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab && (
        <div
          className="sl-tab-panel p-3"
          id={`${generatedId}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${generatedId}-tab-${activeTab.id}`}
          tabIndex={0}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}

export function Accordion({
  items,
  allowMultiple = false,
}: {
  items: readonly { id: string; title: string; content: ReactNode }[];
  allowMultiple?: boolean;
}) {
  const generatedId = useId();
  const [openItems, setOpenItems] = useState<ReadonlySet<string>>(new Set());
  return (
    <div className="accordion sl-accordion">
      {items.map((item) => {
        const open = openItems.has(item.id);
        const buttonId = `${generatedId}-button-${item.id}`;
        const panelId = `${generatedId}-panel-${item.id}`;
        return (
          <section className="accordion-item" key={item.id}>
            <h3 className="accordion-header">
              <button
                className={`accordion-button${open ? '' : ' collapsed'}`}
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => {
                  setOpenItems((previous) => {
                    if (previous.has(item.id)) {
                      const next = new Set(previous);
                      next.delete(item.id);
                      return next;
                    }
                    return new Set(
                      allowMultiple ? [...previous, item.id] : [item.id],
                    );
                  });
                }}
              >
                {item.title}
              </button>
            </h3>
            <div
              className={`accordion-collapse collapse${open ? ' show' : ''}`}
              id={panelId}
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <div className="accordion-body">{item.content}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function DropdownMenu({
  label,
  items,
}: {
  label: string;
  items: readonly {
    id: string;
    label: string;
    onSelect: () => void;
    disabled?: boolean;
    destructive?: boolean;
  }[];
}) {
  const generatedId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      menuRef.current
        ?.querySelector<HTMLButtonElement>('button:not([disabled])')
        ?.focus();
    }
  }, [open]);

  function focusItem(offset: number) {
    const buttons = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>(
        'button:not([disabled])',
      ) ?? [],
    );
    if (buttons.length === 0) return;
    const currentIndex = buttons.indexOf(
      document.activeElement as HTMLButtonElement,
    );
    const nextIndex = (currentIndex + offset + buttons.length) % buttons.length;
    buttons[nextIndex]?.focus();
  }

  return (
    <div
      className="sl-dropdown position-relative d-inline-block"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          if (!open) setOpen(true);
          else focusItem(1);
        } else if (event.key === 'ArrowUp' && open) {
          event.preventDefault();
          focusItem(-1);
        } else if (event.key === 'Home' && open) {
          event.preventDefault();
          menuRef.current
            ?.querySelector<HTMLButtonElement>('button:not([disabled])')
            ?.focus();
        } else if (event.key === 'End' && open) {
          event.preventDefault();
          const buttons = menuRef.current?.querySelectorAll<HTMLButtonElement>(
            'button:not([disabled])',
          );
          buttons?.item(buttons.length - 1).focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="btn btn-outline-secondary"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${generatedId}-menu`}
        onClick={() => setOpen((previous) => !previous)}
      >
        {label} <i className="bi bi-chevron-down ms-1" aria-hidden="true" />
      </button>
      {open && (
        <ul
          ref={menuRef}
          id={`${generatedId}-menu`}
          className="dropdown-menu show sl-dropdown-menu"
          role="menu"
          aria-label={label}
        >
          {items.map((item) => (
            <li key={item.id} role="none">
              <button
                type="button"
                role="menuitem"
                className={`dropdown-item${item.destructive ? ' text-danger' : ''}`}
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Tooltip({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <span className="sl-tooltip" tabIndex={0} aria-describedby={id}>
      {children}
      <span className="sl-tooltip-content" id={id} role="tooltip">
        {label}
      </span>
    </span>
  );
}

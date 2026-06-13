import React from 'react';

/**
 * G2Code Accordion — FAQ-style disclosure list.
 * items: [{ q, a }]. Single-open behaviour. Plus icon rotates to a cross when open.
 */
export function Accordion({ items = [], defaultOpen = -1, style = {} }) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div style={{ borderTop: '1px solid var(--divider)', ...style }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ borderBottom: '1px solid var(--divider)' }}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: '18px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                padding: 'clamp(20px,4vw,26px) 4px',
                fontFamily: 'var(--font-display)', fontWeight: 600,
                color: isOpen ? '#fff' : 'var(--text-strong)',
                fontSize: 'clamp(16px,4vw,20px)', lineHeight: 1.3,
                transition: 'color var(--dur-base)',
              }}
            >
              {item.q}
              <span
                style={{
                  flexShrink: 0, width: '30px', height: '30px', borderRadius: '50%',
                  display: 'grid', placeItems: 'center',
                  border: isOpen ? '1px solid transparent' : '1px solid var(--border-strong)',
                  background: isOpen ? 'var(--grad-brand)' : 'transparent',
                  color: isOpen ? '#fff' : 'var(--text-muted)',
                  transition: 'all var(--dur-base) var(--ease-out)',
                }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
                  style={{ transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-out)' }}>
                  <path d="M12 5v14" /><path d="M5 12h14" />
                </svg>
              </span>
            </button>
            <div style={{ overflow: 'hidden', maxHeight: isOpen ? '320px' : '0', transition: 'max-height var(--dur-slow) var(--ease-inout)' }}>
              <div style={{ padding: '0 4px clamp(22px,4vw,28px)', color: 'var(--text-muted)', fontSize: 'clamp(14px,3.7vw,16px)', lineHeight: 1.65, maxWidth: '64ch' }}>
                {item.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

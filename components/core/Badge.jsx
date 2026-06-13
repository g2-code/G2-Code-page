import React from 'react';

/**
 * G2Code Badge / Eyebrow — small mono-caps label.
 * tone: accent (violet), neutral, success. Optional leading tick line (eyebrow style).
 */
export function Badge({ children, tone = 'accent', eyebrow = false, style = {}, ...rest }) {
  const tones = {
    accent:  { color: 'var(--violet-200)', bg: 'var(--accent-soft)', border: 'var(--border-accent)' },
    neutral: { color: 'var(--text-muted)', bg: 'rgba(255,255,255,0.03)', border: 'var(--border)' },
    success: { color: 'var(--success)', bg: 'var(--success-dim)', border: 'rgba(47,213,138,0.3)' },
  };
  const t = tones[tone];

  if (eyebrow) {
    return (
      <span
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '9px',
          fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.18em',
          textTransform: 'uppercase', color: 'var(--text-muted)', ...style,
        }}
        {...rest}
      >
        <span style={{ width: '22px', height: '1px', background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }} />
        {children}
      </span>
    );
  }

  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em',
        textTransform: 'uppercase', color: t.color, background: t.bg,
        border: `1px solid ${t.border}`, borderRadius: 'var(--radius-pill)',
        padding: '5px 11px', lineHeight: 1, ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

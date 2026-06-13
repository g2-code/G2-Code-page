import React from 'react';

/**
 * G2Code Card — dark surface panel with subtle border and optional violet hover glow.
 * variant: default, raised, glow (always-on glow). hover enables lift + accent border.
 */
export function Card({ children, variant = 'default', hover = false, padding = 'lg', style = {}, ...rest }) {
  const pads = { sm: '18px', md: '24px', lg: 'clamp(24px, 4vw, 34px)' };
  const variants = {
    default: { background: 'linear-gradient(180deg, var(--surface-card), rgba(18,16,28,0.4))', boxShadow: 'var(--shadow-md)' },
    raised:  { background: 'var(--surface-raised)', boxShadow: 'var(--shadow-lg)' },
    glow:    { background: 'var(--surface-card)', boxShadow: 'var(--glow-violet)' },
  };

  return (
    <div
      style={{
        position: 'relative',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-xl)',
        padding: pads[padding],
        transition: 'transform var(--dur-base) var(--ease-out), border-color var(--dur-base)',
        ...variants[variant],
        ...style,
      }}
      onMouseEnter={(e) => { if (hover) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'var(--border-accent)'; } }}
      onMouseLeave={(e) => { if (hover) { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; } }}
      {...rest}
    >
      {children}
    </div>
  );
}

import React from 'react';

/**
 * G2Code Button — pill-shaped, brand-gradient primary with violet glow.
 * Variants: primary (gradient), secondary (outline), ghost (text).
 * Sizes: sm, md, lg.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconRight = null,
  iconLeft = null,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '9px 16px', fontSize: '13.5px', gap: '7px' },
    md: { padding: '14px 24px', fontSize: '15px', gap: '9px' },
    lg: { padding: '17px 30px', fontSize: '16px', gap: '10px' },
  };

  const variants = {
    primary: {
      color: '#fff',
      background: 'var(--grad-brand)',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-violet)',
    },
    secondary: {
      color: 'var(--text-strong)',
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid var(--border-strong)',
      boxShadow: 'none',
    },
    ghost: {
      color: 'var(--text-body)',
      background: 'transparent',
      border: '1px solid transparent',
      boxShadow: 'none',
    },
  };

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    lineHeight: 1,
    borderRadius: 'var(--radius-pill)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur-base) var(--ease-spring), filter var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
    whiteSpace: 'nowrap',
    ...sizes[size],
    ...variants[variant],
    ...style,
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={base}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (variant === 'primary') { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.filter = 'brightness(1.08)'; }
        else { e.currentTarget.style.borderColor = 'var(--border-accent)'; e.currentTarget.style.background = 'var(--surface-hover)'; }
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.filter = 'none';
        e.currentTarget.style.borderColor = variants[variant].border.includes('transparent') ? 'transparent' : 'var(--border-strong)';
        e.currentTarget.style.background = variants[variant].background;
      }}
      {...rest}
    >
      {iconLeft && <span style={{ display: 'inline-flex', marginRight: sizes[size].gap }}>{iconLeft}</span>}
      {children}
      {iconRight && <span style={{ display: 'inline-flex', marginLeft: sizes[size].gap }}>{iconRight}</span>}
    </button>
  );
}

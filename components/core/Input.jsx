import React from 'react';

/**
 * G2Code Input — dark field with violet focus ring. Supports label + optional icon.
 */
export function Input({ label, icon = null, type = 'text', style = {}, id, ...rest }) {
  const inputId = id || (label ? `in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const [focused, setFocused] = React.useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>
          {label}
        </label>
      )}
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'var(--surface-inset)',
          border: `1px solid ${focused ? 'var(--border-accent)' : 'var(--border)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '0 14px',
          boxShadow: focused ? 'var(--focus-ring)' : 'none',
          transition: 'border-color var(--dur-base), box-shadow var(--dur-base)',
        }}
      >
        {icon && <span style={{ display: 'inline-flex', color: 'var(--text-faint)', flexShrink: 0 }}>{icon}</span>}
        <input
          id={inputId}
          type={type}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: '15px',
            padding: '13px 0',
          }}
          {...rest}
        />
      </div>
    </div>
  );
}

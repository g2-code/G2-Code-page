import * as React from 'react';

/**
 * G2Code Badge / Eyebrow — mono-caps label used for section eyebrows and status tags.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color tone. @default "accent" */
  tone?: 'accent' | 'neutral' | 'success';
  /** Render as a section eyebrow (leading accent line, no pill). @default false */
  eyebrow?: boolean;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;

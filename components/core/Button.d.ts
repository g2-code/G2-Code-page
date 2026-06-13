import * as React from 'react';

/**
 * G2Code primary action button — pill-shaped with the brand gradient and violet glow.
 *
 * @startingPoint section="Core" subtitle="Pill button — primary / secondary / ghost" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Size. @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Icon node rendered after the label. */
  iconRight?: React.ReactNode;
  /** Icon node rendered before the label. */
  iconLeft?: React.ReactNode;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;

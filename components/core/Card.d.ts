import * as React from 'react';

/**
 * G2Code Card — dark surface panel with subtle border, used for solutions, cases and content blocks.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface style. @default "default" */
  variant?: 'default' | 'raised' | 'glow';
  /** Enable lift + accent-border on hover. @default false */
  hover?: boolean;
  /** Inner padding. @default "lg" */
  padding?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;

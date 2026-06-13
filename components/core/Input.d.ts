import * as React from 'react';

/**
 * G2Code Input — dark text field with violet focus ring, optional label and leading icon.
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Field label rendered above the input. */
  label?: string;
  /** Leading icon node. */
  icon?: React.ReactNode;
}

export function Input(props: InputProps): JSX.Element;

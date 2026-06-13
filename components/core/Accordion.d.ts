import * as React from 'react';

export interface AccordionItem {
  /** Question / trigger label. */
  q: React.ReactNode;
  /** Answer / disclosure content. */
  a: React.ReactNode;
}

/**
 * G2Code Accordion — single-open FAQ disclosure list with rotating plus→cross icon.
 */
export interface AccordionProps {
  items: AccordionItem[];
  /** Index open by default (-1 = all closed). @default -1 */
  defaultOpen?: number;
}

export function Accordion(props: AccordionProps): JSX.Element;

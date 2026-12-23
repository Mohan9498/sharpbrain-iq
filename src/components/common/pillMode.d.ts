import type { HTMLAttributes } from 'react';

export interface PillModeElement extends HTMLElement {
  dark: boolean;
  play(): void;
  reset(): void;
}

declare module './pillMode.js' {
  export class PillMode extends HTMLElement implements PillModeElement {
    dark: boolean;
    play(): void;
    reset(): void;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'pill-mode': HTMLAttributes<PillModeElement> & {
        compact?: boolean | '';
        dark?: boolean | '';
        ref?: React.Ref<PillModeElement>;
      };
    }
  }
}

/// <reference types="vite/client" />

declare module "gsap-trial/SplitText" {
  export class SplitText {
    chars: unknown[];
    words: unknown[];
    lines: unknown[];
    constructor(target: unknown, vars?: Record<string, unknown>);
    revert(): void;
  }
}


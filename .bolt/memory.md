# Project memory

## Product intent & audience

- Vite + React website with scroll-based reveal animations; audience expects smooth, polished page-load UX.

## Brand personality & voice

- (No explicit brand direction inferred yet.)

## Visual design & UX direction

- Scroll reveal animations via `IntersectionObserver` (`useRevealOnScroll` hook).
- Reveal elements use CSS transitions with `is-revealed` class toggling visibility.
- Observer configured with `rootMargin: '0px 0px -8% 0px'`.
- `scrollRestoration` management is in place to prevent unwanted scroll-position jumps.

## Decisions, constraints & rationale

- **Reveal elements must be visible by default**, not hidden at `opacity: 0`. Hiding is only enabled after JS confirms the observer is ready.
- A `reveal-ready` class is added (via `rAF`, before paint) only after the observer is wired up. Before that class exists, content renders normally — no invisible text on initial load.
- Rationale: default-hidden reveal content caused invisible text on page start, unreliable observer firing on initial load, and a snap-to-top jump when reveals changed layout height. Default-visible + JS-gated hiding eliminates FOUC-style invisible content while preserving scroll animations as an enhancement.
- Build and tests pass after the fix (a build/test pipeline exists).

## Open questions & assumptions

- Assumes SSR or first-paint content visibility is a priority; exact rendering setup (SSR vs CSR) not confirmed.
- No explicit `.bolt/prompt` authoritative instructions exist yet.
- Brand/visual design specifics (colors, typography, spacing) not yet inferred.
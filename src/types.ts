// Shared type-only declarations (erased at build time; no runtime module).

// Step direction for galleries and lightboxes: -1 = previous/left, 1 = next/right.
export type Direction = -1 | 1;

// The element focused before a dialog opened, re-focused when it closes.
// document.activeElement is typed as a plain Element, which does not declare
// focus(); HTML, SVG and MathML elements do (via HTMLOrSVGElement). `focus` is
// therefore optional, matching the existing `el && el.focus` runtime check.
export type FocusReturnTarget = Element & Partial<HTMLOrSVGElement>;

import { ViewTransition } from "react";

// Animates a page when you move to another route.
// The old page fades out, the new one rises in (CSS in globals.css: .page-exit / .page-enter).
//
// It is used in template.js files: a template mounts again on every navigation,
// so "enter" and "exit" fire. (A layout stays mounted, so it would never animate.)
// default="none" = no animation when something inside just updates or finishes loading.
export default function PageTransition({ children }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {/* A plain wrapper so the whole page is captured as one piece */}
      <div>{children}</div>
    </ViewTransition>
  );
}

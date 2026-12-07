import { cn } from "@/lib/utils";

// The site's content width: centered, at most 1280px wide, same side padding everywhere.
// Backgrounds can stay full width; put the content inside <Container>.
//   <Container>...</Container>
//   <Container as="section" className="py-24">...</Container>
// (Don't pass other px-/max-w- classes, they would fight with these.)
export const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12";

export default function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cn(CONTAINER, className)} {...props}>
      {children}
    </Tag>
  );
}

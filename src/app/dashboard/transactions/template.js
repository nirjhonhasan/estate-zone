import PageTransition from "@/components/motion/PageTransition";

// Plays the page animation every time you move to a page in this folder
export default function Template({ children }) {
  return <PageTransition>{children}</PageTransition>;
}

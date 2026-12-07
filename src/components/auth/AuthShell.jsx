import Logo from "@/components/navbar/Logo";
import AuthVisual from "./AuthVisual";
import GlowOrbs from "./GlowOrbs";

// The full page: photo on the left, form on the right
export default function AuthShell({ visual, children }) {
  return (
    <main className="grid min-h-svh bg-neutral-950 lg:grid-cols-[1.1fr_1fr]">
      <AuthVisual {...visual} />

      <section className="relative flex flex-col overflow-hidden px-6 py-8 sm:px-12">
        <GlowOrbs />
        <div className="relative z-10 animate-in fade-in slide-in-from-top-4 duration-700">
          <Logo />
        </div>
        <div className="relative z-10 flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </section>
    </main>
  );
}

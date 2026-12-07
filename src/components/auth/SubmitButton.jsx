import { Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Gold button with a moving shine. Shows a spinner while loading.
export default function SubmitButton({ loading, children }) {
  return (
    <Button
      type="submit"
      disabled={loading}
      className="group relative h-12 w-full overflow-hidden rounded-xl bg-amber-400 text-base font-semibold text-black hover:bg-amber-300"
    >
      <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-shine" />
      {loading ? (
        <Loader2 className="size-5 animate-spin" />
      ) : (
        <span className="relative flex items-center gap-2">
          {children}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </Button>
  );
}

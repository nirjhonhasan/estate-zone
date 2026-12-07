import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

// Shown after the message is sent
export default function SuccessMessage({ name, onReset }) {
  return (
    <div className="flex flex-col items-center py-12 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="relative mb-6">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
        <div className="relative flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 text-black">
          <Check className="size-10" strokeWidth={3} />
        </div>
      </div>
      <h3 className="text-2xl font-light text-white">Thank you, {name}!</h3>
      <p className="mt-2 max-w-sm text-sm text-white/60">
        Your message is on its way. We will get back to you as soon as we can.
      </p>
      <Button variant="outline" onClick={onReset} className="mt-8 border-white/15 bg-transparent">
        Send another message
      </Button>
    </div>
  );
}

import { Headset, Mail, Phone } from "lucide-react";
import { contact } from "@/components/footer/footerData";

// "Questions? Talk to us" box under the booking card
export default function AgentCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Headset className="size-6" />
        </span>
        <div>
          <p className="font-medium text-white">Estate Zone team</p>
          <p className="text-xs text-white/50">Usually replies within an hour</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <a
          href={contact.phoneHref}
          className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/15 text-sm text-white transition-colors hover:border-primary hover:text-primary"
        >
          <Phone className="size-4" /> Call
        </a>
        <a
          href={contact.emailHref}
          className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/15 text-sm text-white transition-colors hover:border-primary hover:text-primary"
        >
          <Mail className="size-4" /> Email
        </a>
      </div>
    </div>
  );
}

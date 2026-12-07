import Link from "next/link";
import { Building2 } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-white">
      <Building2 className="size-6 text-amber-400" />
      <span className="text-lg font-semibold tracking-[0.25em]">
        ESTATE<span className="text-amber-400">ZONE</span>
      </span>
    </Link>
  );
}

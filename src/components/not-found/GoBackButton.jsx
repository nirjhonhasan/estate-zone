"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

// Goes back to the page the visitor came from
export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="group flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/40"
    >
      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
      Go back
    </button>
  );
}

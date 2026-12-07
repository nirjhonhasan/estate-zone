import Image from "next/image";
import { cn } from "@/lib/utils";

// Wide photo at the top of the profile
export default function ProfileCover({ className }) {
  return (
    <div
      className={cn(
        "relative h-52 w-full overflow-hidden rounded-2xl border border-border md:h-60",
        className,
      )}
    >
      <Image
        src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
        alt=""
        fill
        sizes="(min-width: 768px) 80vw, 100vw"
        priority
        className="object-cover opacity-60 animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
    </div>
  );
}

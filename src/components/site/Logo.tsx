import { brandLogos } from "@/lib/brand-assets";
import { cn } from "@/lib/utils";

export function Logo({ className, variant = "positive" }: { className?: string; variant?: "positive" | "reverse" }) {
  return <img src={brandLogos[variant]} alt="Vermaak" width={1500} height={497} loading="eager" decoding="async" className={cn("h-10 min-w-[120px] max-w-full w-auto shrink-0 object-contain", className)} />;
}

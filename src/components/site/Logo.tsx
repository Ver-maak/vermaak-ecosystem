import logo from "@/assets/vermaak-logo-positive.png.asset.json";
import reverseLogo from "@/assets/vermaak-logo-reverse.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className, variant = "positive" }: { className?: string; variant?: "positive" | "reverse" }) {
  const asset = variant === "reverse" ? reverseLogo : logo;
  return <img src={asset.url} alt="Vermaak" width={1500} height={497} className={cn("h-10 min-w-[120px] w-auto object-contain", className)} />;
}

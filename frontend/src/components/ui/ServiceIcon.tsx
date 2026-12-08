import {
  Activity,
  Banknote,
  Building2,
  Calculator,
  Compass,
  Droplets,
  FileCheck2,
  HardHat,
  Landmark,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export function ServiceIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    Compass,
    Building2,
    Layers,
    Sparkles,
    ShieldCheck,
    HardHat,
    Wrench,
    Droplets,
    Activity,
    MapPin,
    Calculator,
    FileCheck2,
    Landmark,
    Banknote,
  };
  const Icon = icons[name] || Building2;
  return <Icon className={className} aria-hidden="true" />;
}

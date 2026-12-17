import {
  BookOpen,
  Brain,
  Coins,
  Compass,
  Crown,
  Dumbbell,
  Flag,
  Flame,
  HeartPulse,
  MessageCircle,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Brain,
  Sparkles,
  MessageCircle,
  HeartPulse,
  Dumbbell,
  Compass,
  Palette,
  Users,
  Coins,
  Flag,
  Flame,
  Zap,
  Crown,
  Trophy,
  Star,
  Swords,
  RotateCcw,
  BookOpen,
};

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const IconComponent = ICON_MAP[name] ?? Sparkles;
  return <IconComponent className={className} />;
}

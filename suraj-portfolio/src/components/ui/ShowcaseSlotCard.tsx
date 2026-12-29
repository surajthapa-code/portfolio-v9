import { BarChart2, Film, Plus } from "lucide-react";
import type { ShowcaseSlot } from "@/types/portfolio";

interface ShowcaseSlotCardProps {
  slot: ShowcaseSlot;
}

export default function ShowcaseSlotCard({ slot }: ShowcaseSlotCardProps) {
  const Icon =
    slot.kind === "video"
      ? Film
      : slot.kind === "analytics"
        ? BarChart2
        : Plus;

  return (
    <div className="border border-dashed border-neutral-300 rounded-xl p-8 flex flex-col items-center justify-center text-center min-h-[190px] bg-neutral-50/50 hover:border-black transition-colors">
      <div className="w-10 h-10 rounded-lg border border-neutral-300 bg-white flex items-center justify-center mb-3">
        <Icon className="w-4 h-4 text-black" />
      </div>
      <div className="text-sm font-semibold text-black">{slot.title}</div>
      <p className="text-xs text-neutral-500 mt-1.5 max-w-xs leading-relaxed">
        {slot.subtitle}
      </p>
    </div>
  );
}

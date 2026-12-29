export interface BotFaceProps {
  className?: string;
  label?: string;
}

export function BotFace({ className = "", label }: BotFaceProps) {
  return (
    <div
      className={`group relative inline-flex h-7 w-7 shrink-0 select-none items-end justify-center ${className}`.trim()}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* Left ear */}
      <div
        className="absolute left-[4px] top-[2px] z-0 h-[8px] w-[7px] -rotate-[18deg] rounded-t-full border-[1.5px] border-black bg-white transition-transform duration-200 ease-out group-hover:-translate-y-[0.5px] group-hover:-rotate-[24deg]"
        aria-hidden="true"
      />

      {/* Right ear */}
      <div
        className="absolute right-[4px] top-[2px] z-0 h-[8px] w-[7px] rotate-[18deg] rounded-t-full border-[1.5px] border-black bg-white transition-transform duration-200 ease-out group-hover:-translate-y-[0.5px] group-hover:rotate-[24deg]"
        aria-hidden="true"
      />

      {/* Rounded head shell */}
      <div
        className="relative z-10 flex h-[21px] w-[26px] items-center justify-center rounded-[9.5px] border-[1.5px] border-black bg-white transition-transform duration-200 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        {/* Eye track handles hover expression separately from blink keyframes */}
        <div className="flex items-center gap-[5px] transition-transform duration-200 ease-out group-hover:-translate-y-[1px] group-hover:translate-x-[0.5px] group-hover:scale-[1.08]">
          <div className="bot-face-eye h-[7px] w-[3.5px] rounded-full bg-black" />
          <div className="bot-face-eye h-[7px] w-[3.5px] rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}

export default BotFace;

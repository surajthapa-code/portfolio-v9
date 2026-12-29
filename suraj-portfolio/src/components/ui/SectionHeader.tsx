interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
        {eyebrow}
      </span>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-black mt-2">
        {title}
      </h2>
      {description ? (
        <p className="text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}

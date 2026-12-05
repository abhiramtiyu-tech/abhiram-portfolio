export default function SectionHeading({
  eyebrow,
  title,
  eyebrowClassName = "text-ember",
}: {
  eyebrow: string;
  title: string;
  eyebrowClassName?: string;
}) {
  return (
    <div>
      <div className={`mb-3.5 font-mono text-[13px] ${eyebrowClassName}`}>
        {eyebrow}
      </div>
      <h2 className="m-0 font-display text-[clamp(40px,5vw,72px)] leading-none font-bold tracking-[-0.045em]">
        {title}
      </h2>
    </div>
  );
}

interface SectionLabelProps {
  number?: string;
  text: string;
  className?: string;
}

function SectionLabel({ number, text, className = '' }: SectionLabelProps) {
  return (
    <div
      className={[
        'mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent',
        className,
      ].join(' ')}
    >
      <span className="h-0.5 w-6 bg-accent" />
      <span>
        {number ? `${number} // ${text}` : text}
      </span>
    </div>
  );
}

export default SectionLabel;

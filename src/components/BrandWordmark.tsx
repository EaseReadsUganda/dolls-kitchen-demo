interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className = '' }: BrandWordmarkProps) {
  return (
    <span
      className={`inline-block font-black uppercase tracking-[-0.02em] select-none ${className}`}
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontWeight: 900,
      }}
    >
      DOLL&apos;S KITCHEN
    </span>
  );
}

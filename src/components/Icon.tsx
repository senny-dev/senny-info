interface IconProps {
  name: string;
  className?: string;
}

/** Google Material Symbols のアイコン（装飾扱い） */
export function Icon({ name, className = '' }: IconProps) {
  return (
    <span className={`material-symbols-outlined leading-none ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}

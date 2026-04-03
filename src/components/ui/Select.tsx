interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}

export default function Select({ value, onChange, options, placeholder }: SelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full px-3.5 py-2.5 pr-9 rounded-sm border border-border-default text-base bg-bg-primary appearance-none cursor-pointer focus:outline-none focus:border-primary-400 focus:shadow-[0_0_0_3px_var(--color-primary-100)] transition-colors bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 12 12'%3E%3Cpath d='M6 8L1 3h10z' fill='%238FA280'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_12px_center] ${value ? "text-text-primary" : "text-text-tertiary"}`}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

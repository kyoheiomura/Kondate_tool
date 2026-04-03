interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  textarea?: boolean;
}

export default function Input({ value, onChange, placeholder, textarea }: InputProps) {
  const className =
    "w-full px-3.5 py-2.5 rounded-sm border border-border-default text-base text-text-primary bg-bg-primary focus:outline-none focus:border-primary-400 focus:shadow-[0_0_0_3px_var(--color-primary-100)] transition-colors placeholder:text-text-tertiary";

  if (textarea) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${className} resize-y min-h-[80px]`}
      />
    );
  }

  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={className}
    />
  );
}

const variantMap = {
  primary: "bg-primary-400 text-text-on-primary hover:bg-primary-600",
  secondary: "bg-bg-primary text-text-primary border border-border-default hover:border-border-emphasis",
  success: "bg-success text-text-on-primary hover:opacity-90",
  ghost: "bg-transparent text-text-secondary hover:bg-sage-50 px-4 py-2",
} as const;

type Variant = keyof typeof variantMap;

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: Variant;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-md text-base font-medium border-none cursor-pointer transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${variantMap[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

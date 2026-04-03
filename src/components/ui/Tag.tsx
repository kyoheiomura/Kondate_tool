const colorMap = {
  primary: "bg-primary-100 text-primary-800",
  caution: "bg-caution-50 text-caution-600",
  warm: "bg-warm-100 text-warm-800",
  sage: "bg-sage-100 text-sage-800",
  info: "bg-primary-50 text-primary-600",
} as const;

type TagColor = keyof typeof colorMap;

export default function Tag({
  children,
  color = "primary",
}: {
  children: React.ReactNode;
  color?: TagColor;
}) {
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${colorMap[color]}`}
    >
      {children}
    </span>
  );
}

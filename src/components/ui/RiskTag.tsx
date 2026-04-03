type TagType = "nutrition" | "disease";

const styles = {
  nutrition: {
    active: "border-primary-400 bg-primary-100 text-primary-800",
    inactive: "border-border-default bg-bg-primary text-text-secondary hover:bg-primary-50",
  },
  disease: {
    active: "border-caution-400 bg-caution-50 text-caution-800",
    inactive: "border-border-default bg-bg-primary text-text-secondary hover:bg-caution-50",
  },
} as const;

export default function RiskTag({
  label,
  active,
  onClick,
  type = "disease",
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  type?: TagType;
}) {
  const s = styles[type];
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition-all duration-150 ${
        active ? s.active : s.inactive
      }`}
    >
      {active ? "✓ " : "+ "}
      {label}
    </button>
  );
}

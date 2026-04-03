export default function SectionLabel({
  icon,
  children,
}: {
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-lg font-medium text-text-primary mb-3 mt-12 first:mt-0">
      <span className="text-xl">{icon}</span>
      {children}
    </div>
  );
}

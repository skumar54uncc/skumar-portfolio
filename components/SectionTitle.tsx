export function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="section-title">{children}</h2>
      <span className="section-title-accent" aria-hidden />
    </div>
  );
}

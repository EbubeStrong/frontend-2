export function ProfileRow({
  children,
  className = "lg:grid-cols-3",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2  ${className}`}
    >
      {children}
    </div>
  );
}

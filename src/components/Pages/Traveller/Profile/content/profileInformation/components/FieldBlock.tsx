import { Label } from "@/components/ui/Label";

export function FieldBlock({
  label,
  children,
  className,
  style,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`flex flex-1 flex-col gap-2 ${className ?? ""}`} style={style}>
      <Label className="text-xs font-extrabold text-primary-blue-500 font-manrope">
        {label}
      </Label>
      {children}
    </div>
  );
}

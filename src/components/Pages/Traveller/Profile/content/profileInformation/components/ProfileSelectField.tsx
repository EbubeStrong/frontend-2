import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

export const profileControlClass =
  "h-9 w-full rounded border-grey-4 bg-white px-2 text-xs font-medium text-black-2 shadow-none placeholder:text-grey-3 focus-visible:border-primary-blue-500 focus-visible:ring-primary-blue-500/15";

export function ProfileSelectField({
  options,
  value,
  onChange,
  placeholder,
  className,
  style,
}: {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={cn(profileControlClass, className)} style={style}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent align="start">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

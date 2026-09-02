export function ViewValue({ value }: { value: string }) {
  return (
    <p className="text-base font-medium text-black-2 font-manrope">
      {value || "-"}
    </p>
  );
}

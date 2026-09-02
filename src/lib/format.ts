import { format } from "date-fns";

export const TimeHelper = {
  timestampToDate: (date: string | number) => {
    return format(new Date(date), "EEEE, MMM dd");
  },
  duration: (durationValue: number) => {
    return {
      minutes: durationValue * 60,
      hours: durationValue * 60 * 60,
      days: durationValue * 60 * 60 * 24,
    };
  },
};

export const formatNaira = (amount: number) => {
  return `₦${amount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`;
};

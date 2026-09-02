import React from "react";
import type { ShowingAvailableDatesProps } from "@/types/home";

const ShowingAvailableDates: React.FC<ShowingAvailableDatesProps> = ({
  eventType,
  startDate,
  endDate,
}) => {
  return (
    <p className="text-lg text-primary-blue-500 font-manrope"
    >
      *Showing {eventType} available from:{" "}
      <span className="font-extrabold">
        {startDate} - {endDate}
      </span>
    </p>
  );
};

export default ShowingAvailableDates;

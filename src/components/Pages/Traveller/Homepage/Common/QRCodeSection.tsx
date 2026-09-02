import React from "react";

import { QrCode, QrImage } from "@/assets/svgImages";

import type { QRCodeSectionProps } from "@/types/home";

const QRCodeSection: React.FC<QRCodeSectionProps> = ({ heading, bodyText }) => {
  return (
    <section className="my-18">
      <div className="bg-primary-yellow-500 py-10 px-15 ">
        <div className="relative py-5 lg:h-[644px]">

          <div className="relative rounded-l-4 h-[400px] lg:h-[544px]">
            <QrImage fill alt="" className="object-cover" />
          </div>

          <div className="w-[530px] h-full absolute top-0 bottom-0 right-0 px-13 py-4 flex items-center justify-between flex-col gap-2 bg-white rounded-r-3xl text-primary-blue-500 text-center">
            <QrCode alt="Download the app" />
            <h3 className="text-xl md:text-[2.5rem] font-bold font-bricolage-grotesque leading-tight whitespace-pre-line"
            >
              {heading}
            </h3>
            <p className="text-base md:text-lg font-manrope"
            >{bodyText}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QRCodeSection;

"use client";

import Image from "next/image";
import Link from "next/link";
import { SCREENS } from "@/constants/screens";

export default function HeaderLogo() {
  return (
    <div className="flex max-w-[250px] w-full items-center gap-4">
      <Link href={SCREENS.Home}>
        <Image
          src="/images/Logo2.png"
          alt="Roots and Routes Logo"
          width={144}
          height={77}
          // style={{ width: "auto", height: "auto" }}
          className="cursor-pointer transition-transform duration-400 ease-out hover:scale-90 "
        />
      </Link>
    </div>
  );
}

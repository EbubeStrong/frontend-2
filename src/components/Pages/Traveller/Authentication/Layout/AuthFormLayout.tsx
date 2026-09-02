// import LoadingSpinner from "@/app/(authentication)/auth/loading-spinner";
import Image from "next/image";
import DelayedFallback from "./DelayedFallback";
import type { AuthFormLayoutProps } from "@/types/auth";

export default function AuthFormLayout({ heading, children }: AuthFormLayoutProps) {
  return (
    <div className="text-center space-y-4 flex flex-col justify-center items-center h-full px-6">
      {/* Logo */}
      <div>
        <Image
          src="/images/Logo2.png"
          alt="Logo"
          width={173}
          height={70}
          className="inline-block! max-sm:w-[120px]"
        />
      </div>

      {/* Heading */}
      <h2 className="text-center flex items-center justify-center text-[#E09F3E] font-bold text-[25px] max-sm:text-xl max-md:text-2xl max-lg:text-2xl">
        {heading}
      </h2>

      {/* Form container */}
      <div className="w-full max-w-[400px] -mt-1">
        <DelayedFallback delay={300}>
          {children}
        </DelayedFallback>
      </div>
    </div>
  );
}

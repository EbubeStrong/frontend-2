import Image from "next/image";
import authImage from "@/public/images/authImage.jpg";
import type { AuthLayoutProps } from "@/types/auth";

function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="flex min-h-screen">
            {/* Auth Image - Hidden on mobile */}
            <div className="hidden min-[840px]:block max-[992px]:w-[550px] min-[992px]:w-[700px] min-[1200px]:w-1/2">
                <Image
                    src={authImage}
                    width={750}
                    height={900}
                    alt="Auth Bg Image"
                    className="h-screen w-full object-cover"
                    priority
                />
            </div>

            {/* Auth Right Form Content */}
            <div className="flex min-h-screen flex-1 items-center justify-center px-6 py-10">
                <div className="w-full">{children}</div>
            </div>
        </div>
    );
}

export default AuthLayout;
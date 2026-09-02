"use client";

import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Apple, Facebook, Google } from "@/assets/images";

const socialButtonClass =
  "cursor-pointer hover:opacity-80 transition-opacity";

export default function SocialLoginButtons() {
  const handleGoogleSignIn = async () => {
    try {
      await signIn("google", { callbackUrl: "/" });
    } catch (error) {
      console.error("Google login error:", error);
      toast.error("Google login failed. Please try again.");
    }
  };

  return (
    <div className="text-center my-8 space-y-8">
      <p className="text-[#828282] font-bold my-10">Or sign in with</p>
      <div className="flex justify-center items-center gap-10">
        <Google
          alt="Google"
          // width={48}
          // height={48}
          className={socialButtonClass}
          onClick={handleGoogleSignIn}
        />
        <Facebook
          alt="Facebook"
          width={40}
          height={40}
          className={socialButtonClass}
          onClick={() => console.log("Facebook sign-in clicked")}
        />
        <Apple
          alt="Apple"
          width={48}
          height={48}
          className={socialButtonClass}
          onClick={() => console.log("Apple sign-in clicked")}
        />
      </div>
    </div>
  );
}

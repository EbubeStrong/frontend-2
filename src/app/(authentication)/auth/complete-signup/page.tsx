"use client"
import CompleteSignUpForm from "@/components/Pages/Traveller/Authentication/CompleteSignup";
// import CompleteSignUpForm from "@/features/Auth/CompleteSignup";
import { Suspense } from "react";

function CompleteSignup() {
    return (
    <Suspense fallback={<p>Loading...</p>}>
      <CompleteSignUpForm />
    </Suspense>
     );
}

export default CompleteSignup;
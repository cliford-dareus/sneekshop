import SigninProvidersBtn from "@/components/forms/signinProvidersBtn";
import RegisterForm from "@/components/forms/signupForm";
import Link from "next/link";
import React from "react";

const Register = () => {
  return (
    <div className="w-full flex flex-col gap-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-slate-900">
          Create Account
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Join Sneekshop to save favorites and track orders.
        </p>
      </div>

      <RegisterForm />

      {process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && (
        <>
          <div className="relative flex items-center justify-center">
            <span className="w-full border-t border-slate-200" />
            <span className="px-3 text-xs font-medium text-slate-400 bg-white">
              or
            </span>
            <span className="w-full border-t border-slate-200" />
          </div>

          <SigninProvidersBtn
            className="w-full flex items-center justify-center border border-slate-200 rounded-full py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            provider="google"
          >
            Continue with Google
          </SigninProvidersBtn>
        </>
      )}

      <p className="text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link href="/signin" className="font-semibold text-[#5B4EF5] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;

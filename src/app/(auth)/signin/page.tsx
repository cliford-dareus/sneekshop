import LoginForm from "@/components/forms/signinForm";
import SigninProvidersBtn from "@/components/forms/signinProvidersBtn";
import Link from "next/link";

const Login = () => {
  return (
    <div className="w-full flex flex-col gap-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-slate-900">
          Sign In
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Welcome back to Sneekshop.
        </p>
      </div>

      <LoginForm />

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
        New to Sneekshop?{" "}
        <Link href="/signup" className="font-semibold text-[#5B4EF5] hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;

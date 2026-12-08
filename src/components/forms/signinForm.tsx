"use client";

import React, { useEffect } from "react";
import Label from "../ui/label";
import Input from "../ui/input";
import { useForm } from "react-hook-form";
import type { InputProps } from "./signupForm";
import { useMutation } from "@tanstack/react-query";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Button from "../ui/button";

type SigninInputProps = Pick<InputProps, "email" | "password">;

const LoginForm = () => {
  const session = useSession();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninInputProps>();

  useEffect(() => {
    if (session?.status === "authenticated") {
      router.push("/");
    }
  }, [session?.status, router]);

  const mutation = useMutation({
    mutationFn: async (formdata: SigninInputProps) => {
      const result = await signIn("credentials", {
        ...formdata,
        email: formdata.email.trim(),
        redirect: false,
        callbackUrl: "/",
      });

      if (!result || result.error || !result.ok) {
        throw new Error("Invalid email or password.");
      }

      return result;
    },
    onSuccess: (result) => {
      router.push(result.url ?? "/");
      router.refresh();
    },
  });

  return (
    <form
      onSubmit={handleSubmit((formdata: SigninInputProps) =>
        mutation.mutate(formdata)
      )}
      className="flex flex-col gap-3.5"
    >
      <div className="w-full flex flex-col">
        <Label name="Email" />
        <Input
          type="email"
          register={register}
          placeholder="you@example.com"
          name="email"
          errors={errors}
          registerOptions={{
            required: "Please enter your email address.",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Please enter a valid email address.",
            },
          }}
        />
        {errors.email?.message && (
          <p className="mt-1 text-xs text-red-600" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="w-full flex flex-col">
        <Label name="Password" />
        <Input
          type="password"
          register={register}
          placeholder="••••••••"
          name="password"
          errors={errors}
          registerOptions={{ required: "Please enter your password." }}
        />
        {errors.password?.message && (
          <p className="mt-1 text-xs text-red-600" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      {mutation.isError && (
        <p className="text-sm text-red-600" role="alert">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "Unable to sign in. Please try again."}
        </p>
      )}

      <Button
        type="submit"
        disabled={mutation.isLoading}
        className="w-full rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white py-2.5 mt-2 shadow-sm"
      >
        {mutation.isLoading ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  );
};

export default LoginForm;

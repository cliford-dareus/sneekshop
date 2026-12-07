"use client";

import React, { useEffect } from "react";
import Label from "../ui/label";
import Input from "../ui/input";
import { useForm } from "react-hook-form";
import { InputProps } from "./signupForm";
import { useMutation } from "@tanstack/react-query";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Button from "../ui/button";

const LoginForm = () => {
  const session = useSession();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InputProps>();

  useEffect(() => {
    if (session?.status === "authenticated") {
      router.push("/");
    }
  }, [session?.status, router]);

  const mutation = useMutation({
    mutationFn: (formdata: InputProps) =>
      signIn("credentials", { ...formdata, redirect: false }),
    onError: (err) => {
      console.log("Invalid", err);
    },
  });

  return (
    <form
      onSubmit={handleSubmit((formdata: InputProps) =>
        mutation.mutate(formdata)
      )}
      className="flex flex-col gap-3.5"
    >
      <div className="w-full flex flex-col">
        <Label name="Name" />
        <Input
          type="text"
          register={register}
          placeholder="John Doe"
          name="name"
          errors={errors}
        />
      </div>

      <div className="w-full flex flex-col">
        <Label name="Email" />
        <Input
          type="email"
          register={register}
          placeholder="you@example.com"
          name="email"
          errors={errors}
        />
      </div>

      <div className="w-full flex flex-col">
        <Label name="Password" />
        <Input
          type="password"
          register={register}
          placeholder="••••••••"
          name="password"
          errors={errors}
        />
      </div>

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

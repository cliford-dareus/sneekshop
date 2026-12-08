"use client";
import React from "react";
import { useForm } from "react-hook-form";
import Input from "../ui/input";
import Label from "../ui/label";
import { useMutation } from "@tanstack/react-query";
import { signup } from "@/libs/funtions/auth";
import Button from "../ui/button";
import axios from "axios";

export type InputProps = {
  name: string;
  email: string;
  password: string;
};

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InputProps>();

  const mutation = useMutation({
    mutationFn: (formdata: InputProps) => signup(formdata),
    onSuccess: () => {
      reset();
    },
  });

  const getErrorMessage = () => {
    if (axios.isAxiosError<{ error?: string }>(mutation.error)) {
      return (
        mutation.error.response?.data?.error ??
        "Unable to create your account. Please try again."
      );
    }
    return "Unable to create your account. Please try again.";
  };

  return (
    <form
      onSubmit={handleSubmit((formdata: InputProps) =>
        mutation.mutate({
          ...formdata,
          name: formdata.name.trim(),
          email: formdata.email.trim(),
        })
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
          registerOptions={{ required: "Please enter your name." }}
        />
        {errors.name?.message && (
          <p className="mt-1 text-xs text-red-600" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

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
          registerOptions={{ required: "Please enter a password." }}
        />
        {errors.password?.message && (
          <p className="mt-1 text-xs text-red-600" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      {mutation.isError && (
        <p className="text-sm text-red-600" role="alert">
          {getErrorMessage()}
        </p>
      )}
      {mutation.isSuccess && (
        <p className="text-sm text-green-700" role="status">
          Account created successfully. You can now sign in.
        </p>
      )}

      <Button
        type="submit"
        disabled={mutation.isLoading}
        className="w-full rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white py-2.5 mt-2 shadow-sm"
      >
        {mutation.isLoading ? "Creating account..." : "Sign Up"}
      </Button>
    </form>
  );
};

export default RegisterForm;

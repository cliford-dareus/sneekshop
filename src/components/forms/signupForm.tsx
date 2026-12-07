"use client";
import React from "react";
import { useForm } from "react-hook-form";
import Input from "../ui/input";
import Label from "../ui/label";
import { useMutation } from "@tanstack/react-query";
import { signup } from "@/libs/funtions/auth";
import Button from "../ui/button";

export type InputProps = {
  name: string;
  email: string;
  password: string;
};

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InputProps>();

  const mutation = useMutation({
    mutationFn: (formdata: InputProps) => signup(formdata),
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
        {mutation.isLoading ? "Creating account..." : "Sign Up"}
      </Button>
    </form>
  );
};

export default RegisterForm;

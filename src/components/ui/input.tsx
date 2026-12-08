import React from "react";
import { FieldErrors, RegisterOptions, UseFormRegister } from "react-hook-form";
import { InputProps } from "../forms/signupForm";

type Props = {
  name: string;
  placeholder: string;
  type: string;
  register: UseFormRegister<InputProps | any>;
  errors: FieldErrors<InputProps | any>;
  registerOptions?: RegisterOptions<InputProps | any>;
};

const Input = ({
  type,
  placeholder,
  register,
  name,
  errors,
  registerOptions,
}: Props) => {
  return (
    <input
      className="w-full text-slate-900 bg-[#F8F9FB] border border-slate-200 rounded-xl px-3.5 py-2.5 mt-1 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30 focus:border-[#5B4EF5] transition-colors"
      type={type}
      placeholder={placeholder}
      {...register(name, registerOptions)}
      aria-invalid={errors[name] ? "true" : "false"}
    />
  );
};

export default Input;

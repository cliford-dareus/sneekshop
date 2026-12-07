"use client";

import { signIn } from "next-auth/react";
import classNames from "classnames";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className: string;
  provider: string;
};

const SigninProvidersBtn = ({ children, className, provider }: Props) => {
  return (
    <button
      type="button"
      className={classNames("flex py-2 px-4 cursor-pointer", className)}
      onClick={() => signIn(provider)}
    >
      {children}
    </button>
  );
};

export default SigninProvidersBtn;

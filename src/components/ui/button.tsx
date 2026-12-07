import classNames from "classnames";
import React, { ReactNode, ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  /** @deprecated use onClick */
  onclick?: React.MouseEventHandler<HTMLButtonElement>;
};

const Button = ({
  children,
  className,
  onclick,
  onClick,
  disabled,
  id,
  ...rest
}: Props) => {
  return (
    <button
      className={classNames(
        "inline-flex items-center justify-center py-2 px-4 cursor-pointer rounded-xl font-medium text-sm transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4EF5]/50 disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      onClick={onClick || onclick}
      disabled={disabled}
      id={id}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;

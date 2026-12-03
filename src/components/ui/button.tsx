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
        "flex py-[5px] px-4 cursor-pointer rounded-md",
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

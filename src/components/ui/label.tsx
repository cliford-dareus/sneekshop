import React from "react";

type Props = {
  name: string;
};

const Label = ({ name }: Props) => {
  return (
    <label className="text-sm font-medium text-slate-700">{name}</label>
  );
};

export default Label;
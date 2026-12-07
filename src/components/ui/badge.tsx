import React from "react";

type Props = {
  label: string[];
};

const Badge = ({ label }: Props) => {
  const lb = label?.[0];
  if (!lb) return null;
  return (
    <span className="inline-block py-0.5 px-2.5 bg-amber-300 text-slate-900 rounded-full text-[11px] font-semibold">
      {lb}
    </span>
  );
};

export default Badge;

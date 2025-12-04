import React from "react";


interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  typeStyle?: "primary" | "primary-light" | "secondary" | "secondary-base";
  children: React.ReactNode;
}

export default function Button({ typeStyle = "primary", children, ...props }: ButtonProps) {
  let className = "rounded-full inter-medium-16 cursor-pointer";

  if (typeStyle === "secondary") {
    className +=
      " border-[1.5px] border-solid px-[16px] py-[8px] bg-transparent border-[color:var(--color-brand-500)]";
  } else if (typeStyle === "secondary-base") {
    className += " border-[1px] border-solid bg-transparent border-[color:var(--color-neutral-secondary)] px-[24px] py-[16px] text-[color:var(--color-neutral-secondary)]";
  } else if (typeStyle === "primary-light") {
    className += " bg-[color:var(--color-brand-100)] text-[color:var(--color-brand-950)] px-[12px] py-[16px] inter-medium-16";
  } else {
    className += " bg-[color:var(--color-brand-700)] text-white px-[24px] py-[16px] inter-medium-16";
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

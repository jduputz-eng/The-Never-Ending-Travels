
import * as React from "react";

export function Button({
  className = "",
  children,
  variant,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "outline" | "solid" }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-3 py-2 text-sm shadow-sm transition border border-transparent";
  const styles =
    variant === "outline"
      ? "bg-white border-gray-200 hover:bg-gray-50"
      : "bg-black text-white hover:opacity-90";
  return (
    <button className={base + " " + styles + " " + className} {...props}>
      {children}
    </button>
  );
}

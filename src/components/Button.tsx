import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export function Button({ href, variant = "primary", className, children, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";
  
  const variants = {
    primary: "bg-inverse text-content-inverse hover:scale-[1.02] hover:opacity-90 rounded-full px-8 py-4 font-semibold tracking-tight",
    secondary: "text-content relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100 pb-1"
  };

  const classes = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

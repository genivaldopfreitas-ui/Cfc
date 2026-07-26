import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

const VARIANTS = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  secondary:
    "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700",
  danger: "bg-red-600 hover:bg-red-700 text-white",
};

const base = "inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

export function LinkButton({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${base} ${VARIANTS[variant]} ${className ?? ""}`}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof VARIANTS }) {
  return (
    <button className={`${base} ${VARIANTS[variant]} ${className ?? ""}`} {...props}>
      {children}
    </button>
  );
}

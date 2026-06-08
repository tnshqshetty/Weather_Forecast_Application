import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

export function IconButton({ label, children, className = "", ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`focus-ring grid h-11 w-11 place-items-center rounded-lg border border-white/35 bg-white/60 text-slate-800 transition hover:-translate-y-0.5 hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-slate-900/55 dark:text-white dark:hover:bg-slate-800/70 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// @ts-nocheck
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: "left" | "center";
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  align = "center",
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-amber-600",
            align === "center" && "justify-center"
          )}
        >
          <span aria-hidden="true" className="h-px w-7 bg-amber-600" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl text-emerald-900 sm:text-4xl lg:text-[2.75rem]",
          align === "center" && "mx-auto max-w-2xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-7 text-stone-600 sm:text-lg",
            align === "center" && "mx-auto max-w-2xl"
          )}
        >
          {subtitle}
        </p>
      )}
      {action && (
        <div className={cn("mt-6", align === "center" && "flex justify-center")}>
          <Link
            href={action.href}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 transition-colors"
          >
            {action.label}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}



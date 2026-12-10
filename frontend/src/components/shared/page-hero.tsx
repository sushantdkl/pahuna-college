// @ts-nocheck
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge?: {
    icon?: React.ReactNode;
    label: string;
  };
  title: string;
  highlight?: string;
  subtitle?: string;
  children?: React.ReactNode;
  /** "gradient" = sand panel, "light" = page background. Both follow the Pahuna editorial hero. */
  variant?: "gradient" | "light";
  align?: "left" | "center";
  className?: string;
}

/** Editorial page hero from the Pahuna hi-fi system: eyebrow rule, serif headline with an italic accent. */
export function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  children,
  variant = "gradient",
  align = "left",
  className,
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section
      className={cn(
        "relative border-b border-stone-200 py-16 sm:py-20",
        variant === "gradient" ? "bg-stone-100" : "bg-background",
        className
      )}
    >
      <Container>
        <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
          {badge && (
            <p
              className={cn(
                "mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-amber-600",
                centered && "justify-center"
              )}
            >
              <span aria-hidden="true" className="h-px w-7 bg-amber-600" />
              {badge.icon && <span className="[&_svg]:h-3.5 [&_svg]:w-3.5">{badge.icon}</span>}
              {badge.label}
            </p>
          )}

          <h1 className="text-4xl text-emerald-900 sm:text-5xl lg:text-6xl">
            {highlight ? (
              <>
                {title} <em className="italic">{highlight}</em>
              </>
            ) : (
              title
            )}
          </h1>

          {subtitle && (
            <p
              className={cn(
                "mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg",
                centered && "mx-auto"
              )}
            >
              {subtitle}
            </p>
          )}

          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

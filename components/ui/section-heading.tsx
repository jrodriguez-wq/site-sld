import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
}

/** Shared section title: serif headline with an optional short lead. */
export function SectionHeading({
  id,
  title,
  description,
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className={cn(
          "text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-balance",
          dark ? "text-white" : "text-[#090040]"
        )}
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-base sm:text-lg leading-relaxed",
            dark ? "text-white/75" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

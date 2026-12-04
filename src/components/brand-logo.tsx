import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  id = "bfis",
}: {
  className?: string;
  id?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Bharat Fire & Interior Services emblem"
      className={cn("h-11 w-11", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5C45A" />
          <stop offset="45%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#A34E04" />
        </linearGradient>
        <linearGradient id={`${id}-crimson`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={`${id}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="60%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* architectural roof */}
      <path
        d="M6.5 27.5 32 7.5l25.5 20"
        fill="none"
        stroke={`url(#${id}-gold)`}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 27.2 32 15.4l16 11.8"
        fill="none"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />

      {/* protective shield */}
      <path
        d="M32 15.5 50.5 22.2v11.4c0 9.7-7.3 17.3-18.5 21.4-11.2-4.1-18.5-11.7-18.5-21.4V22.2L32 15.5Z"
        fill={`url(#${id}-crimson)`}
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* flame */}
      <path
        d="M32 25.2c1 3.4 3.9 5.1 5.6 8.1 2.2 3.8.4 8.6-3.9 9.9-3.6 1.1-7.6-.7-8.6-4.2-1.2-4.2 1.6-7.3 3.6-9.4.3 2 .9 3.4 1.9 4.4-.2-3.2.2-6 1.4-8.8Z"
        fill={`url(#${id}-flame)`}
      />
      <path
        d="M32.6 36.4c.9 1.6.7 3.4-.6 4.4-1.4 1.1-3.4.4-3.9-1.2-.5-1.6.4-3 1.8-4.1.2 1 .6 1.7 1.2 2.2.1-1.5.4-2.7 1.5-3.9Z"
        fill="#FFF7ED"
        opacity="0.9"
      />

      {/* gold spark / safety dot */}
      <circle cx="49.6" cy="14.6" r="2.1" fill="#F0B429" />
    </svg>
  );
}

export function BrandLogo({
  theme = "light",
  className,
  showTagline = true,
  markClassName,
}: {
  theme?: "light" | "dark";
  className?: string;
  showTagline?: boolean;
  markClassName?: string;
}) {
  const isDark = theme === "dark";
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <BrandMark className={cn("h-11 w-11 shrink-0", markClassName)} />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-industrial text-[1.55rem] font-bold uppercase leading-none tracking-[0.14em]",
            isDark ? "text-white" : "text-[#1C1917]"
          )}
        >
          Bharat
        </span>
        <span
          className={cn(
            "mt-1 font-industrial text-[0.62rem] font-semibold uppercase leading-none tracking-[0.28em]",
            isDark ? "text-amber-300/90" : "text-[#B45309]"
          )}
        >
          Fire &amp; Interior Services
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 hidden text-[0.55rem] italic tracking-wide sm:block",
              isDark ? "text-slate-400" : "text-stone-500"
            )}
          >
            Safety Today... Better Tomorrow...
          </span>
        )}
      </span>
    </span>
  );
}

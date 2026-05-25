"use client";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  href?: string;
  showArrow?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading,
  children,
  className = "",
  href,
  showArrow = true,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium transition-all duration-300 cursor-pointer gap-2";

  const variants = {
    primary:
      "bg-celadon text-dark-bg rounded-lg hover:shadow-[0_0_35px_rgba(174,246,199,0.25)] hover:brightness-110",
    secondary:
      "border border-card-border text-text-primary hover:border-celadon/30 hover:text-celadon rounded-lg hover:shadow-[0_0_25px_rgba(174,246,199,0.08)]",
    ghost:
      "text-text-secondary hover:text-celadon",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-[15px]",
  };

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${
    isLoading ? "opacity-70 pointer-events-none" : ""
  } ${className}`;

  const arrow = showArrow && variant === "primary" && (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );

  if (href) {
    return (
      <a href={href} className={cls}>
        {isLoading && <Spinner />}
        {children}
        {!isLoading && arrow}
      </a>
    );
  }

  return (
    <button className={cls} disabled={isLoading} {...props}>
      {isLoading && <Spinner />}
      {children}
      {!isLoading && arrow}
    </button>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin -ml-1 mr-1 h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

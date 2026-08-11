import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variante = "primary" | "secondary" | "outline" | "alert" | "alert-soft" | "neutral" | "ghost";
type Tamano = "md" | "lg" | "sm";

const VARIANTES: Record<Variante, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark active:bg-primary-dark disabled:bg-neutral-light disabled:text-neutral",
  secondary:
    "bg-secondary text-white hover:bg-secondary/90 active:bg-secondary/90 disabled:bg-neutral-light disabled:text-neutral",
  outline:
    "bg-transparent border-2 border-primary text-primary hover:bg-primary-light disabled:border-neutral-light disabled:text-neutral",
  alert:
    "bg-alert text-white hover:bg-alert/90 active:bg-alert/90 disabled:bg-neutral-light disabled:text-neutral",
  "alert-soft": "bg-alert-light text-alert hover:bg-alert-light/70 border border-alert/20",
  neutral: "bg-neutral-light text-ink hover:bg-neutral-light/70 border border-neutral-light",
  ghost: "bg-transparent text-ink hover:bg-neutral-light/60",
};

const TAMANOS: Record<Tamano, string> = {
  sm: "text-sm px-3 py-2 rounded-lg gap-1.5",
  md: "text-sm px-4 py-3 rounded-xl gap-2",
  lg: "text-base px-5 py-4 rounded-2xl gap-2",
};

const BASE =
  "inline-flex items-center justify-center font-sans font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed";

interface ButtonOwnProps {
  variant?: Variante;
  size?: Tamano;
  fullWidth?: boolean;
}

interface ButtonAsButtonProps extends ButtonOwnProps, ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
}

interface ButtonAsLinkProps extends ButtonOwnProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", fullWidth, children, ...props }, ref) => {
    const classes = cn(BASE, VARIANTES[variant], TAMANOS[size], fullWidth && "w-full", className);

    if (props.href) {
      const { href, ...anchorProps } = props as ButtonAsLinkProps;
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...anchorProps}
        >
          {children}
        </Link>
      );
    }

    const buttonProps = props as ButtonAsButtonProps;
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...buttonProps}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

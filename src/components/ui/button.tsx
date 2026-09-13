import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-55 [&_svg]:shrink-0 active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white shadow-[0_10px_24px_-12px_rgba(0,107,255,0.85)] hover:bg-brand-600 hover:shadow-[0_14px_30px_-12px_rgba(0,107,255,0.95)]",
        secondary:
          "bg-white text-foreground border border-border hover:border-brand/45 hover:text-brand",
        outline:
          "border border-brand/35 text-brand bg-transparent hover:bg-brand-soft",
        ghost: "text-foreground hover:bg-surface-2 hover:text-brand",
        onDark:
          "bg-white text-navy hover:bg-white/90 shadow-[0_10px_26px_-14px_rgba(0,0,0,0.6)]",
        onDarkOutline:
          "border border-white/30 text-white hover:bg-white/10 hover:border-white/55",
      },
      size: {
        sm: "h-10 px-4 text-sm [&_svg]:size-4",
        md: "h-12 px-6 text-[0.9375rem] [&_svg]:size-4",
        lg: "h-14 px-8 text-base [&_svg]:size-5",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonBaseProps {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export interface ButtonLinkProps
  extends Omit<React.ComponentProps<typeof Link>, "className">,
    ButtonBaseProps {}

/** A link that looks like a button. Stays an anchor so it is keyboard- and
 *  screen-reader-correct, and so middle-click still opens a new tab. */
export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };

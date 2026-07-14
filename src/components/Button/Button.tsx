import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      className,
      type = "button",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled = false,
      children,
      onClick,
      ...props
    },
    ref,
  ) {
    const classes = [
      styles.root,
      styles[variant],
      styles[size],
      fullWidth ? styles.fullWidth : undefined,
      isLoading ? styles.loading : undefined,
      disabled ? styles.disabled : undefined,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        data-size={size}
        ref={ref}
        type={type}
        className={classes}
        disabled={isLoading || disabled}
        aria-disabled={isLoading || disabled}
        aria-busy={isLoading}
        onClick={isLoading || disabled ? undefined : onClick}
        {...props}
      >
        {isLoading ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : null}
        <span className={isLoading ? styles.hiddenLabel : undefined}>
          {leftIcon ? (
            <span className={styles.iconSlot} aria-hidden="true">
              {leftIcon}
            </span>
          ) : null}
          {children}
          {rightIcon ? (
            <span className={styles.iconSlot} aria-hidden="true">
              {rightIcon}
            </span>
          ) : null}
        </span>
      </button>
    );
  },
);

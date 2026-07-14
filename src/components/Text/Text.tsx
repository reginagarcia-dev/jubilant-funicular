import {
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  forwardRef,
} from "react";
import styles from "./Text.module.css";

export type TextVariant =
  | "display"
  | "title"
  | "heading"
  | "body"
  | "label"
  | "caption";

export type TextTone = "default" | "muted" | "brand" | "danger";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: TextVariant;
  tone?: TextTone;
  children: ReactNode;
}

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  {
    as: Component = "p",
    variant = "body",
    tone = "default",
    className,
    children,
    ...props
  },
  ref,
) {
  const toneClass = {
    default: styles.toneDefault,
    muted: styles.toneMuted,
    brand: styles.toneBrand,
    danger: styles.toneDanger,
  }[tone];

  const classes = [styles.root, styles[variant], toneClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  );
});

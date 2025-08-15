import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./button.module.scss";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "danger";
type ButtonSize = "l" | "m" | "s";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    iconLeft?: ReactNode;
    iconRight?: ReactNode;
}

export default function Button({
    children,
    variant = "primary",
    size = "m",
    iconLeft,
    iconRight,
    disabled = false,
    ...props
}: ButtonProps) {
    return (
        <button
            className={clsx(
                styles.btn,
                styles[`btn--${variant}`],
                styles[`btn--${size}`],
                { [styles["btn--icon-left"]]: iconLeft },
                { [styles["btn--icon-right"]]: iconRight }
            )}
            disabled={disabled}
            {...props}
        >
            {iconLeft && <span className={styles.btn__iconLeft}>{iconLeft}</span>}
            <span className={styles.btn__text}>{children}</span>
            {iconRight && <span className={styles.btn__iconRight}>{iconRight}</span>}
        </button>
    );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";

export type ButtonVariant = "default" | "primary" | "orange" | "white" | "nav" | "gray";

const FILLED_STYLES = {
  bg: "var(--bp-secondary)",
  border: "var(--bp-secondary-edge)",
  shadow: "0px 4px 0px 0px var(--bp-secondary-edge)",
  hoverBg: "var(--bp-secondary-hover)",
  hoverShadow: "0px 7px 0px 0px var(--bp-secondary-edge)",
  text: "#ffffff",
};

const VARIANT_STYLES: Record<
  ButtonVariant,
  {
    bg: string;
    border: string;
    shadow: string;
    hoverBg: string;
    hoverShadow: string;
    text: string;
    padding: string;
  }
> = {
  default: {
    ...FILLED_STYLES,
    padding: "px-[30px] py-[12px] md:py-[16px]",
  },
  nav: {
    ...FILLED_STYLES,
    padding: "px-[30px] py-[10px] md:py-[12px]",
  },
  primary: {
    ...FILLED_STYLES,
    padding: "px-[30px] py-[10px] md:py-[16px]",
  },
  orange: {
    bg: "#ff9933",
    border: "#ff9933",
    shadow: "0px 4px 0px 0px var(--bp-orange-shadow)",
    hoverBg: "var(--bp-peach)",
    hoverShadow: "0px 7px 0px 0px var(--bp-orange-shadow)",
    text: "var(--bp-forest)",
    padding: "px-[30px] py-[10px] md:py-[16px]",
  },
  white: {
    bg: "#f4f0e5",
    border: "var(--bp-secondary)",
    shadow: "0px 4px 0px 0px var(--bp-secondary)",
    hoverBg: "#ffffff",
    hoverShadow: "0px 7px 0px 0px var(--bp-secondary)",
    text: "#14261d",
    padding: "px-[30px] py-[10px] md:py-[16px]",
  },
  gray: {
    bg: "#eae4d3",
    border: "var(--bp-secondary)",
    shadow: "0px 4px 0px 0px var(--bp-secondary)",
    hoverBg: "#ffffff",
    hoverShadow: "0px 7px 0px 0px var(--bp-secondary)",
    text: "#14261d",
    padding: "px-[30px] py-[12px] md:py-[16px]",
  },
};

interface TactileButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

const MotionLink = motion.create(Link);

export function TactileButton({
  href,
  onClick,
  type = "button",
  variant = "primary",
  children,
  className = "",
  fullWidth = false,
  disabled = false,
}: TactileButtonProps) {
  const s = VARIANT_STYLES[variant];
  const baseClasses = `fp-tactile-button inline-flex items-center justify-center rounded-full border border-solid bp-body-medium whitespace-nowrap select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14261d] disabled:cursor-not-allowed disabled:opacity-60 ${s.padding} ${fullWidth ? "w-full" : "w-fit"} ${className}`;

  const styleProps = {
    backgroundColor: s.bg,
    borderColor: s.border,
    boxShadow: s.shadow,
    color: s.text,
  };

  const whileHoverProps = disabled
    ? undefined
    : {
        backgroundColor: s.hoverBg,
        boxShadow: s.hoverShadow,
        y: -2,
      };

  const whileTapProps = disabled
    ? undefined
    : {
        y: 1,
        boxShadow: s.shadow,
      };

  if (href) {
    return (
      <MotionLink
        href={href}
        className={baseClasses}
        style={styleProps}
        whileHover={whileHoverProps}
        whileTap={whileTapProps}
        transition={FRAMER_TWEEN}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      style={styleProps}
      whileHover={whileHoverProps}
      whileTap={whileTapProps}
      transition={FRAMER_TWEEN}
    >
      {children}
    </motion.button>
  );
}

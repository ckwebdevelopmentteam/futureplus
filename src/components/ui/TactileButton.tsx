"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";

export type ButtonVariant = "default" | "primary" | "white" | "nav" | "gray";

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
    bg: "#1b3428",
    border: "#497e64",
    shadow: "0px 4px 0px 0px #497e64",
    hoverBg: "#cf610c",
    hoverShadow: "0px 7px 0px 0px #497e64",
    text: "#ffffff",
    padding: "px-[30px] py-[12px] md:py-[16px]",
  },
  nav: {
    bg: "#1b3428",
    border: "#497e64",
    shadow: "0px 4px 0px 0px #497e64",
    hoverBg: "#14261d",
    hoverShadow: "0px 7px 0px 0px #497e64",
    text: "#ffffff",
    padding: "px-[30px] py-[10px] md:py-[12px]",
  },
  primary: {
    bg: "#e8722c",
    border: "#b26e45",
    shadow: "0px 4px 0px 0px #b26e45",
    hoverBg: "#cf610c",
    hoverShadow: "0px 7px 0px 0px #b26e45",
    text: "#ffffff",
    padding: "px-[30px] py-[10px] md:py-[16px]",
  },
  white: {
    bg: "#f4f0e5",
    border: "#1b3428",
    shadow: "0px 4px 0px 0px #1b3428",
    hoverBg: "#ffffff",
    hoverShadow: "0px 7px 0px 0px #1b3428",
    text: "#14261d",
    padding: "px-[30px] py-[10px] md:py-[16px]",
  },
  gray: {
    bg: "#eae4d3",
    border: "#1b3428",
    shadow: "0px 4px 0px 0px #1b3428",
    hoverBg: "#ffffff",
    hoverShadow: "0px 7px 0px 0px #1b3428",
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
  const baseClasses = `inline-flex items-center justify-center rounded-full border border-solid bp-body-medium whitespace-nowrap select-none cursor-pointer ${s.padding} ${fullWidth ? "w-full" : "w-fit"} ${className}`;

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

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PricingPlan, SITE_ASSETS } from "@/data/site-data";
import { FRAMER_TWEEN } from "../motion/MotionPrimitives";

const MotionLink = motion.create(Link);

export function PricingCard({
  plan,
  href = "/pricing",
  buttonLabel,
}: {
  plan: PricingPlan;
  href?: string;
  buttonLabel?: string;
}) {
  const isPopular = Boolean(plan.popular);
  const label = buttonLabel ?? plan.homeButtonText;

  return (
    <div
      className="rounded-[20px] p-[20px] md:p-[30px] border flex flex-col justify-between h-full"
      style={{
        backgroundColor: isPopular ? "#1b3428" : "#f4f0e5",
        borderColor: isPopular ? "rgba(244, 240, 229, 0.2)" : "rgba(20, 38, 29, 0.1)",
      }}
    >
      <div className="flex flex-col gap-[24px] md:gap-[30px]">
        {/* Header */}
        <div className="flex flex-col gap-[10px] md:gap-[20px]">
          <div className="flex items-center justify-between gap-2">
            <h3
              className="bp-card-title m-0"
              style={{ color: isPopular ? "#f4f0e5" : "#14261d" }}
            >
              {plan.name}
            </h3>
            {isPopular && (
              <span className="inline-flex items-center rounded-full bg-[#e8722c] px-[20px] py-[6px] bp-body text-white text-[14px]">
                Popular
              </span>
            )}
          </div>

          <div className="flex flex-col gap-[6px]">
            <div className="flex items-end gap-[4px]">
              <span
                className="bp-stat"
                style={{ color: isPopular ? "#f4f0e5" : "#14261d" }}
              >
                {plan.price}
              </span>
              <span
                className="bp-body pb-[6px]"
                style={{
                  color: isPopular ? "rgba(244, 240, 229, 0.8)" : "#45564b",
                }}
              >
                {plan.unit}
              </span>
            </div>
            <p
              className="bp-body m-0"
              style={{
                color: isPopular ? "rgba(244, 240, 229, 0.8)" : "#45564b",
              }}
            >
              {plan.description}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-[1px]"
          style={{
            backgroundColor: isPopular
              ? "rgba(244, 240, 229, 0.2)"
              : "rgba(20, 38, 29, 0.2)",
          }}
        />

        {/* Features */}
        <ul className="flex flex-col gap-[12px] md:gap-[16px] m-0 p-0 list-none">
          {plan.features.map((feat, idx) => (
            <li key={idx} className="flex items-center gap-[8px]">
              <img
                src={SITE_ASSETS.checkIcon}
                alt=""
                aria-hidden="true"
                className="w-[16px] h-[16px] shrink-0"
              />
              <span
                className="bp-body"
                style={{ color: isPopular ? "#f4f0e5" : "#45564b" }}
              >
                {feat}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Button */}
      <div className="pt-[30px] md:pt-[50px]">
        <MotionLink
          href={href}
          className="w-full inline-flex items-center justify-center rounded-full border border-solid px-[30px] py-[10px] md:py-[16px] bp-body-medium"
          style={
            isPopular
              ? {
                  backgroundColor: "#497e64",
                  borderColor: "#000000",
                  boxShadow: "0px 4px 0px 0px #000000",
                  color: "#ffffff",
                }
              : {
                  backgroundColor: "#eae4d3",
                  borderColor: "#1b3428",
                  boxShadow: "0px 4px 0px 0px #1b3428",
                  color: "#14261d",
                }
          }
          whileHover={
            isPopular
              ? {
                  backgroundColor: "#e8722c",
                  boxShadow: "0px 7px 0px 0px #000000",
                  y: -2,
                }
              : {
                  backgroundColor: "#ffffff",
                  boxShadow: "0px 7px 0px 0px #1b3428",
                  y: -2,
                }
          }
          whileTap={{ y: 1 }}
          transition={FRAMER_TWEEN}
        >
          {label}
        </MotionLink>
      </div>
    </div>
  );
}

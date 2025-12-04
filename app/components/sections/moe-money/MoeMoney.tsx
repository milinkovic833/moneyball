"use client";
import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, Variants } from "framer-motion";
import Pill from "@/app/components/common/Pill";
import MoeMoneyImagesAnimation from "@/app/components/sections/moe-money/MoeMoneyImagesAnimation";
import MoeMoneyPills from "@/app/components/sections/moe-money/MoeMoneyPills";

export default function MoeMoney() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  const dropVariant: Variants = {
    hidden: (startY: number) => ({ y: startY, opacity: 0 }),
    visible: (startY: number) => ({
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 60, damping: 16, mass: 1.2 },
    }),
  };

  return (
    <section className="flex flex-col items-center sm:my-[80px] my-[20px] overflow-hidden sm:px-[0] px-[16px]">
      <div ref={ref} className="flex flex-col gap-[24px] max-w-[668px] sm:mb-[90px] mb-[40px]">
        <motion.div variants={dropVariant} initial="hidden" animate={controls} custom={-8}>
            <div className="flex justify-center">
                <Pill text="The Solution" showDot={false} />
            </div>
        </motion.div>

        <motion.h2
          className="antic-slab-stroke text-center"
          variants={dropVariant}
          initial="hidden"
          animate={controls}
          custom={-28}
        >
          Moe Money,
          <br /> your AI-powered
          <br /> deal partner.
        </motion.h2>

        <motion.p
          className="inter-regular-28 text-center text-[color:var(--color-ink)]"
          variants={dropVariant}
          initial="hidden"
          animate={controls}
          custom={-56}
        >
          Moe manages your entire investor engagement funnel. You stay in control, jump in when it matters. Moe handles the rest.
        </motion.p>
      </div>

      <MoeMoneyImagesAnimation />

      <MoeMoneyPills />
    </section>
  );
}

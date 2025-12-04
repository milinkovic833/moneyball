"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation, Variants, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Pill from '@/app/components/common/Pill';
import mainMoeMoneyImg from '@/public/images/moe-money-main.webp';
import moeMoneyLeft from '@//public/images/moe-money-left.webp';
import moeMoneyRight from '@/public/images/moe-money-right.webp';
import moeMoneyEffect from '@/public/images/moe-money-effects.webp';
import moeMoneyCloseLeft from '@/public/images/moe-money-left-close.webp';   
import moeMoneyCloseRight from '@/public/images/moe-money-right-close.webp';   

export default function MoeMoneyImagesAnimation() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const controls = useAnimation();
  const reduce = useReducedMotion();
  const [isLargeScreen, setIsLargeScreen] = useState<boolean>(true);

  useEffect(() => {
    const update = () => setIsLargeScreen(window.innerWidth >= 960);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (inView) {
      if (isLargeScreen) controls.start("spread");
      else controls.set("spread");
    } else if (!isLargeScreen) {
      controls.set("spread");
    }
  }, [inView, controls]);

  const spreadVariant: Variants = {
    center: { x: 0, y: 0, opacity: 0, scale: 0.95 },
    spread: (target: { x: number; y: number }) => {
      if (reduce) {
        return {
          x: target.x,
          y: target.y,
          opacity: 1,
          scale: 1,
          transition: { duration: 0.6 },
        };
      }

      // small outward overshoot then settle to final target
      const overshootMultiplier = 1.15;
      const overshootX = Math.round(target.x * overshootMultiplier);
      const overshootY = Math.round(target.y * overshootMultiplier);

      return {
        x: [0, overshootX, target.x],
        y: [0, overshootY, target.y],
        opacity: [1, 1, 1],
        scale: [1, 1, 1],
        transition: {
          x: { duration: 0.7, times: [0, 0.55, 1], ease: "easeOut" },
          y: { duration: 0.7, times: [0, 0.55, 1], ease: "easeOut" },
          opacity: { duration: 0.3 },
          scale: { type: "spring", stiffness: 60, damping: 18 },
        },
      };
    },
  };

  const mainScale = 850 / 750; // initial visual scale to simulate 850px -> shrink to 750px
  const mainVariant: Variants = {
    center: { scale: mainScale },
    spread: { scale: 1, transition: reduce ? { duration: 0.9 } : { type: "spring", stiffness: 40, damping: 20 } },
  };

  return (
    <section ref={ref} className="w-full mx-auto relative">
      {isLargeScreen && (
        <div className="absolute left-1/2 top-1/2 bottom-[-270px] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none select-none">
            <Image  loading="lazy" src={moeMoneyEffect} alt="effect" width={1128} />
        </div>
      )}
      <div className="relative w-full max-w-[750px] mx-auto">
        {isLargeScreen ? (
          <motion.div className="w-full overflow-hidden relative z-20" variants={mainVariant} initial="center" animate={controls}>
            <Image loading="lazy" src={mainMoeMoneyImg} alt="main" width={750} />
          </motion.div>
        ) : (
          <div className="w-full overflow-hidden relative z-20" style={{ transform: 'scale(1)' }}>
            <Image loading="lazy" src={mainMoeMoneyImg} alt="main" width={750} />
          </div>
        )}
        {isLargeScreen ? (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
            variants={spreadVariant}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={controls}
            custom={{ x: -600, y: -110 }}
            style={{ transformOrigin: 'center' }}
          >
            <div aria-hidden>
              <Image loading="lazy" src={moeMoneyLeft} alt="" width={236} />
            </div>

            <div
              id="moe-left-pill"
              style={{ position: 'absolute', bottom: 60, right: -45 }}
              className="pointer-events-auto"
              aria-hidden={false}
            >
              <Pill text="Investor" showDot={true} dotColor="#FFFFFF" background="rgba(29,104,102,0.4)" blur={true} isWhite={true} />
            </div>
          </motion.div>
        ) : null}
        {isLargeScreen ? (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
            variants={spreadVariant}
            initial={{ x: 0, y: -150, opacity: 0, scale: 0 }}
            animate={controls}
            custom={{ x: 550, y: -40 }}
            style={{ transformOrigin: 'center' }}
          >
            <div aria-hidden>
              <Image loading="lazy" src={moeMoneyRight} alt="" width={236} />
            </div>
          </motion.div>
        ) : null}
        {isLargeScreen ? (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
            variants={spreadVariant}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={controls}
            custom={{ x: -370, y: 200 }}
            style={{ transformOrigin: 'center' }}
          >
            <div aria-hidden>
              <Image loading="lazy" src={moeMoneyCloseLeft} alt="" width={234} />
            </div>
          </motion.div>
        ) : null}
        {isLargeScreen ? (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
            variants={spreadVariant}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={controls}
            custom={{ x: 370, y: 120 }}
            style={{ transformOrigin: 'center' }}
          >
            <div aria-hidden>
              <Image loading="lazy" src={moeMoneyCloseRight} alt="" width={234} />
            </div>
            <div
              id="moe-close-right-pill"
              style={{ position: 'absolute', top: 65, right: -20 }}
              className="pointer-events-auto"
              aria-hidden={false}
            >
              <Pill text="Bankers" showDot={true} dotColor="#1D6866" background="rgba(29,104,102,0.12)" blur={true} />
            </div>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

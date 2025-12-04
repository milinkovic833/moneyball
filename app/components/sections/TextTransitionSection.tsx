"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function TextTransitionSection() {
  const refs = [useRef<HTMLParagraphElement | null>(null), useRef<HTMLParagraphElement | null>(null), useRef<HTMLParagraphElement | null>(null)];

  const motions = refs.map((r) => {
    const { scrollYProgress } = useScroll({ target: r, offset: ["start end", "end start"] });
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);
    const [locked, setLocked] = useState(false);

    useEffect(() => {
      const unsub = opacity.on('change', (v: number) => {
        if (v >= 0.995) setLocked(true);
      });
      return () => unsub();
    }, [opacity]);

    return { ref: r, opacity, locked };
  });

  return (
    <section className="w-full max-w-[668px] mx-auto py-[40px] inter-medium-32 md:px-[0] px-[16px]">
      <h2 className="text-start text-[56px] antic-slab-stroke">
        The <br /> Problem
      </h2>
      <p className="text-start sm:mt-[32px] mt-[16px] inter-regular-32">
        This is a short paragraph for the section
      </p>

      <motion.p
        ref={motions[0].ref}
        style={{ opacity: motions[0].locked ? 1 : motions[0].opacity }}
        className="text-start sm:mt-[32px] mt-[16px] text-[color:var(--color-ink)] inter-regular-32"
      >
        You’re <span className="text-[color:var(--color-brand-700)]">busy</span> finding clients. You’re sourcing deals. Yet half your <span className="text-[color:var(--color-brand-400)]">time disappears</span> into spreadsheets, CRM hacks, meeting logistics, and follow-ups.
      </motion.p>

      <motion.p
        ref={motions[1].ref}
        style={{ opacity: motions[1].locked ? 1 : motions[1].opacity }}
        className="text-start mt-[32px] text-[color:var(--color-ink)] inter-regular-32"
      >
        Finding the right investors and Matching them to the right opportunity is expensive. Scheduling, sending NDAs, chasing responses, updating status? That’s your second-job.
      </motion.p>

      <motion.p
        ref={motions[2].ref}
        style={{ opacity: motions[2].locked ? 1 : motions[2].opacity }}
        className="text-start sm:mt-[32px] mt-[16px] text-[color:var(--color-ink)] inter-regular-32"
      >
        And while you’re doing the admin, you’re not winning the next deal. If you stop swimming, you sink.
      </motion.p>

      <div className="mt-[40px] mx-auto w-[1px]">
        <Image
          src="/images/page-divider.svg"
          alt="Section divider"
          width={1}
          height={244}
          style={{ width: '100%', height: 'auto' }}
          loading="lazy"
        />
      </div>
    </section>
  );
}

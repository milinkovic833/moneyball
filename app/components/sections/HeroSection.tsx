"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/app/components/common/Button";
import Pill from "@/app/components/common/Pill";
import heroImg from '@/public/images/hero-img.webp';


export default function HeroSection() {
  const [imgWidth, setImgWidth] = useState<number>(1203);
  const [imgHeight, setImgHeight] = useState<number>(411);

  useEffect(() => {
    const BASE_W = 1203;
    const BASE_H = 411;

    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    const computeImageSize = () => {
      const isTall = window.innerHeight > 1000;
      const w = isTall ? 1804 : BASE_W;
      const h = Math.round((BASE_H * w) / BASE_W);
      setImgWidth(w);
      setImgHeight(h);
    };

    setVh();
    computeImageSize();

    const onResize = () => {
      setVh();
      computeImageSize();
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section className="hero-section h-[900px] bg-cover bg-center flex flex-col overflow-hidden px-[16px] gap-[12px] relative">
        <div className="sm:absolute sm:top-[130px] sm:left-1/2 sm:transform sm:-translate-x-1/2 flex flex-col pt-[16px] gap-[12px] max-w-[800px] mx-auto w-full pb-[0]">
            <div className="flex justify-center">
              <Pill text="Request a Demo" showDot={true} dotColor={'var(--color-brand-700)'} />
            </div>
            <h1 className="antic-slab-stroke">
                Domain-Specific AI for Investment Bankers
            </h1>
            <p className="inter-regular-18 text-center max-w-[680px] mx-auto">
                Moe Money is the first AI built for boutique investment banks & SPV sponsors that finds investors, matches deals, and drives checks.
            </p>
            <div className="flex gap-[12px] pt-[12px] mx-auto">
                <Button typeStyle="primary">Schedule a Demo</Button>
                <Button typeStyle="secondary-base">Contact</Button>
            </div>
        </div>
        <div className="numbers blur-effect sm:absolute sm:bottom-[40px] sm:left-1/2 sm:-translate-x-1/2 sm:flex-row flex-col bg-[color:rgba(10,138,140,0.22)] z-10 sm:max-w-[406px] max-w-[157px] text-[color:var(--color-brand-50)] rounded-[32px] pt-[8px] px-[16px] pb-[12px] flex items-center gap-[24px] mx-auto">
          <div className="text-center w-[125px]">
            <div className="antic-slab-24">3–4x</div>
            <div className="inter-thin-12 mt-[4px] text-[color:var(--color-surface)]">Higher Meeting Rate than Industry Average</div>
          </div>
          <div className="text-center w-[96px]">
            <div className="antic-slab-24">50%</div>
            <div className="inter-thin-12 mt-[4px] text-[color:var(--color-surface)]">Email Open-Rate Increase</div>
          </div>
          <div className="text-center w-[105px]">
            <div className="antic-slab-24">10x</div>
            <div className="inter-thin-12 mt-[4px] text-[color:var(--color-surface)]">Faster Investor Response</div>
          </div>
        </div>
        <div className="absolute left-1/2 ml-[70px] -translate-x-1/2 bottom-[0] pointer-events-none z-[1]">
          <div className="mx-auto overflow-hidden" style={{ width: `${imgWidth}px` }}>
            <Image
              src={heroImg}
              alt="Hero image"
              width={imgWidth}
              placeholder="blur"
              quality={75}
              priority
              fetchPriority="high"
            />
          </div>
        </div>
        <div 
          className="absolute h-[300px] w-full bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0) 100%)',}}
          aria-hidden="true"
        />
    </section>
  );
}

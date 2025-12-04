"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex md:flex-row px-[16px] gap-[12px] flex-col items-center sm:justify-between md:mt-[-57px] sm:mt-[-120px] mt-[-127px] max-w-[1360px] mx-auto text-[color:var(--color-brand-50)]">
        <div className="flex gap-[12px] sm:flex-row flex-col items-center">
            <nav className="flex gap-[12px]">
                <Link href="#" className="underline inter-medium-18">Privacy Policy</Link>
                <Link href="#" className="underline inter-medium-18">Terms and Condition</Link>
            </nav>
            <span className='inter-regular-18'>© 2025 Moneyball</span>
        </div>
            <nav className="flex gap-[12px]">
                    <Link href="#" aria-label="LinkedIn">
                        <img src="/images/socials/linkedin%201.svg" alt="LinkedIn" className='w-[24px] h-[24px]' />
                    </Link>
                    <Link href="#" aria-label="YouTube">
                        <img src="/images/socials/youtube%201.svg" alt="YouTube" className='w-[24px] h-[24px]' />
                    </Link>
                    <Link href="#" aria-label="Instagram">
                        <img src="/images/socials/instagram%201.svg" alt="Instagram" className='w-[24px] h-[24px]'/>
                    </Link>
                    <Link href="#" aria-label="Twitter">
                        <img src="/images/socials/twitter-alt%201.svg" alt="Twitter" className='w-[24px] h-[24px]' />
                    </Link>
            </nav>
        <span className='inter-regular-18 text-center'>Domain-Specific AI for Investment Bankers</span>
    </footer>
  );
}

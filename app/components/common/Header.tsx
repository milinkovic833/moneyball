import Image from "next/image";
import Link from "next/link";
import Button from "@/app/components/common/Button";

export default function Header() {
  return (
    <header className="blur-effect bg-[color:var(--color-brand-700-08)] shadow-[0_-4px_24px_0_var(--color-brand-700-08)] max-w-[1360px] flex items-center flex-col sm:flex-row gap-[8px] justify-between w-full py-[16px] px-[24px] mx-[16px] rounded-[16px] relative sm:fixed sm:top-[40px] left-1/2 transform -translate-x-1/2 z-[1000]">
      <Image src="/images/logo.svg" alt="Logo" width={141} height={40}/>
      <nav className="flex gap-[16px] inter-regular-18 text-[color:var(--color-brand-600)]">
        <Link href="#" className="hover:underline">How it Works</Link>
        <Link href="#" className="hover:underline">Features</Link>
        <Link href="#" className="hover:underline">FAQ</Link>
      </nav>
      <Button typeStyle="secondary">Schedule a Demo</Button>
    </header>
  );
}

"use client";
import Button from "@/app/components/common/Button";

export default function GiveASeat() {
  return (
    <section
      className="give-a-seat w-full sm:h-[1140px] sm:bg-cover h-[500px] pb-[60px] px-[16px] sm:px-0"
    >
        <div className="flex flex-col sm:gap-[24px] gap-[12px] sm:pt-[521px] pt-[120px] items-center">
            <h2 className="antic-slab-64 text-[color:var(--color-brand-50)] max-w-[510px]">
                Ready to give Moe a seat on your team?
            </h2>
            <p className="inter-regular-24 text-white text-center max-w-[640px]">
                Request your demo today and see how Moe Money can transform your deal-workflow
            </p>
            <div className="mx-auto">
                <Button typeStyle="primary-light">Schedule a Demo</Button>
            </div>
        </div>
    </section>
  );
}

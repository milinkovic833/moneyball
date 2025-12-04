"use client";
import { useState } from "react";

export default function FAQSection() {
    const [activeSet, setActiveSet] = useState<Set<number>>(() => new Set([0]));

    const faqs: { q: string; a: string }[] = [
      {
        q: "How long does setup take?",
        a: "Typical setup takes 4-6 weeks. You’ll have your custom agent, integrations live and first campaigns ready.",
      },
      {
        q: "Which integrations are supported?",
        a: "We support G Suite, Outlook, HubSpot, major CRMs, call-recording tools, Zapier workflows — and we’ll add more as we go.",
      },
      {
        q: "Can I customise the agent?",
        a: "Yes — choose the name, voice (gender, tone), workflow automation mix (human-in-loop or fully autonomous).",
      },
      {
        q: "Do I need a CRM already?",
        a: "No — if you already use one, Moe plugs in seamlessly. If you don’t, his platform handles the funnel and tracking.",
      },
      {
        q: "What results can I expect?",
        a: "Results vary by firm, workflow and deal-flow. Early users report ~50%+ email open-rate, ~3-4x higher meeting rates, and 10x faster follow-up times.",
      },
      {
        q: "How do you handle security & compliance?",
        a: "We use enterprise-grade security protocols. Your data remains your data. We'll walk you through during onboarding.",
      },
      {
        q: "What's the pricing?",
        a: "Pricing is customised based on your workflow size and usage. We'll walk you through in your demo.",
      },
    ];

    const toggleIndex = (i: number) => {
      setActiveSet((prev) => {
        const next = new Set(prev);
        if (next.has(i)) next.delete(i);
        else next.add(i);
        return next;
      });
    };

    return (
    <section className="rounded-[24px] max-w-[1392px] mx-auto sm:py-[80px] sm:px-0 px-[16px] py-[40px] flex flex-col gap-[32px] flex items-center"
        style={{
            border: '1px solid transparent',
            background:
            'linear-gradient(#fff,#fff) padding-box, linear-gradient(180deg, #227A76 0%, rgba(34,122,118,0.7) 25%, #FFF 100%) border-box'
        }}
    >
        <div className="flex flex-col gap-[8px] items-center">
            <span className='inter-medium-18 text-[color:var(--color-brand-950)]'>FAQ</span>
            <h2 className="antic-slab-48 antic-slab-stroke text-[color:var(--color-brand-900)] w-full max-w-[500px]">Frequently Asked Questions</h2>
        </div>
        <div className="flex flex-col max-w-[832px] w-full pt-[16px] px-[20px] rounded-[12px]"
            style={{
                border: '1px solid transparent',
                background: 'linear-gradient(#fff,#fff) padding-box, linear-gradient(180deg, #CEE6D7 72%, rgba(206,230,215,0) 100%) border-box'
            }}
        >
            {faqs.map((item, i) => {
              const isActive = activeSet.has(i);
              return (
                <div key={i} className="mb-4">
                  <div
                    className="flex justify-between cursor-pointer gap-[6px]"
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleIndex(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") toggleIndex(i);
                    }}
                  >
                    <div className="flex flex-col gap-[4px] flex-1">
                      <h3 className="antic-slab-36">{item.q}</h3>

                      <div
                        aria-hidden={!isActive}
                        style={{
                          maxHeight: isActive ? "300px" : "0px",
                          overflow: "hidden",
                          transition: "max-height 520ms ease, opacity 420ms ease",
                          opacity: isActive ? 1 : 0,
                        }}
                      >
                        <p className="inter-regular-20">{item.a}</p>
                      </div>
                    </div>
                    <img
                      src="/images/arrow-icon.svg"
                      alt="Arrow Icon"
                      height={20}
                      width={20}
                      style={{
                        transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 420ms ease",
                      }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
    </section>
  );
}

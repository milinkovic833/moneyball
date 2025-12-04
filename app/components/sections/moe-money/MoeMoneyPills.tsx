"use client";
import Pill from "@/app/components/common/Pill";

const PILL_LABELS = [
  "NDA Workflows",
  "Scheduling",
  "Outreach",
  "Investor Sourcing",
  "Deal Matching",
  "Thesis-Behaviour",
  "Check-Closing",
  "Meeting Follow-Up",
];

export default function MoeMoneyPills() {
  return (
    <div className="w-full flex justify-center md:pt-[80px] pt-[40px]">
      <div className="max-w-[900px] w-full">
        {/* Three rows: first 3, next 3, last 2 */}
        <div className="flex flex-col gap-[12px] pb-[8px]">
          {(() => {
            const COLORS = [
              "var(--color-brand-200)",
              "var(--color-brand-700)",
              "var(--color-brand-400)",
              "var(--color-brand-400)",
              "var(--color-accent-500)",
              "var(--color-brand-200)",
              "var(--color-brand-700)",
              "var(--color-brand-400)",
            ];

            const row1 = PILL_LABELS.slice(0, 3);
            const row2 = PILL_LABELS.slice(3, 6);
            const row3 = PILL_LABELS.slice(6, 8);

            return (
              <>
                <div className="flex gap-[12px] justify-center sm:flex-row flex-col items-center">
                  {row1.map((label, i) => (
                    <div key={label}>
                      <Pill text={label} showDot={true} dotColor={COLORS[i]} background="transparent" blur={true} className="w-[156px] px-[12px] py-[6px]" />
                    </div>
                  ))}
                </div>

                <div className="flex gap-[12px] justify-center sm:flex-row flex-col items-center">
                  {row2.map((label, i) => (
                    <div key={label}>
                      <Pill text={label} showDot={true} dotColor={COLORS[i + 3]} background="transparent" blur={true} className="w-[156px] px-[12px] py-[6px]" />
                    </div>
                  ))}
                </div>

                <div className="flex gap-[12px] justify-center sm:flex-row flex-col items-center">
                  {row3.map((label, i) => (
                    <div key={label}>
                      <Pill text={label} showDot={true} dotColor={COLORS[i + 6]} background="transparent" blur={true} className="w-[156px] px-[12px] py-[6px]" />
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

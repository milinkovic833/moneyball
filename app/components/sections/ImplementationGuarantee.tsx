export default function ImplementationGuarantee() {
  return (
    <div
      className="relative sm:top-[-60px] top-[-40px] bg-[#F1F5EC] rounded-[20px] flex flex-col gap-[12px] w-full max-w-[668px] mx-auto p-[24px] justify-center overflow-hidden shadow-[0_8px_20px_rgba(13,21,19,0.04)]"
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none w-[520px] h-[180px] bottom-[-50px]"
        style={{
          background:
            'radial-gradient(circle at 50% 100%, rgba(212,255,0,1) 0%, rgba(212,255,0,0.9) 8%, rgba(29,104,102,0.18) 36%, rgba(29,104,102,0) 92%)',
          filter: 'blur(28px)'
        }}
      />
      <div className="flex items-center justify-center">
        <img src="/images/guarante.svg" alt="Guarantee" />
      </div>

      <div className="flex flex-col items-center">
        <h3 className="antic-slab-36 antic-slab-stroke text-[color:var(--color-brand-800)] sm:text-start text-center">
          Implementation guarantee
        </h3>

        <p className="text-center max-w-[550px] text-[color:var(--color-brand-950)] inter-medium-18">
          If you don’t find value within 60 days of setup we’ll refund your
          implementation fee — no questions asked.
        </p>
      </div>
    </div>
  );
}

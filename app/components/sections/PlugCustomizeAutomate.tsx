"use client";
import { useEffect, useState, useRef } from "react";
import Image from 'next/image';
import stackImg from '@/public/images/plugin-customize/stack.webp';
import customizeImg from '@/public/images/plugin-customize/customize.webp';
import launchImg from '@/public/images/plugin-customize/launch.webp';

export default function PlugCustomizeAutomate() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const pausedRef = useRef(isPaused);
    const indexRef = useRef(0);

    useEffect(() => {
        pausedRef.current = isPaused;
    }, [isPaused]);

    useEffect(() => {
        let cancelled = false;
        let timeoutId: ReturnType<typeof setTimeout> | null = null;

        const tick = () => {
            if (cancelled) return;
            if (!pausedRef.current) {
                setActiveIndex(indexRef.current);
                indexRef.current = (indexRef.current + 1) % 3;
            }
            timeoutId = setTimeout(tick, 4000);
        };

        // start the loop
        indexRef.current = 0;
        tick();

        return () => {
            cancelled = true;
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, []);

        const IMAGES = [
            { src: stackImg, key: 'connect-stack' },
            { src: customizeImg, key: 'customize-agent'},
            { src: launchImg, key: 'launch-campaign'},
        ];

    return (
    <section
      className="relative bg-cover bg-center bg-no-repeat overflow-hidden w-full max-w-[1392px] mx-auto sm:pt-[80px] flex flex-col gap-[40px] rounded-[24px]"
      style={{backgroundImage: "url('/images/works-section-bg.webp')"}}
    >
       <div className="flex flex-col gap-[32px] pt-[40px] px-[40px]">
        <div className="flex flex-col gap-[4px] mx-auto items-center text-[color:var(--color-brand-50)]">
            <span className="inter-medium-18">How It Works</span>
            <h2 className="sm:text-start text-center">Plug in. Customise. Automate.</h2>
        </div>
        <div className="flex gap-[24px] sm:flex-row flex-col sm:items-start items-center" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <div className="flex flex-col gap-[12px] max-w-[413px] cursor-pointer sm:items-start items-center" onClick={() => { setActiveIndex(0); indexRef.current = 1; }} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { setActiveIndex(0); indexRef.current = 1; } }}>
                <div className="relative inline-flex items-center justify-center w-[78px] h-[48px] rounded-full"
                    style={
                        activeIndex === 0
                        ? 
                        {
                            background: 'rgba(147,202,24,0.18)',
                            border: '1.13px solid rgba(255,255,255,0.12)',
                            boxShadow: '0 0 12px 0 rgba(29,104,102,0.12)',
                            zIndex: 10,
                            transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease'
                        }
                        : { background: 'transparent', border: '1.13px solid rgba(255,255,255,0.12)', zIndex: 1, transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease' }
                    }
                >
                    <span className="absolute left-[12px] w-[9px] h-[9px] rounded-full" style={{ background: activeIndex === 0 ? 'rgba(212,255,0,1)' : '#FFFFFF', transition: 'background 0.3s ease' }} />
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transition: 'fill 0.3s ease' }}>
                        <path d="M10.5823 20.5292C9.63521 21.451 8.3633 21.9628 7.04174 21.9539C5.72017 21.9451 4.45524 21.4162 3.5206 20.4819C2.58596 19.5475 2.05678 18.2827 2.04755 16.9611C2.03833 15.6396 2.54979 14.3675 3.47129 13.4202L7.73329 9.15521L6.31829 7.74121L2.05729 12.0062C0.73956 13.3246 -0.000468632 15.1124 2.22651e-07 16.9765C0.000469077 18.8405 0.741397 20.628 2.05979 21.9457C3.37818 23.2634 5.16604 24.0034 7.03006 24.003C8.89407 24.0025 10.6816 23.2616 11.9993 21.9432L16.2613 17.6812L14.8473 16.2672L10.5823 20.5292Z" fill={activeIndex === 0 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                        <path d="M21.9431 2.06102C21.2924 1.40584 20.5182 0.886303 19.6652 0.532521C18.8122 0.178738 17.8976 -0.00225646 16.9741 2.46408e-05C16.0512 -0.00242709 15.1369 0.178103 14.2842 0.531176C13.4315 0.884249 12.6572 1.40286 12.0061 2.05702L7.73914 6.32002L9.15314 7.73502L13.4181 3.47302C13.8837 3.00467 14.4375 2.63333 15.0476 2.38048C15.6576 2.12764 16.3118 1.99833 16.9721 2.00002C17.9664 2.00035 18.9382 2.29546 19.7648 2.84802C20.5914 3.40059 21.2356 4.18582 21.616 5.10444C21.9963 6.02307 22.0958 7.03384 21.9018 8.009C21.7079 8.98416 21.2291 9.87991 20.5261 10.583L16.2641 14.845L17.6791 16.26L21.9411 12C23.2572 10.6811 23.9965 8.89413 23.9968 7.03094C23.9972 5.16775 23.2587 3.38046 21.9431 2.06102Z" fill={activeIndex === 0 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                        <path d="M14.8445 7.7414L7.74017 14.8457L9.15439 16.2599L16.2587 9.15561L14.8445 7.7414Z" fill={activeIndex === 0 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                    </svg>
                </div>
                <div className="flex flex-col gap-[8px] text-white">
                    <h3 className="antic-slab-32 sm:text-start text-center">Connect your stack</h3>
                    <p className="inter-regular-18 sm:text-start text-center">
                        Sync G Suite, Outlook, HubSpot or your CRM, call-recording tools, Zapier feeds and more.
                    </p>
                </div>
            </div>
            <div className="flex flex-col gap-[12px] max-w-[413px] cursor-pointer sm:items-start items-center" onClick={() => { setActiveIndex(1); indexRef.current = 2; }} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { setActiveIndex(1); indexRef.current = 2; } }}>
                <div className="relative inline-flex items-center justify-center w-[78px] h-[48px] rounded-full"
                    style={
                        activeIndex === 1
                        ? {
                                background: 'rgba(147,202,24,0.18)',
                                border: '1.13px solid rgba(255,255,255,0.12)',
                                boxShadow: '0 0 12px 0 rgba(29,104,102,0.12)',
                                zIndex: 10,
                                transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease'
                            }
                        : { background: 'transparent', border: '1.13px solid rgba(255,255,255,0.12)', zIndex: 1, transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease' }
                    }
                    >
                    <span className="absolute left-[12px] w-[9px] h-[9px] rounded-full" style={{ background: activeIndex === 1 ? 'rgba(212,255,0,1)' : '#FFFFFF', transition: 'background 0.3s ease' }} />
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transition: 'fill 0.3s ease' }}>
                        <path d="M17.416 11C18.2444 11 18.916 10.3284 18.916 9.5C18.916 8.67157 18.2444 8 17.416 8C16.5876 8 15.916 8.67157 15.916 9.5C15.916 10.3284 16.5876 11 17.416 11Z" fill={activeIndex === 1 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                        <path d="M12.4158 8C13.2442 8 13.9158 7.32843 13.9158 6.5C13.9158 5.67157 13.2442 5 12.4158 5C11.5873 5 10.9158 5.67157 10.9158 6.5C10.9158 7.32843 11.5873 8 12.4158 8Z" fill={activeIndex === 1 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                        <path d="M7.41614 11C8.24457 11 8.91614 10.3284 8.91614 9.5C8.91614 8.67157 8.24457 8 7.41614 8C6.58771 8 5.91614 8.67157 5.91614 9.5C5.91614 10.3284 6.58771 11 7.41614 11Z" fill={activeIndex === 1 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                        <path d="M7.41614 17C8.24457 17 8.91614 16.3284 8.91614 15.5C8.91614 14.6716 8.24457 14 7.41614 14C6.58771 14 5.91614 14.6716 5.91614 15.5C5.91614 16.3284 6.58771 17 7.41614 17Z" fill={activeIndex === 1 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                        <path d="M11.9989 24C9.60817 23.9998 7.27198 23.2854 5.28993 21.9486C3.30788 20.6117 1.77032 18.7133 0.874425 16.4968C-0.0214734 14.2803 -0.23487 11.8466 0.2616 9.50802C0.758069 7.16939 1.94177 5.03236 3.66092 3.37097C4.81573 2.24569 6.18743 1.36715 7.69255 0.788831C9.19767 0.210508 10.8047 -0.0555078 12.4159 0.00697417C15.4607 0.149087 18.3409 1.42996 20.4857 3.59571C22.6305 5.76145 23.8834 8.65399 23.9959 11.7C24.0367 13.2533 23.7734 14.7996 23.2209 16.252C23.1085 16.5479 22.9234 16.8107 22.6828 17.0164C22.4422 17.2221 22.1537 17.364 21.8439 17.429C21.529 17.4983 21.2017 17.4869 20.8925 17.3958C20.5832 17.3048 20.3019 17.1369 20.0749 16.908L19.9749 16.808C19.4742 16.3073 18.8358 15.967 18.141 15.8304C17.4463 15.6937 16.7265 15.767 16.0735 16.0408C15.4205 16.3146 14.8638 16.7765 14.4742 17.3678C14.0846 17.9591 13.8798 18.6529 13.8859 19.361L13.9259 23.877L13.0019 23.954C12.6689 23.978 12.3369 24 11.9989 24ZM11.9989 1.99997C9.34676 1.98804 6.79847 3.03016 4.91467 4.89709C3.03087 6.76401 1.96585 9.30281 1.95392 11.955C1.94198 14.6071 2.98411 17.1554 4.85103 19.0392C6.71796 20.923 9.25675 21.988 11.9089 22L11.8849 19.375C11.8804 18.636 12.0222 17.9034 12.3021 17.2194C12.582 16.5355 12.9946 15.9137 13.5159 15.39C14.5603 14.347 15.9759 13.7611 17.4519 13.7611C18.9279 13.7611 20.3436 14.347 21.3879 15.39L21.4019 15.404C21.8286 14.234 22.0304 12.9939 21.9969 11.749C21.9034 9.21152 20.8601 6.80176 19.0738 4.99724C17.2874 3.19271 14.8883 2.12511 12.3519 2.00597C12.2329 1.99997 12.1159 1.99997 11.9979 1.99997H11.9989 24Z" fill={activeIndex === 1 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                    </svg>
                </div>
                <div className="flex flex-col gap-[8px] text-white">
                    <h3 className="antic-slab-32 sm:text-start text-center">Customize your agent</h3>
                    <p className="inter-regular-18 sm:text-start text-center">
                        You can rename them, set their voice, gender, workflow scope (fully automated, human-in-loop, or hybrid), and more.                    
                    </p>
                </div>
            </div>
            <div className="flex flex-col gap-[12px] max-w-[413px] cursor-pointer sm:items-start items-center" onClick={() => { setActiveIndex(2); indexRef.current = 0; }} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { setActiveIndex(2); indexRef.current = 0; } }}>
                <div className="relative inline-flex items-center justify-center w-[78px] h-[48px] rounded-full"
                    style={
                        activeIndex === 2
                        ? {
                                background: 'rgba(147,202,24,0.18)',
                                border: '1.13px solid rgba(255,255,255,0.12)',
                                boxShadow: '0 0 12px 0 rgba(29,104,102,0.12)',
                                zIndex: 10,
                                transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease'
                            }
                        : { background: 'transparent', border: '1.13px solid rgba(255,255,255,0.12)', zIndex: 1, transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease' }
                    }
                    >
                    <span className="absolute left-[12px] w-[9px] h-[9px] rounded-full" style={{ background: activeIndex === 2 ? 'rgba(212,255,0,1)' : '#FFFFFF', transition: 'background 0.3s ease' }} />
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transition: 'fill 0.3s ease' }}>
                        <path d="M2 23.568H0V15.568C0.00185081 13.1828 0.949696 10.8958 2.63561 9.20855C4.32152 7.52132 6.60783 6.5717 8.993 6.56799L13.836 6.41399V0L23.123 9.29299C23.6854 9.85557 24.0014 10.6185 24.0014 11.414C24.0014 12.2095 23.6854 12.9724 23.123 13.535L13.838 22.828V16.414L8.993 16.568C7.13819 16.5714 5.36043 17.3102 4.04953 18.6225C2.73863 19.9347 2.00159 21.7132 2 23.568ZM9 14.568L15.842 14.414V18L21.716 12.121C21.9035 11.9335 22.0088 11.6792 22.0088 11.414C22.0088 11.1488 21.9035 10.8945 21.716 10.707L15.837 4.82799V8.41399L8.993 8.56799C7.13697 8.56958 5.35742 9.30759 4.04501 10.62C2.7326 11.9324 1.99459 13.712 1.993 15.568V17.917C2.83511 16.8709 3.90114 16.0269 5.11258 15.4473C6.32403 14.8678 7.65005 14.5673 8.993 14.568H9Z" fill={activeIndex === 2 ? 'rgba(212,255,0,1)' : '#F8FCF9'} />
                    </svg>
                </div>
                <div className="flex flex-col gap-[8px] text-white">
                    <h3 className="antic-slab-32 sm:text-start text-center">Launch your campaign</h3>
                    <p className="inter-regular-18 sm:text-start text-center">
                        Runs multi-modal outreach, matches investors to deals, tracks interaction, books meetings, sends NDAs, follows-up until checks are signed.                    
                    </p>
                </div>
            </div>
        </div>
            <div className="w-full flex justify-center">
                <div style={{ width: 1392, minWidth: 1392}}>
                    <Image
                        src={IMAGES[activeIndex].src}
                        alt={`visual-${IMAGES[activeIndex].key}`}
                        width={1392}
                        style={{ width: '100%', height: 'auto' }}
                        loading="lazy"
                    />
                </div>
            </div>
       </div>
    </section>
  );
}

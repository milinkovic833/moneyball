"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import ChoseProviderImg from '@/public/images/FeaturesSnapshots/chose-provider.webp';
import DayGuarante from '@/public/images/FeaturesSnapshots/60-day-guarantee.webp';
import CrmStyle from '@/public/images/FeaturesSnapshots/cem-style-tracking.webp';
import ConferenceOnSite from '@/public/images/FeaturesSnapshots/conference-on-site.webp';
import CustomAgentSetup from '@/public/images/FeaturesSnapshots/custom-agent-setup.webp';
import InvestorDossiers from '@/public/images/FeaturesSnapshots/investor-dossiers.webp';
import FeaturesBg from '@/public/images/FeaturesSnapshots/features-snapshots-bg.webp';
import Button from '@/app/components/common/Button';

const FEATURES = [
    {
        id: 'outreach',
        title: 'Multi-Modal Outreach',
        desc: 'Email, SMS, WhatsApp and phone. Engage investors wherever they are.',
        img: ChoseProviderImg,
    },
    {
        id: 'crm',
        title: 'CRM-style Tracking Platform',
        desc: 'Prospect, meeting, committed check. Full logs and real-time funnel view.',
        img: CrmStyle,
    },
    {
        id: 'agent',
        title: 'Custom Agent Setup',
        desc: 'Name Moe, define his workflow, choose human-in-loop levels or full automation.',
        img: CustomAgentSetup,
    },
    {
        id: 'dossiers',
        title: 'Investor Dossiers & Matching Engine',
        desc: 'Automatically build behavior profile, past deal-interest, reliability, and match them to the right opportunities.',
        img: InvestorDossiers,
    },
    {
        id: 'events',
        title: 'Conference & On-Site Coordination',
        desc: 'Last-minute scheduling, booth-meet logistics, rescheduling when the floor chaos hits.',
        img: ConferenceOnSite,
    },
    {
        id: 'guarantee',
        title: '60-Day guarantee & Implementation Support',
        desc: 'Launch without risk, with full support and fast time-to-value.',
        img: DayGuarante,
    },
];

export default function FeaturesSnapshot() {
    return (
    <section className="relative mb-[20px] max-w-[1392px] sm:px-[40px] px-[16px] sm:pt-[120px] pt-[40px] pb-[32px] flex flex-col gap-[40px] bg-[color:var(--color-brand-950)] rounded-[24px] mx-auto overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[360px] pointer-events-none z-0">
            <Image src={FeaturesBg} loading="lazy" alt="" fill style={{ objectFit: 'cover', objectPosition: 'top center' }} aria-hidden />
        </div>
        <div className="relative z-10 flex flex-col gap-[40px]">
        <div className='flex flex-col gap-[4px] items-start text-[color:var(--color-brand-50)]'>
            <span className='inter-medium-18'>Features Snapshot</span>
            <h2 className='antic-slab-48 text-start!'>Built for The Deal-Maker</h2>
        </div>
        <div className='flex gap-[24px] flex-wrap gap-[12px] justify-center'>
                {FEATURES.map((f, i) => (
                    <motion.div
                        key={f.id}
                        className='flex z-index-[10] relative flex-col pt-[12px] pb-[24px] gap-[8px] w-full max-w-[421px] items-center bg-[color:var(--color-brand-930)] rounded-[12px] overflow-hidden'
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.48, delay: i * 0.08 }}
                    >
                        <div className='rounded-[12px]'>
                            <Image loading="lazy" src={f.img} width={398} alt={f.title} />
                        </div>
                        <div className='flex flex-col gap-[8px] px-[16px]'>
                            <h3 className='antic-slab-36 text-white max-w-[346px]'>{f.title}</h3>
                            <p className='inter-regular-20 text-[color:var(--color-brand-100)]'>{f.desc}</p>
                        </div>
                    </motion.div>
                ))}
        </div>
        <div className='flex sm:gap-[40px] sm:flex-row flex-col'>
            <div className='flex flex-col gap-[4px]'>
                <span className='inter-medium-18 text-[color:var(--color-brand-50)]'>Early Access Guarantee</span>
                <h3 className='antic-slab-48 text-[color:var(--color-brand-100)] text-start!'>Your no-risk launch.</h3>
            </div>
            <p className='text-[color:var(--color-brand-50)] inter-regular-20 w-full max-w-[606px] sm:mt-[40px] mt-[12px]'>
                We back Moe’s performance with a 60-day, no-questions-asked money-back guarantee. As we’re rolling out capacity, you can join our early-access program now. Limited seats. Get ahead. Upgrade your workflow.
            </p>
            <div className='sm:mt-[40px] self-start mt-[12px] min-w-[158px] h-[56px] rounded-full flex' style={{ boxShadow: '0px 8px 44px 0px rgba(80,162,145,0.32)' }}>
                <Button typeStyle="primary-light">Schedule a Demo</Button>
            </div>
        </div>
        </div>
    </section>
  );
}

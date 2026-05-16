'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import clsx from 'clsx';

const plans = [
  {
    name: 'Retainer',
    desc: 'Ongoing monthly partnership for continuous growth and optimization.',
    features: ['Dedicated Account Manager', 'Monthly Strategy Sessions', 'Priority Development Queue', 'Continuous SEO & Content', 'AI Automation Maintenance'],
    highlighted: false,
    cta: 'Discuss Retainer'
  },
  {
    name: 'Project Based',
    desc: 'Custom solutions scaled exactly to your current immediate requirements.',
    features: ['Clear Milestone Deliverables', 'Fixed Transparent Pricing', 'Full VQA & Testing Phase', 'Post-Launch Support', 'Full IP Ownership'],
    highlighted: true,
    cta: 'Get Custom Quote'
  },
  {
    name: 'Consulting',
    desc: 'Strategic guidance and tech architecture for your internal teams.',
    features: ['Technical Audits', 'Architecture Blueprints', 'Marketing Strategy Playbooks', 'Team Training', 'Vendor Assessments'],
    highlighted: false,
    cta: 'Book Consultation'
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 px-6 overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-[#F8F9FA] to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-6"
          >
            Premium Services at <br />
            <span className="text-gradient">Startup-Friendly Rates</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#0A2540]/70 max-w-2xl mx-auto"
          >
            We believe world-class digital execution shouldn&apos;t be locked behind enterprise retainers. We build flexible models adapted to your scale.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={clsx(
                "relative p-8 rounded-3xl transition-transform duration-500 hover:-translate-y-2 flex flex-col",
                plan.highlighted 
                  ? "bg-[#0A2540] text-white shadow-2xl border border-[#0066FF]/30 scale-105 z-10" 
                  : "bg-white text-[#0A2540] border border-[#0A2540]/10 shadow-lg hover:shadow-xl"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#0066FF] to-[#00bfff] text-white text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              
              <h3 className={clsx("text-2xl font-bold mb-2", plan.highlighted ? "text-white" : "text-[#0A2540]")}>
                {plan.name}
              </h3>
              <p className={clsx("text-sm mb-8", plan.highlighted ? "text-white/70" : "text-[#0A2540]/70")}>
                {plan.desc}
              </p>

              <div className="mb-8 flex-1">
                <div className={clsx("text-sm font-bold uppercase tracking-wider mb-4", plan.highlighted ? "text-[#0066FF]" : "text-[#0A2540]/50")}>
                  What&apos;s Included
                </div>
                <ul className="flex flex-col gap-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium">
                      <Check className={clsx("w-5 h-5 shrink-0", plan.highlighted ? "text-[#0066FF]" : "text-[#0A2540]/40")} />
                      <span className={clsx(plan.highlighted ? "text-white/90" : "text-[#0A2540]/80")}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="#contact"
                className={clsx(
                  "w-full py-4 rounded-xl flex items-center justify-center font-bold text-sm transition-all",
                  plan.highlighted
                    ? "bg-[#0066FF] text-white hover:bg-[#0052cc] shadow-[0_0_20px_rgba(0,102,255,0.3)]"
                    : "bg-[#F8F9FA] text-[#0A2540] hover:bg-[#0A2540] hover:text-white border border-[#0A2540]/10"
                )}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

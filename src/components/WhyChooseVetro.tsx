import { motion } from 'motion/react';
import { Compass, Layers, ShieldCheck, Truck } from 'lucide-react';
import { VETRO_BUSINESS, WHY_VETRO_PILLARS } from '../data/vetroData';

const ICON_MAP = {
  layers: Layers,
  compass: Compass,
  truck: Truck,
  shield: ShieldCheck,
};

export function WhyChooseVetro() {
  return (
    <section
      id="why-vetro"
      aria-labelledby="why-vetro-heading"
      className="py-24 lg:py-28 bg-[#F7F4EE] border-t border-[#30251F]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14 lg:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
            The Vetro Standard
          </p>
          <h2
            id="why-vetro-heading"
            className="font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-normal leading-[1.08] text-[#30251F]"
          >
            Why Choose Vetro
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#30251F]/12">
          {WHY_VETRO_PILLARS.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.iconKey];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-8 pb-8 lg:py-10 sm:pr-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 border-b lg:border-b-0 lg:border-r last:border-r-0 border-[#30251F]/10 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-full bg-[#E8DFD3]/75 text-[#30251F] flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.4} />
                  </div>
                  <span className="text-xs tabular-nums text-[#6A5D54]/70">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif text-[26px] font-medium text-[#30251F] leading-snug mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs font-semibold tracking-[0.04em] text-[#777B62] mb-3.5">
                  {pillar.highlight}
                </p>
                <p className="text-[14px] leading-[1.7] text-[#6A5D54]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 pt-6 border-t border-[#30251F]/10 text-xs text-[#6A5D54]">
          {VETRO_BUSINESS.dispatchNote}
        </p>
      </div>
    </section>
  );
}

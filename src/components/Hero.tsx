import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { VETRO_HERO_IMAGE } from '../data/vetroData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreCollection: () => void;
  onDiscoverStory: () => void;
}

export function Hero({ onExploreCollection, onDiscoverStory }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Compositor-only subtle parallax and opacity choreography
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      aria-label="Vetro Furniture Hero"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#221A15] flex items-end"
    >
      {/* Background Editorial Photography with Entrance Zoom & Subtle Parallax */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <ResilientImage
          src={VETRO_HERO_IMAGE}
          alt="Sunlit European-inspired luxury dining and living room featuring natural oak dining table, boucle chairs, and travertine limestone flooring"
          fallbackTitle="Vetro Furniture"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Contrast Scrim for Legible Ivory Typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#221A15]/82 via-[#221A15]/38 to-[#221A15]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#221A15]/68 via-[#221A15]/25 to-transparent"
      />

      {/* Editorial Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-16 sm:pb-20 lg:pb-24"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] font-medium tracking-[0.16em] text-[#E8DFD3] mb-5"
          >
            Melbourne · European-Inspired Furniture
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.85rem,6vw,5.35rem)] font-normal leading-[1.03] tracking-[-0.015em] text-[#FFFFFF] mb-6"
          >
            Designed for Living.
            <br />
            <span className="italic font-normal text-[#F7F4EE]">Made to Belong.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-[#F7F4EE]/88 max-w-xl mb-10 font-normal"
          >
            Sculptural European silhouettes in natural white oak, Gold Jade marble, and earthy matte finishes — curated in Melbourne for residential, commercial, and hospitality spaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreCollection}
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#F7F4EE] text-[#30251F] text-[13px] font-semibold tracking-[0.06em] hover:bg-[#E8DFD3] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={onDiscoverStory}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#F7F4EE]/60 text-[#F7F4EE] text-[13px] font-medium tracking-[0.06em] hover:bg-[#F7F4EE]/12 hover:border-[#F7F4EE] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discover Our Story</span>
            </button>
          </motion.div>
        </div>

        {/* Quiet Bottom Architectural Index & Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-14 lg:mt-20 pt-6 border-t border-[#F7F4EE]/20 flex items-center justify-between text-xs text-[#E8DFD3]/85"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Vetro Trading Pty Ltd</span>
            <span aria-hidden="true">·</span>
            <span>St Kilda, Melbourne</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">Stock on hand for immediate delivery</span>
          </div>

          <button
            type="button"
            onClick={onExploreCollection}
            className="inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#F7F4EE]/85 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>New Arrivals</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

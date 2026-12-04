import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MATERIAL_ATELIER, NEW_ARRIVALS, VETRO_BUSINESS } from '../data/vetroData';
import { ResilientImage } from './ResilientImage';

interface BrandStoryProps {
  onAboutClick: () => void;
  onContactClick: () => void;
}

export function BrandStory({ onAboutClick, onContactClick }: BrandStoryProps) {
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState(0);
  const activeMaterial = MATERIAL_ATELIER[selectedMaterialIndex];
  const showroomImage = NEW_ARRIVALS[1]; // Sano Sideboard in sunlit architectural space

  return (
    <section
      id="brand-story"
      aria-labelledby="brand-story-heading"
      className="py-24 lg:py-32 bg-[#F7F4EE]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-16">
          {/* Left Column: Showroom Editorial Frame + Interactive Material Atelier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="relative flex-1 min-h-[380px] lg:min-h-[480px] overflow-hidden bg-[#E8DFD3]">
              <ResilientImage
                src={showroomImage.image}
                alt="Vetro Furniture architectural showroom pairing natural white oak cabinetry with warm limewash walls and olive foliage"
                fallbackTitle="Vetro Melbourne Showroom"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-[#F7F4EE]/94 backdrop-blur-sm px-5 py-3.5 border border-[#30251F]/10">
                <p className="text-[11px] tracking-[0.14em] text-[#777B62] mb-0.5">
                  Melbourne Showroom
                </p>
                <p className="text-xs font-medium text-[#30251F]">
                  {VETRO_BUSINESS.address}
                </p>
              </div>
            </div>

            {/* Interactive Material & Finish Swatch Bar */}
            <div className="pt-2">
              <div className="flex items-baseline justify-between mb-3">
                <p className="text-xs font-medium tracking-[0.12em] text-[#6A5D54]">
                  Tactile Material Palette
                </p>
                <p className="text-xs text-[#30251F] font-medium">
                  {activeMaterial.name} · <span className="text-[#6A5D54] font-normal">{activeMaterial.origin}</span>
                </p>
              </div>

              <div className="grid grid-cols-4 gap-3" role="tablist" aria-label="Vetro Material Finishes">
                {MATERIAL_ATELIER.map((mat, index) => {
                  const isSelected = index === selectedMaterialIndex;
                  return (
                    <button
                      key={mat.name}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedMaterialIndex(index)}
                      className={`group text-left p-2 transition-colors duration-200 border cursor-pointer ${
                        isSelected
                          ? 'border-[#30251F] bg-[#FFFFFF]'
                          : 'border-[#30251F]/10 bg-[#E8DFD3]/45 hover:border-[#30251F]/35'
                      }`}
                    >
                      <div
                        className="h-10 w-full mb-2"
                        style={{ background: mat.grain }}
                        aria-hidden="true"
                      />
                      <span className="block text-[11px] font-medium text-[#30251F] truncate">
                        {mat.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-[#6A5D54] leading-relaxed">
                {activeMaterial.note}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Editorial Brand Storytelling */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center lg:py-8"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-4">
              Our Philosophy · Vetro Trading
            </p>

            <h2
              id="brand-story-heading"
              className="font-serif text-[clamp(2.35rem,4.4vw,3.8rem)] font-normal leading-[1.06] text-[#30251F] mb-7"
            >
              Where Design Meets Everyday Living.
            </h2>

            <div className="space-y-5 text-[15px] sm:text-base leading-[1.78] text-[#6A5D54] max-w-xl mb-10">
              <p>
                Based in St Kilda, Melbourne, Vetro Furniture curates distinctive European-inspired furniture that balances architectural beauty with everyday liveability. From classic and modern-classic silhouettes to bold contemporary centrepieces, every piece is selected to endure beyond passing trends.
              </p>
              <p>
                Through direct global sourcing and thoughtful product development, we bring natural oak veneers, honed stone, natural marble, and refined matte finishes to Australia’s leading furniture retailers, interior designers, architects, and hospitality projects — combining elevated quality with accessible value.
              </p>
            </div>

            {/* Clean Architectural Credentials Strip (Hairline Dividers, Zero Box Nesting) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#30251F]/12 mb-10">
              <div>
                <p className="font-serif text-xl font-medium text-[#30251F] mb-1">European Styling</p>
                <p className="text-xs text-[#6A5D54] leading-relaxed">
                  Classic, modern-classic, and contemporary forms sourced globally.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-medium text-[#30251F] mb-1">Trade & Retail</p>
                <p className="text-xs text-[#6A5D54] leading-relaxed">
                  Trusted partner for residential, commercial, and hospitality interiors.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-medium text-[#30251F] mb-1">Local Stock</p>
                <p className="text-xs text-[#6A5D54] leading-relaxed">
                  Melbourne-held inventory ready for prompt Australian dispatch.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onAboutClick}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#30251F] text-[#F7F4EE] text-[13px] font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.7} />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#30251F]/25 text-[#30251F] text-[13px] font-medium tracking-[0.05em] hover:border-[#30251F] hover:bg-[#E8DFD3]/50 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Arrange Showroom Visit</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

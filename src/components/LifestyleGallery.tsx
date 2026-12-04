import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { NEW_ARRIVALS, type CategoryId, type Product } from '../data/vetroData';
import { ArchitecturalElevation } from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';

interface LifestyleGalleryProps {
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function LifestyleGallery({
  onSelectProduct,
  onSelectCategory,
}: LifestyleGalleryProps) {
  const riva = NEW_ARRIVALS[0];
  const florence = NEW_ARRIVALS[3];
  const jaffaCoffee = NEW_ARRIVALS[4];
  const jaffaSide = NEW_ARRIVALS[2];

  return (
    <section
      id="lifestyle"
      aria-labelledby="lifestyle-heading"
      className="py-24 lg:py-32 bg-[#EFEAE1]/75 border-t border-[#30251F]/8"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
              Editorial Lookbook · Spatial Harmony
            </p>
            <h2
              id="lifestyle-heading"
              className="font-serif text-[clamp(2.2rem,4vw,3.35rem)] font-normal leading-[1.08] text-[#30251F]"
            >
              Lifestyle & Inspiration
            </h2>
          </div>

          <p className="text-sm text-[#6A5D54] max-w-md leading-relaxed">
            Calm architectural compositions celebrating modern dining rooms, contemporary living arrangements, natural wood textures, and sunlit alfresco entertaining.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Masonry Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* Row 1 Left: Modern Dining Spaces (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 group relative aspect-[16/11] lg:aspect-auto lg:min-h-[490px] overflow-hidden bg-[#E8DFD3]"
          >
            <ResilientImage
              src={riva.image}
              alt="Modern sunlit dining room featuring the Riva Dining Table in natural white oak"
              fallbackTitle="Modern Dining Spaces"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#221A15]/78 via-[#221A15]/18 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4 text-[#F7F4EE]">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#E8DFD3]/85 mb-1.5">
                  01 · Modern Dining Spaces
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FFFFFF] leading-snug">
                  Architectural Oak for Long Gatherings
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(riva)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F7F4EE]/92 text-[#30251F] text-xs font-semibold tracking-[0.04em] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Riva</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>

          {/* Row 1 Right: Natural Wood & Stone Interiors (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 group relative aspect-[4/3] lg:aspect-auto lg:min-h-[490px] overflow-hidden bg-[#E8DFD3]"
          >
            <ResilientImage
              src={florence.image}
              alt="Natural white oak and Gold Jade marble Florence Sideboard in minimalist plaster room"
              fallbackTitle="Natural Wood & Stone Interiors"
              className="w-full h-full object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#221A15]/80 via-[#221A15]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4 text-[#F7F4EE]">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#E8DFD3]/85 mb-1.5">
                  02 · Natural Wood Interiors
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FFFFFF] leading-snug">
                  Stone & Oak Dialogue
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(florence)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F7F4EE]/92 text-[#30251F] text-xs font-semibold tracking-[0.04em] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Florence</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>

          {/* Row 2 Left: Contemporary Living Rooms (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 group relative aspect-[4/3] lg:min-h-[380px] overflow-hidden bg-[#E8DFD3]"
          >
            <ResilientImage
              src={jaffaCoffee.image}
              alt="Contemporary living room styled around the Jaffa Coffee Table in Matte Khaki"
              fallbackTitle="Contemporary Living Rooms"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#221A15]/80 via-[#221A15]/18 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-[#F7F4EE]">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#E8DFD3]/85 mb-1">
                  03 · Contemporary Living Rooms
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] leading-snug">
                  Sculptural Matte Silhouettes
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(jaffaCoffee)}
                className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.04em] text-[#F7F4EE] border-b border-[#F7F4EE]/55 pb-0.5 hover:border-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>

          {/* Row 2 Center: Designer Furniture Arrangements (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 group relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#E8DFD3]"
          >
            <ResilientImage
              src={jaffaSide.image}
              alt="Designer occasional furniture pairing Jaffa Side Table Matte Chestnut with boucle seating"
              fallbackTitle="Designer Arrangements"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#221A15]/80 via-[#221A15]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3 text-[#F7F4EE]">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#E8DFD3]/85 mb-1">
                  04 · Designer Arrangements
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] leading-snug">
                  Warm Chestnut & Boucle
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(jaffaSide)}
                className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.04em] text-[#F7F4EE] border-b border-[#F7F4EE]/55 pb-0.5 hover:border-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>

          {/* Row 2 Right: Outdoor Furniture Styling Architectural Plate (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 group relative min-h-[340px] lg:min-h-[380px] bg-[#30251F] text-[#F7F4EE] p-7 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs text-[#E8DFD3]/75">
              <span className="tracking-[0.12em]">05 · Outdoor Living</span>
              <span className="tabular-nums">VIC</span>
            </div>

            <div className="my-4 h-36 flex items-center justify-center">
              <ArchitecturalElevation
                categoryId="outdoor-furniture"
                strokeColor="#E8DFD3"
                className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div>
              <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] leading-snug mb-2">
                Alfresco & Courtyard Styling
              </h3>
              <p className="text-xs leading-relaxed text-[#E8DFD3]/80 mb-5">
                Architectural rope weaves, powder-coated frames, and outdoor dining tailored for Australian light.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('outdoor-furniture')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.05em] text-[#F7F4EE] border-b border-[#F7F4EE]/45 hover:border-white pb-0.5 transition-colors cursor-pointer"
              >
                <span>Explore Outdoor Range</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

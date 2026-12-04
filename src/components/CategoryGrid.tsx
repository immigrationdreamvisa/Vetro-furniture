import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/vetroData';
import { ArchitecturalElevation } from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';

interface CategoryGridProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="py-24 lg:py-32 bg-[#E8DFD3]/55 border-y border-[#30251F]/8"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
              Complete Portfolio · 01 — 08
            </p>
            <h2
              id="categories-heading"
              className="font-serif text-[clamp(2.2rem,4vw,3.35rem)] font-normal leading-[1.08] text-[#30251F]"
            >
              Shop by Category
            </h2>
          </div>

          <p className="text-sm text-[#6A5D54] max-w-md leading-relaxed">
            Every Vetro collection is drafted for architectural harmony — from fixed oak dining tables and synchronised extension mechanisms to sculptural outdoor lounges.
          </p>
        </motion.div>

        {/* 8-Category Architectural Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => {
            const hasPhoto = Boolean(category.featuredImage);
            const isDark = Boolean(category.darkSurface);

            return (
              <motion.button
                key={category.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: (index % 4) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectCategory(category.id)}
                className="group relative aspect-[4/5] w-full overflow-hidden text-left flex flex-col justify-between p-6 border border-[#30251F]/10 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
                style={{ backgroundColor: category.surfaceBg }}
              >
                {/* Visual Background: Authentic Product Photography (where verified) OR Studio Architectural Elevation Plate */}
                {hasPhoto && category.featuredImage ? (
                  <>
                    <div className="absolute inset-0">
                      <ResilientImage
                        src={category.featuredImage}
                        alt={category.featuredImageAlt || category.name}
                        fallbackTitle={category.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#221A15]/85 via-[#221A15]/30 to-[#221A15]/15 transition-opacity duration-300 group-hover:from-[#221A15]/90"
                    />
                  </>
                ) : (
                  <>
                    {/* Subtle Architectural Drafting Grid */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-30 pointer-events-none"
                      style={{
                        backgroundImage: isDark
                          ? 'radial-gradient(circle at 75% 22%, rgba(232,223,211,0.14), transparent 55%)'
                          : 'radial-gradient(circle at 78% 18%, rgba(255,255,255,0.75), transparent 55%)',
                      }}
                    />
                    <div className="absolute inset-x-4 top-1/2 -translate-y-[54%] h-[52%] flex items-center justify-center pointer-events-none">
                      <ArchitecturalElevation
                        categoryId={category.id}
                        strokeColor={isDark ? '#E8DFD3' : '#30251F'}
                        className="w-full h-full opacity-85 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                  </>
                )}

                {/* Top Architectural Index & Affordance */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <span
                    className={`text-xs tabular-nums tracking-[0.14em] ${
                      hasPhoto || isDark ? 'text-[#E8DFD3]/85' : 'text-[#6A5D54]'
                    }`}
                  >
                    {category.index}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-all duration-200 ${
                      hasPhoto || isDark
                        ? 'border-[#F7F4EE]/30 text-[#F7F4EE] group-hover:bg-[#F7F4EE] group-hover:text-[#30251F]'
                        : 'border-[#30251F]/18 text-[#30251F] group-hover:bg-[#30251F] group-hover:text-[#F7F4EE]'
                    }`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </span>
                </div>

                {/* Bottom Category Title & Tagline Overlay */}
                <div className="relative z-10 mt-auto">
                  <h3
                    className={`font-serif text-[26px] font-medium leading-tight mb-1.5 ${
                      hasPhoto || isDark ? 'text-[#FFFFFF]' : 'text-[#30251F]'
                    }`}
                  >
                    {category.name}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      hasPhoto || isDark ? 'text-[#E8DFD3]/88' : 'text-[#6A5D54]'
                    }`}
                  >
                    {category.tagline}
                  </p>
                  <div
                    className={`mt-3 pt-2.5 border-t text-[11px] tracking-[0.06em] flex items-center justify-between ${
                      hasPhoto || isDark
                        ? 'border-[#F7F4EE]/20 text-[#F7F4EE]/80'
                        : 'border-[#30251F]/12 text-[#777B62]'
                    }`}
                  >
                    <span>Explore Range</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

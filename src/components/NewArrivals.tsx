import { motion } from 'motion/react';
import { ArrowRight, Eye } from 'lucide-react';
import { NEW_ARRIVALS, type Product } from '../data/vetroData';
import { ResilientImage } from './ResilientImage';

interface NewArrivalsProps {
  onQuickView: (product: Product) => void;
  onExploreCatalogue: () => void;
}

export function NewArrivals({
  onQuickView,
  onExploreCatalogue,
}: NewArrivalsProps) {
  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-heading"
      className="py-24 lg:py-32 bg-[#F7F4EE]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16 pb-8 border-b border-[#30251F]/10"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
              Curated Releases · Melbourne
            </p>
            <h2
              id="new-arrivals-heading"
              className="font-serif text-[clamp(2.2rem,4vw,3.35rem)] font-normal leading-[1.08] text-[#30251F]"
            >
              New Arrivals
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-5 md:text-right">
            <p className="text-sm text-[#6A5D54] max-w-sm leading-relaxed">
              Recent additions to the Vetro catalogue — tactile white oak, natural Gold Jade marble, and matte earth finishes.
            </p>
            <button
              type="button"
              onClick={onExploreCatalogue}
              className="group inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.05em] text-[#30251F] hover:text-[#777B62] transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b border-[#30251F]/35 hover:border-[#777B62]"
            >
              <span>View All Products</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.7} />
            </button>
          </div>
        </motion.div>

        {/* Balanced 3x2 Architectural Product Grid (5 Verified Vetro New Arrivals + 1 Studio Catalogue Card) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {NEW_ARRIVALS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col bg-transparent transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Product Image Frame (Uniform 4:3 Ratio) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8DFD3] mb-5">
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  aria-label={`Inspect ${product.name}`}
                  className="block w-full h-full cursor-pointer text-left"
                >
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </button>

                {/* Refined Bottom Hover Bar (Quick View) */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#221A15]/70 via-[#221A15]/35 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-250 flex items-center">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#F7F4EE] text-[#30251F] text-xs font-semibold tracking-[0.04em] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
                    <span>Quick View</span>
                  </button>
                </div>
              </div>

              {/* Clean Unboxed Metadata (Zero-Pill Discipline) */}
              <div className="flex items-center gap-2 text-xs text-[#6A5D54] mb-2">
                <span>{product.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-[#30251F]/20 inline-block shrink-0"
                    style={{ backgroundColor: product.swatchHex }}
                    aria-hidden="true"
                  />
                  <span>{product.finish}</span>
                </span>
              </div>

              {/* Product Title */}
              <h3 className="font-serif text-[23px] font-medium text-[#30251F] leading-snug mb-2 group-hover:text-[#777B62] transition-colors">
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="text-left cursor-pointer"
                >
                  {product.name}
                </button>
              </h3>

              {/* Verified Dimensions / Material Note */}
              <p className="text-[13px] text-[#6A5D54] leading-relaxed mb-4 flex-1">
                {product.dimensionsNote}
              </p>

              {/* Baseline Action Row (Honest Enquiry Pricing + View Product) */}
              <div className="pt-3.5 border-t border-[#30251F]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#6A5D54]">{product.pricingNote}</span>
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.05em] text-[#30251F] hover:text-[#777B62] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Product</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                </button>
              </div>
            </motion.article>
          ))}

          {/* 6th Balanced Editorial Tile: Complete Vetro Trade & Retail Catalogue */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between bg-[#30251F] text-[#F7F4EE] p-8 lg:p-10 min-h-[360px]"
          >
            <div>
              <p className="text-xs tracking-[0.14em] text-[#E8DFD3]/75 mb-4">
                Vetro Catalogue · 08 Ranges
              </p>
              <h3 className="font-serif text-3xl lg:text-[34px] font-normal leading-[1.12] text-[#FFFFFF] mb-4">
                Curated for Retail, Design & Hospitality
              </h3>
              <p className="text-sm leading-relaxed text-[#E8DFD3]/82">
                Explore fixed and extension tables, sculptural sideboards, dining and occasional seating, bar stools, outdoor ranges, and workspace joinery held in Melbourne stock.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-[#F7F4EE]/15 space-y-4">
              <p className="text-xs text-[#E8DFD3]/75">
                Stock on hand for immediate delivery · 48-hour dispatch on eligible items*
              </p>
              <button
                type="button"
                onClick={onExploreCatalogue}
                className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#F7F4EE] text-[#30251F] text-xs font-semibold tracking-[0.06em] hover:bg-[#E8DFD3] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Browse All Collections</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

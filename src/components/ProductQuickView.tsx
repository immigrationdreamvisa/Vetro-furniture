import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { VETRO_BUSINESS, type Product } from '../data/vetroData';
import { ResilientImage } from './ResilientImage';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onContactWithProduct: (product: Product) => void;
}

export function ProductQuickView({
  product,
  onClose,
  onContactWithProduct,
}: ProductQuickViewProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#221A15]/68 backdrop-blur-[2px]"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F7F4EE] text-[#30251F] shadow-2xl border border-[#30251F]/12 grid grid-cols-1 lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product view"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#F7F4EE]/92 text-[#30251F] hover:bg-[#30251F] hover:text-[#F7F4EE] transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.7} />
            </button>

            {/* Left Column: High-Resolution Studio Image */}
            <div className="lg:col-span-7 bg-[#E8DFD3] flex flex-col justify-between">
              <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="px-6 py-4 bg-[#EFEAE1] border-t border-[#30251F]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6A5D54]">
                <span>{product.dimensionsNote}</span>
                <span>48-hour dispatch on eligible stock*</span>
              </div>
            </div>

            {/* Right Column: Contiguous Product Specification & Enquiry Module */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#777B62] mb-2">
                  <span>{product.categoryName}</span>
                  <span aria-hidden="true">·</span>
                  <span>New Arrival</span>
                </div>

                <h2
                  id="quickview-title"
                  className="font-serif text-3xl sm:text-[34px] font-normal leading-[1.1] text-[#30251F] mb-3 pr-8"
                >
                  {product.name}
                </h2>

                <p className="text-xs font-medium tracking-[0.04em] text-[#6A5D54] mb-5">
                  {product.pricingNote}
                </p>

                {/* Finish Swatch */}
                <div className="flex items-center gap-3 py-3.5 border-y border-[#30251F]/10 mb-5">
                  <div className="flex items-center -space-x-1">
                    <span
                      className="w-5 h-5 rounded-full border border-[#30251F]/25"
                      style={{ backgroundColor: product.swatchHex }}
                      aria-hidden="true"
                    />
                    {product.secondarySwatchHex && (
                      <span
                        className="w-5 h-5 rounded-full border border-[#30251F]/25"
                        style={{ backgroundColor: product.secondarySwatchHex }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="text-xs">
                    <span className="text-[#6A5D54]">Finish: </span>
                    <span className="font-semibold text-[#30251F]">{product.finish}</span>
                  </div>
                </div>

                <p className="text-sm leading-[1.72] text-[#6A5D54] mb-5">
                  {product.description}
                </p>

                {/* Key Details */}
                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#30251F] mb-2.5">
                    Materials & Craft
                  </p>
                  <ul className="space-y-2 text-[13px] text-[#6A5D54]">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1 h-1 rounded-full bg-[#777B62] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-7 text-xs text-[#6A5D54] leading-relaxed">
                  <span className="font-semibold text-[#30251F]">Care: </span>
                  {product.careNote}
                </div>
              </div>

              {/* Contiguous Action Area */}
              <div className="pt-5 border-t border-[#30251F]/12">
                <button
                  type="button"
                  onClick={() => onContactWithProduct(product)}
                  className="w-full h-11 px-5 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
                >
                  Request Spec Sheet & Pricing ({VETRO_BUSINESS.phone})
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

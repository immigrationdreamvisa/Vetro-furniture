import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  NEW_ARRIVALS,
  type CategoryId,
  type Product,
} from '../data/vetroData';
import { ArchitecturalElevation } from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';

/* -------------------------------------------------------------------------- */
/* SEARCH OVERLAY                                                             */
/* -------------------------------------------------------------------------- */

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function SearchOverlay({
  open,
  onClose,
  onSelectProduct,
  onSelectCategory,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!normalized) return NEW_ARRIVALS;
    return NEW_ARRIVALS.filter(
      (p) =>
        p.name.toLowerCase().includes(normalized) ||
        p.categoryName.toLowerCase().includes(normalized) ||
        p.finish.toLowerCase().includes(normalized) ||
        p.materials.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchedCategories = useMemo(() => {
    if (!normalized) return CATEGORIES;
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(normalized) ||
        c.tagline.toLowerCase().includes(normalized) ||
        c.materialsFocus.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search Vetro Furniture"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#221A15]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-[#F7F4EE] text-[#30251F] border border-[#30251F]/12 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-[#30251F]/12 bg-[#FFFFFF]">
              <Search className="w-5 h-5 text-[#777B62] shrink-0" strokeWidth={1.6} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces, finishes, or categories (e.g. Riva, Florence, Marble, Oak)..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#30251F] placeholder:text-[#6A5D54]/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[#6A5D54] hover:text-[#30251F] px-2 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#E8DFD3]/70 rounded-full cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[68vh] overflow-y-auto p-6 space-y-7">
              {/* Products */}
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#777B62] mb-3.5">
                  {normalized ? `Matching Pieces (${matchedProducts.length})` : 'New Arrivals'}
                </p>
                {matchedProducts.length === 0 ? (
                  <p className="text-sm text-[#6A5D54] py-2">
                    No direct New Arrival match for “{query}”. Explore our full categories below or contact our Melbourne showroom.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {matchedProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(product);
                        }}
                        className="group flex items-center gap-3.5 p-2.5 bg-[#FFFFFF] border border-[#30251F]/8 hover:border-[#777B62] transition-colors text-left cursor-pointer"
                      >
                        <div className="w-20 h-16 bg-[#E8DFD3] shrink-0 overflow-hidden">
                          <ResilientImage
                            src={product.image}
                            alt={product.imageAlt}
                            fallbackTitle={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-lg font-medium text-[#30251F] truncate group-hover:text-[#777B62]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#6A5D54] truncate">
                            {product.categoryName} · {product.finish}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Categories */}
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#777B62] mb-3.5">
                  Categories
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {matchedCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectCategory(cat.id);
                      }}
                      className="group p-3 bg-[#E8DFD3]/45 hover:bg-[#E8DFD3] transition-colors text-left cursor-pointer"
                    >
                      <div className="h-10 mb-2 flex items-center justify-center opacity-80">
                        <ArchitecturalElevation
                          categoryId={cat.id}
                          strokeColor="#30251F"
                          className="h-full w-auto"
                        />
                      </div>
                      <p className="text-xs font-semibold text-[#30251F] truncate">{cat.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

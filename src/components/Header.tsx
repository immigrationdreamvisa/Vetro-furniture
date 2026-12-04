import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, Search, X, ArrowRight } from 'lucide-react';
import { CATEGORIES, NEW_ARRIVALS, VETRO_BUSINESS, type CategoryId } from '../data/vetroData';
import { ArchitecturalElevation } from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';

export type PageView = 'home' | 'products' | 'about' | 'blog' | 'promotions' | 'careers' | 'contact';

interface HeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView, categoryId?: CategoryId | 'all') => void;
  onOpenSearch: () => void;
  onSelectProduct: (productId: string) => void;
}

export function Header({
  activePage,
  onNavigate,
  onOpenSearch,
  onSelectProduct,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isSolid = isScrolled || megaOpen || mobileOpen || activePage !== 'home';
  const spotlightProduct = NEW_ARRIVALS[3]; // Florence Sideboard Gold Jade Marble / Natural Oak

  const openMega = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 160);
  };

  const handleLinkClick = (page: PageView, categoryId?: CategoryId | 'all') => {
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(page, categoryId);
  };

  const navItems: { id: PageView; label: string; hasMega?: boolean }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products', hasMega: true },
    { id: 'about', label: 'About Us' },
    { id: 'blog', label: 'Blog' },
    { id: 'promotions', label: 'Promotions' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        isSolid
          ? 'bg-[#F7F4EE]/95 backdrop-blur-md text-[#30251F] border-b border-[#30251F]/10'
          : 'bg-gradient-to-b from-[#221A15]/60 via-[#221A15]/25 to-transparent text-[#F7F4EE] border-b border-transparent'
      }`}
      onMouseLeave={scheduleCloseMega}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="Vetro Furniture Home"
        >
          <img
            src="/src/assets/images/vetro-logo.png"
            alt="Vetro Furniture"
            className={`h-8 lg:h-9 w-auto object-contain transition-all duration-300 ${
              isSolid ? '' : 'brightness-0 invert'
            }`}
          />
        </button>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            if (item.hasMega) {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={openMega}
                >
                  <button
                    type="button"
                    onClick={() => handleLinkClick('products', 'all')}
                    onFocus={openMega}
                    aria-expanded={megaOpen}
                    className={`group inline-flex items-center gap-1.5 py-2 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      isSolid
                        ? isActive
                          ? 'text-[#30251F]'
                          : 'text-[#30251F]/78 hover:text-[#30251F]'
                        : 'text-[#F7F4EE]/90 hover:text-white'
                    }`}
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        className={`absolute left-0 -bottom-1 h-px w-full origin-left transition-transform duration-200 ${
                          isSolid ? 'bg-[#777B62]' : 'bg-[#F7F4EE]'
                        } ${isActive || megaOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                      />
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                onMouseEnter={() => setMegaOpen(false)}
                className={`group relative py-2 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isSolid
                    ? isActive
                      ? 'text-[#30251F]'
                      : 'text-[#30251F]/78 hover:text-[#30251F]'
                    : 'text-[#F7F4EE]/90 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-1 h-px w-full origin-left transition-transform duration-200 ${
                    isSolid ? 'bg-[#777B62]' : 'bg-[#F7F4EE]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Functional Affordance Icons (Search & Mobile Menu) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Vetro catalogue"
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer ${
              isSolid ? 'hover:bg-[#30251F]/6 text-[#30251F]' : 'hover:bg-white/12 text-[#F7F4EE]'
            }`}
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer ${
              isSolid ? 'hover:bg-[#30251F]/6 text-[#30251F]' : 'hover:bg-white/12 text-[#F7F4EE]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Products Mega-Menu (Desktop) */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden lg:block absolute inset-x-0 top-full bg-[#F7F4EE] text-[#30251F] border-t border-[#30251F]/10 shadow-[0_28px_64px_rgba(34,26,21,0.14)]"
          >
            <div className="max-w-[1440px] mx-auto px-12 py-10 grid grid-cols-12 gap-10">
              {/* 8 Category Thumbnails */}
              <div className="col-span-8">
                <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#30251F]/10">
                  <h3 className="font-serif text-xl font-medium text-[#30251F]">
                    Furniture Collections
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('products', 'all')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#777B62] hover:text-[#30251F] transition-colors cursor-pointer"
                  >
                    <span>Explore All Collections</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleLinkClick('products', category.id)}
                      className="group text-left p-2.5 rounded-sm transition-colors duration-200 hover:bg-[#E8DFD3]/70 cursor-pointer"
                    >
                      <div
                        className="aspect-[16/10] w-full mb-2.5 overflow-hidden rounded-[2px] border border-[#30251F]/8 flex items-center justify-center relative"
                        style={{ backgroundColor: category.surfaceBg }}
                      >
                        <ArchitecturalElevation
                          categoryId={category.id}
                          strokeColor={category.darkSurface ? '#F7F4EE' : '#30251F'}
                          className="w-[82%] h-[82%] transition-transform duration-300 ease-out group-hover:scale-105"
                        />
                        <span
                          className={`absolute top-1.5 left-2 text-[10px] tabular-nums tracking-[0.08em] ${
                            category.darkSurface ? 'text-[#F7F4EE]/60' : 'text-[#30251F]/45'
                          }`}
                        >
                          {category.index}
                        </span>
                      </div>
                      <p className="text-[13px] font-semibold text-[#30251F] group-hover:text-[#777B62] transition-colors truncate">
                        {category.name}
                      </p>
                      <p className="text-[11px] text-[#6A5D54] truncate mt-0.5">
                        {category.tagline}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Editorial New Arrival Spotlight */}
              <div className="col-span-4 border-l border-[#30251F]/10 pl-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#6A5D54] mb-3">
                    Featured New Arrival · Occasional Furniture
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      onSelectProduct(spotlightProduct.id);
                    }}
                    className="group block w-full text-left cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8DFD3] mb-4">
                      <ResilientImage
                        src={spotlightProduct.image}
                        alt={spotlightProduct.imageAlt}
                        fallbackTitle={spotlightProduct.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <h4 className="font-serif text-2xl font-medium text-[#30251F] group-hover:text-[#777B62] transition-colors leading-snug">
                      {spotlightProduct.name}
                    </h4>
                    <p className="text-xs text-[#6A5D54] mt-1.5 leading-relaxed">
                      200 cm high-gloss natural Gold Jade marble slab paired with sculpted natural white oak veneer.
                    </p>
                  </button>
                </div>

                <div className="pt-4 mt-4 border-t border-[#30251F]/10 flex items-center justify-between text-xs text-[#6A5D54]">
                  <span>St Kilda Showroom · VIC</span>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('contact')}
                    className="font-medium text-[#30251F] hover:text-[#777B62] transition-colors cursor-pointer"
                  >
                    Book Viewing
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#F7F4EE] text-[#30251F] border-t border-[#30251F]/10 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="px-6 py-6 flex flex-col divide-y divide-[#30251F]/10">
              {navItems.map((item) => {
                if (item.hasMega) {
                  return (
                    <div key={item.id} className="py-3">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleLinkClick('products', 'all')}
                          className="font-serif text-2xl text-[#30251F] py-1 cursor-pointer"
                        >
                          {item.label}
                        </button>
                        <button
                          type="button"
                          onClick={() => setMobileProductsExpanded((prev) => !prev)}
                          aria-label="Toggle product categories"
                          aria-expanded={mobileProductsExpanded}
                          className="w-11 h-11 inline-flex items-center justify-center text-[#30251F]"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              mobileProductsExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {mobileProductsExpanded && (
                        <div className="mt-3 grid grid-cols-2 gap-2.5 pb-2">
                          {CATEGORIES.map((category) => (
                            <button
                              key={category.id}
                              type="button"
                              onClick={() => handleLinkClick('products', category.id)}
                              className="text-left p-3 bg-[#E8DFD3]/60 hover:bg-[#E8DFD3] transition-colors text-xs font-medium text-[#30251F]"
                            >
                              <span className="block text-[10px] text-[#6A5D54] tabular-nums mb-0.5">
                                {category.index}
                              </span>
                              {category.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`py-4 text-left font-serif text-2xl transition-colors cursor-pointer ${
                      activePage === item.id ? 'text-[#777B62]' : 'text-[#30251F]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-6 pb-2 text-xs text-[#6A5D54] space-y-1.5">
                <p className="font-medium text-[#30251F]">{VETRO_BUSINESS.legalName}</p>
                <p>{VETRO_BUSINESS.address}</p>
                <p>
                  <a href={VETRO_BUSINESS.phoneHref} className="hover:text-[#30251F]">
                    {VETRO_BUSINESS.phone}
                  </a>
                  {' · '}
                  <a href={VETRO_BUSINESS.emailHref} className="hover:text-[#30251F]">
                    {VETRO_BUSINESS.email}
                  </a>
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Eye, Mail, MapPin, Phone } from 'lucide-react';
import {
  CATEGORIES,
  JOURNAL_ARTICLES,
  MATERIAL_ATELIER,
  NEW_ARRIVALS,
  VETRO_BUSINESS,
  type CategoryId,
  type JournalArticle,
  type Product,
} from '../data/vetroData';
import { ArchitecturalElevation } from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';
import { WhyChooseVetro } from './WhyChooseVetro';

/* -------------------------------------------------------------------------- */
/* PRODUCTS CATALOGUE PAGE                                                    */
/* -------------------------------------------------------------------------- */

interface ProductsPageProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onQuickView: (product: Product) => void;
  onContactRequest: (subject?: string) => void;
}

export function ProductsPage({
  selectedCategory,
  onSelectCategory,
  onQuickView,
  onContactRequest,
}: ProductsPageProps) {
  const activeCatMeta =
    selectedCategory === 'all'
      ? null
      : CATEGORIES.find((c) => c.id === selectedCategory) || null;

  const filteredProducts =
    selectedCategory === 'all'
      ? NEW_ARRIVALS
      : NEW_ARRIVALS.filter((p) => p.categoryId === selectedCategory);

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#F7F4EE] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Page Header */}
        <div className="pb-10 border-b border-[#30251F]/12 mb-10">
          <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
            Vetro Catalogue · Melbourne
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.06] text-[#30251F]">
              {activeCatMeta ? activeCatMeta.name : 'All Furniture Collections'}
            </h1>
            <p className="text-sm text-[#6A5D54] max-w-xl leading-relaxed">
              {activeCatMeta
                ? activeCatMeta.description
                : 'Explore Vetro’s European-inspired dining tables, sculptural sideboards, occasional pieces, seating, bar stools, outdoor ranges, and workspace furniture.'}
            </p>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter by furniture category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#30251F] text-[#F7F4EE]'
                : 'bg-[#E8DFD3]/70 text-[#30251F] hover:bg-[#E8DFD3]'
            }`}
          >
            All Collections
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-[#30251F] text-[#F7F4EE]'
                  : 'bg-[#E8DFD3]/70 text-[#30251F] hover:bg-[#E8DFD3]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Category Architectural Study Banner when a specific category is active */}
        {activeCatMeta && (
          <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 border border-[#30251F]/10 bg-[#EFEAE1]">
            <div
              className="lg:col-span-5 p-8 sm:p-10 flex items-center justify-center min-h-[240px]"
              style={{ backgroundColor: activeCatMeta.surfaceBg }}
            >
              <ArchitecturalElevation
                categoryId={activeCatMeta.id}
                strokeColor={activeCatMeta.darkSurface ? '#F7F4EE' : '#30251F'}
                className="w-full max-w-[300px] h-auto"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs tracking-[0.14em] text-[#777B62] mb-2">
                Collection {activeCatMeta.index} · Material Direction
              </p>
              <h2 className="font-serif text-3xl text-[#30251F] mb-3">
                {activeCatMeta.tagline}
              </h2>
              <p className="text-sm text-[#6A5D54] leading-relaxed mb-5">
                {activeCatMeta.description}
              </p>
              <p className="text-xs text-[#30251F] mb-6">
                <span className="text-[#6A5D54]">Signature Materials: </span>
                {activeCatMeta.materialsFocus}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onContactRequest(`Full ${activeCatMeta.name} Catalogue & Pricing`)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
                >
                  <span>Request Full {activeCatMeta.name} Lookbook</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Products Matching Filter */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 mb-16">
            {filteredProducts.map((product) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DFD3] mb-4">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="block w-full h-full cursor-pointer"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#221A15]/70 to-transparent opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="flex-1 py-2 bg-[#F7F4EE] text-[#30251F] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#6A5D54] mb-1.5">
                  {product.categoryName} · {product.finish}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#30251F] mb-2">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="text-left hover:text-[#777B62] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                </h3>
                <p className="text-xs text-[#6A5D54] mb-4 flex-1">{product.dimensionsNote}</p>
                <div className="pt-3 border-t border-[#30251F]/10 flex items-center justify-between text-xs">
                  <span className="text-[#6A5D54]">{product.pricingNote}</span>
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="font-semibold text-[#30251F] hover:text-[#777B62] cursor-pointer"
                  >
                    View Product →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-14 px-8 bg-[#FFFFFF] border border-[#30251F]/10 text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs tracking-[0.14em] text-[#777B62] mb-2">
              Melbourne Showroom & Trade Range
            </p>
            <h3 className="font-serif text-3xl text-[#30251F] mb-3">
              Explore {activeCatMeta?.name} with Our Team
            </h3>
            <p className="text-sm text-[#6A5D54] leading-relaxed mb-6">
              Our full {activeCatMeta?.name.toLowerCase()} portfolio is updated regularly with seasonal European releases held in Melbourne stock. Request our current specification catalogue or arrange a private viewing at 78–80 St Kilda Road.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onContactRequest(`${activeCatMeta?.name} Catalogue Enquiry`)}
                className="px-6 py-3 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
              >
                Request Range Specifications
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="px-6 py-3 border border-[#30251F]/25 text-[#30251F] text-xs font-medium hover:border-[#30251F] transition-colors cursor-pointer"
              >
                View New Arrivals
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ABOUT US PAGE                                                              */
/* -------------------------------------------------------------------------- */

export function AboutPage({ onContactClick }: { onContactClick: () => void }) {
  return (
    <div className="pt-28 lg:pt-36 bg-[#F7F4EE]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pb-20">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
            About Vetro Trading Pty Ltd
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.06] text-[#30251F] mb-6">
            Where Design Meets Everyday Living.
          </h1>
          <p className="text-base sm:text-lg leading-[1.75] text-[#6A5D54]">
            Melbourne-based Vetro Furniture brings distinctive, European-inspired contemporary furniture to Australia’s leading retail stores, interior designers, architects, and hospitality environments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-20">
          <div className="lg:col-span-7 overflow-hidden bg-[#E8DFD3] min-h-[380px]">
            <ResilientImage
              src={NEW_ARRIVALS[0].image}
              alt="Riva Dining Table Natural in European architectural dining interior"
              fallbackTitle="Vetro Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center space-y-5 text-[15px] leading-[1.8] text-[#6A5D54]">
            <h2 className="font-serif text-3xl text-[#30251F]">
              Global Curation, Local Availability
            </h2>
            <p>
              Our collections span classic, modern-classic, contemporary, and modern-contemporary aesthetics — thoughtfully developed alongside international makers to deliver exceptional material character at approachable value.
            </p>
            <p>
              From natural white oak veneers and high-gloss Gold Jade marble to grounded matte finishes, we maintain stock on hand in Australia so our retail and design partners can specify with confidence.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
              >
                <span>Connect with Our St Kilda Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Material Atelier Overview */}
        <div className="pt-14 border-t border-[#30251F]/12">
          <h2 className="font-serif text-3xl text-[#30251F] mb-8">Signature Finishes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIAL_ATELIER.map((mat) => (
              <div key={mat.name} className="bg-[#FFFFFF] border border-[#30251F]/10 p-5">
                <div className="h-24 w-full mb-4" style={{ background: mat.grain }} />
                <h3 className="font-serif text-xl font-medium text-[#30251F] mb-1">{mat.name}</h3>
                <p className="text-xs text-[#777B62] mb-2">{mat.origin}</p>
                <p className="text-xs text-[#6A5D54] leading-relaxed">{mat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <WhyChooseVetro />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BLOG / EDITORIAL JOURNAL PAGE                                              */
/* -------------------------------------------------------------------------- */

export function BlogPage() {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#F7F4EE] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {activeArticle ? (
          <article className="max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-[#777B62] hover:text-[#30251F] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Journal</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-[#6A5D54] mb-3">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal leading-[1.1] text-[#30251F] mb-8">
              {activeArticle.title}
            </h1>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8DFD3] mb-10">
              <ResilientImage
                src={activeArticle.featuredImage}
                alt={activeArticle.featuredImageAlt}
                fallbackTitle={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6 text-base leading-[1.85] text-[#30251F]/88">
              {activeArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </article>
        ) : (
          <>
            <div className="max-w-2xl mb-14 pb-8 border-b border-[#30251F]/12">
              <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
                Vetro Journal · Interior Notes
              </p>
              <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.06] text-[#30251F] mb-4">
                Design, Materiality & Trade Insights
              </h1>
              <p className="text-sm sm:text-base text-[#6A5D54] leading-relaxed">
                Perspectives on European furniture styling, natural material pairings, and seasonal collection releases from our Melbourne studio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {JOURNAL_ARTICLES.map((article) => (
                <article key={article.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#E8DFD3] mb-5 block cursor-pointer"
                  >
                    <ResilientImage
                      src={article.featuredImage}
                      alt={article.featuredImageAlt}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </button>

                  <div className="flex items-center gap-2 text-xs text-[#6A5D54] mb-2">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="font-serif text-2xl font-medium text-[#30251F] leading-snug mb-3 group-hover:text-[#777B62] transition-colors">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="text-left cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h2>

                  <p className="text-sm text-[#6A5D54] leading-relaxed mb-5 flex-1">
                    {article.excerpt}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.05em] text-[#30251F] hover:text-[#777B62] cursor-pointer self-start"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PROMOTIONS & TRADE SHOWROOM HIGHLIGHTS PAGE                                */
/* -------------------------------------------------------------------------- */

export function PromotionsPage({
  onContactRequest,
  onExploreNewArrivals,
}: {
  onContactRequest: (subject?: string) => void;
  onExploreNewArrivals: () => void;
}) {
  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#F7F4EE] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14 pb-8 border-b border-[#30251F]/12">
          <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
            Seasonal Highlights & Trade Programs
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.06] text-[#30251F] mb-4">
            Promotions & Showroom Releases
          </h1>
          <p className="text-sm sm:text-base text-[#6A5D54] leading-relaxed">
            Discover current seasonal release opportunities, trade account privileges, and private Melbourne showroom consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#30251F] text-[#F7F4EE] p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#E8DFD3]/75 mb-3">
                01 · Trade & Hospitality Partners
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] leading-tight mb-4">
                Dedicated Pricing for Interior Designers & Stockists
              </h2>
              <p className="text-sm text-[#E8DFD3]/82 leading-relaxed mb-8">
                Vetro Trading partners with retail stockists, architectural practices, and hospitality specifiers nationwide — providing tailored volume schedules, sample access, and 48-hour dispatch on eligible in-stock lines*.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onContactRequest('Trade & Hospitality Program Enquiry')}
              className="self-start inline-flex items-center gap-2 px-6 py-3.5 bg-[#F7F4EE] text-[#30251F] text-xs font-semibold tracking-[0.06em] hover:bg-[#E8DFD3] transition-colors cursor-pointer"
            >
              <span>Enquire About Trade Terms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-[#E8DFD3]/70 border border-[#30251F]/10 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#777B62] mb-3">
                02 · Current Collection Spotlight
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#30251F] leading-tight mb-4">
                Riva, Sano, Florence & Jaffa New Releases
              </h2>
              <p className="text-sm text-[#6A5D54] leading-relaxed mb-8">
                Explore our newest arrivals in Natural White Oak, Gold Jade Marble, Matte Chestnut, and Matte Khaki — available for viewing at our St Kilda Road showroom and ready for project specification.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExploreNewArrivals}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
              >
                <span>View New Arrivals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onContactRequest('Seasonal Promotion & Stock List Request')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#30251F]/25 text-[#30251F] text-xs font-medium hover:border-[#30251F] transition-colors cursor-pointer"
              >
                <span>Request Current Offers</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CONTACT & SHOWROOM PAGE                                                    */
/* -------------------------------------------------------------------------- */

export function ContactPage({ initialSubject = '' }: { initialSubject?: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#F7F4EE] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-3">
                Melbourne Showroom & Trade Desk
              </p>
              <h1 className="font-serif text-[clamp(2.5rem,4.8vw,3.9rem)] font-normal leading-[1.06] text-[#30251F] mb-5">
                Contact Vetro
              </h1>
              <p className="text-sm sm:text-base text-[#6A5D54] leading-relaxed">
                Whether enquiring about verified product pricing, specification sheets, trade accounts, or private showroom viewings, our Melbourne team is ready to assist.
              </p>
            </div>

            <div className="pt-6 border-t border-[#30251F]/12 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 mt-1 text-[#777B62] shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="font-semibold text-[#30251F]">{VETRO_BUSINESS.legalName}</p>
                  <p className="text-[#6A5D54]">{VETRO_BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-[#777B62] shrink-0" strokeWidth={1.6} />
                <a
                  href={VETRO_BUSINESS.phoneHref}
                  className="text-[#30251F] hover:text-[#777B62] transition-colors tabular-nums"
                >
                  {VETRO_BUSINESS.phone}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-[#777B62] shrink-0" strokeWidth={1.6} />
                <a
                  href={VETRO_BUSINESS.emailHref}
                  className="text-[#30251F] hover:text-[#777B62] transition-colors"
                >
                  {VETRO_BUSINESS.email}
                </a>
              </div>
            </div>

            <div className="p-6 bg-[#E8DFD3]/65 text-xs text-[#6A5D54] leading-relaxed">
              <p className="font-semibold text-[#30251F] mb-1">Dispatch & Logistics</p>
              <p>{VETRO_BUSINESS.dispatchNote}</p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#30251F]/10 p-7 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="py-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#777B62] text-[#FFFFFF] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-3xl text-[#30251F]">Thank You for Your Enquiry</h2>
                <p className="text-sm text-[#6A5D54] leading-relaxed max-w-md">
                  We have received your message{name ? `, ${name}` : ''}. A member of our St Kilda customer care team will respond promptly via email or phone.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#777B62] hover:text-[#30251F] cursor-pointer"
                >
                  <span>Send Another Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif text-3xl text-[#30251F] mb-2">Send an Enquiry</h2>
                <p className="text-xs text-[#6A5D54] mb-4">
                  Fields marked with * are required.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#30251F] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#30251F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[#30251F] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+61 ..."
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#30251F] mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Product enquiry, trade account, or showroom visit"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#30251F] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the pieces, finishes, or project requirements you are exploring..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

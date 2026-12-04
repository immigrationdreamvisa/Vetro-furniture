import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, Check, Mail, MapPin, Phone } from 'lucide-react';
import { CATEGORIES, VETRO_BUSINESS, type CategoryId } from '../data/vetroData';
import type { PageView } from './Header';

interface FooterProps {
  onNavigate: (page: PageView, categoryId?: CategoryId | 'all') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#221A15] text-[#F7F4EE]">
      {/* Top Band: Brand & Newsletter Invitation */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-14 border-b border-[#F7F4EE]/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mb-5 inline-flex items-center gap-3 cursor-pointer"
              aria-label="Vetro Furniture Home"
            >
              <img
                src="/src/assets/images/vetro-logo.png"
                alt="Vetro Furniture"
                className="h-9 sm:h-10 w-auto object-contain brightness-0 invert"
              />
            </button>
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[#E8DFD3]/80 max-w-md tracking-[0.01em]">
              Contemporary European-inspired furniture curated in Melbourne for residential, retail, interior design, and hospitality spaces across Australia.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-10">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E8DFD3]/75 mb-2">
              Journal & Seasonal Releases
            </p>
            <p className="font-serif text-2xl text-[#FFFFFF] mb-4">
              Receive New Arrival Lookbooks & Showroom Invitations
            </p>

            {subscribed ? (
              <div className="flex items-center gap-3 py-3.5 px-4 bg-[#F7F4EE]/8 border border-[#F7F4EE]/18 text-sm text-[#F7F4EE]">
                <Check className="w-4 h-4 text-[#C7B8A5] shrink-0" />
                <span>Thank you for subscribing. We look forward to sharing upcoming Vetro releases with you.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="vetro-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="vetro-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 bg-[#F7F4EE]/6 border border-[#F7F4EE]/20 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#E8DFD3]/50 focus:border-[#E8DFD3] focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F7F4EE] text-[#221A15] text-xs font-semibold tracking-[0.08em] hover:bg-[#E8DFD3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                  </button>
                </div>
                {error && <p className="text-xs text-[#E8B4A0]">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Directory Columns */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Contact & Showroom */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-serif text-lg font-medium text-[#FFFFFF] tracking-[0.04em]">
            Showroom & Enquiries
          </h3>
          <p className="text-xs tracking-[0.06em] text-[#E8DFD3]/65">
            {VETRO_BUSINESS.legalName}
          </p>
          <ul className="space-y-3 text-sm text-[#E8DFD3]/82">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 text-[#C7B8A5] shrink-0" strokeWidth={1.5} />
              <span>{VETRO_BUSINESS.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#C7B8A5] shrink-0" strokeWidth={1.5} />
              <a href={VETRO_BUSINESS.phoneHref} className="hover:text-[#FFFFFF] transition-colors tabular-nums">
                {VETRO_BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#C7B8A5] shrink-0" strokeWidth={1.5} />
              <a href={VETRO_BUSINESS.emailHref} className="hover:text-[#FFFFFF] transition-colors">
                {VETRO_BUSINESS.email}
              </a>
            </li>
          </ul>

          {/* Social Links */}
          <div className="pt-3 flex items-center gap-5 text-xs tracking-[0.06em] text-[#E8DFD3]/75">
            <a
              href="https://vetrofurniture.com.au/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-[#F7F4EE]/25">/</span>
            <a
              href="https://vetrofurniture.com.au/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Pinterest
            </a>
            <span aria-hidden="true" className="text-[#F7F4EE]/25">/</span>
            <a
              href="https://vetrofurniture.com.au/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-serif text-lg font-medium text-[#FFFFFF] tracking-[0.04em]">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm text-[#E8DFD3]/80">
            {(
              [
                ['home', 'Home'],
                ['products', 'Products'],
                ['about', 'About Us'],
                ['blog', 'Blog & Journal'],
                ['promotions', 'Promotions'],
                ['careers', 'Careers'],
                ['contact', 'Contact'],
              ] as [PageView, string][]
            ).map(([page, label]) => (
              <li key={page}>
                <button
                  type="button"
                  onClick={() => onNavigate(page)}
                  className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Categories (All 8 Official Vetro Categories) */}
        <div className="sm:col-span-2 lg:col-span-5 space-y-4">
          <h3 className="font-serif text-lg font-medium text-[#FFFFFF] tracking-[0.04em]">
            Product Categories
          </h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#E8DFD3]/80">
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <button
                  type="button"
                  onClick={() => onNavigate('products', category.id)}
                  className="hover:text-[#FFFFFF] transition-colors text-left cursor-pointer"
                >
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#F7F4EE]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFD3]/65">
          <p>© {new Date().getFullYear()} {VETRO_BUSINESS.legalName}. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span>Melbourne, Victoria, Australia</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#E8DFD3]/85 hover:text-[#FFFFFF] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

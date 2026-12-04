/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NEW_ARRIVALS, type CategoryId, type Product } from './data/vetroData';
import { Header, type PageView } from './components/Header';
import { Hero } from './components/Hero';
import { NewArrivals } from './components/NewArrivals';
import { CategoryGrid } from './components/CategoryGrid';
import { BrandStory } from './components/BrandStory';
import { LifestyleGallery } from './components/LifestyleGallery';
import { WhyChooseVetro } from './components/WhyChooseVetro';
import { Footer } from './components/Footer';
import { ProductQuickView } from './components/ProductQuickView';
import { SearchOverlay } from './components/Overlays';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  ProductsPage,
  PromotionsPage,
} from './components/SecondaryPages';
import { CareersPage } from './components/CareersPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [contactSubject, setContactSubject] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavigate = (page: PageView, categoryId?: CategoryId | 'all') => {
    setActivePage(page);
    if (categoryId) {
      setSelectedCategory(categoryId);
    } else if (page === 'products') {
      setSelectedCategory('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProductById = (productId: string) => {
    const found = NEW_ARRIVALS.find((p) => p.id === productId);
    if (found) setQuickViewProduct(found);
  };

  const handleContactWithSubject = (subject?: string) => {
    setQuickViewProduct(null);
    setContactSubject(subject || '');
    handleNavigate('contact');
  };

  const scrollToSection = (sectionId: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#30251F]">
        <Header
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onSelectProduct={handleSelectProductById}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <>
              <Hero
                onExploreCollection={() => scrollToSection('new-arrivals')}
                onDiscoverStory={() => scrollToSection('brand-story')}
              />

              <NewArrivals
                onQuickView={(product) => setQuickViewProduct(product)}
                onExploreCatalogue={() => handleNavigate('products', 'all')}
              />

              <CategoryGrid
                onSelectCategory={(categoryId) => handleNavigate('products', categoryId)}
              />

              <BrandStory
                onAboutClick={() => handleNavigate('about')}
                onContactClick={() => handleContactWithSubject('St Kilda Showroom Appointment')}
              />

              <LifestyleGallery
                onSelectProduct={(product) => setQuickViewProduct(product)}
                onSelectCategory={(categoryId) => handleNavigate('products', categoryId)}
              />

              <WhyChooseVetro />
            </>
          )}

          {activePage === 'products' && (
            <ProductsPage
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onQuickView={(product) => setQuickViewProduct(product)}
              onContactRequest={(subj) => handleContactWithSubject(subj)}
            />
          )}

          {activePage === 'about' && (
            <AboutPage onContactClick={() => handleContactWithSubject('About Vetro & Trade Enquiry')} />
          )}

          {activePage === 'blog' && <BlogPage />}

          {activePage === 'promotions' && (
            <PromotionsPage
              onContactRequest={(subj) => handleContactWithSubject(subj)}
              onExploreNewArrivals={() => handleNavigate('products', 'all')}
            />
          )}

          {activePage === 'careers' && <CareersPage />}

          {activePage === 'contact' && <ContactPage initialSubject={contactSubject} />}
        </main>

        <Footer onNavigate={handleNavigate} />

        {/* Interactive Modals */}
        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onContactWithProduct={(product) =>
            handleContactWithSubject(`Pricing & Spec Sheet: ${product.name}`)
          }
        />

        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={(product) => setQuickViewProduct(product)}
          onSelectCategory={(catId) => handleNavigate('products', catId)}
        />
      </div>
    </MotionConfig>
  );
}

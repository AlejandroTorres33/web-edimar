import { Helmet, HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Product } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { BotanicalBanner } from './components/BotanicalBanner';
import { FeaturedArrangements } from './components/FeaturedArrangements';
import { ShopPage } from './components/ShopPage';
import { ServicesPage } from './components/ServicesPage';
import { WeddingsPage } from './components/WeddingsPage';
import { EventsPage } from './components/EventsPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { FloatingContactButton } from './components/FloatingContactButton';

interface SEOProps {
  title: string;
  description: string;
}

function SEO({ title, description }: SEOProps) {
  const fullTitle = `${title} | Floristería Edimar`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}

function HomePage({ onQuickView }: { onQuickView: (p: Product) => void }) {
  return (
    <>
      <SEO
        title="Arreglos Florales y Ramos en Villavicencio"
        description="Floristería Edimar - Arreglos florales personalizados, ramos, bouquets y decoración para bodas, eventos y ocasiones especiales en Villavicencio."
      />
      <Hero />
      <CategoryGrid />
      <BotanicalBanner />
      <FeaturedArrangements onQuickView={onQuickView} limit={4} />
    </>
  );
}

function FlowersPage({ onQuickView }: { onQuickView: (p: Product) => void }) {
  return (
    <>
      <SEO
        title="Catálogo Floral - Ramos y Bouquets"
        description="Explora nuestra colección de arreglos florales, ramos casuales y bouquets artesanales elaborados con flores frescas y sostenibles."
      />
      <ShopPage onQuickView={onQuickView} initialCategory="all" />
    </>
  );
}

function AppContent() {
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [quickViewProduct, setQuickViewProduct] = React.useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-surface-dark text-body dark:text-body-dark transition-colors duration-300 font-sans selection:bg-brand/20 selection:text-brand">
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onQuickView={setQuickViewProduct} />} />
          <Route path="/flowers" element={<FlowersPage onQuickView={setQuickViewProduct} />} />
          <Route path="/services" element={
            <>
              <SEO
                title="Servicios Florales"
                description="Servicios de diseño floral personalizado para bodas, eventos corporativos, fiestas privadas y toda ocasión especial."
              />
              <ServicesPage />
            </>
          } />
          <Route path="/services/weddings" element={
            <>
              <SEO
                title="Servicio de Bodas Florales"
                description="Diseños florales personalizados para tu boda. Consultoría, arreglos, arcos de ceremonia y coordinación floral completa."
              />
              <WeddingsPage />
            </>
          } />
          <Route path="/services/events" element={
            <>
              <SEO
                title="Eventos Corporativos y Privados"
                description="Instalaciones florales impactantes para galas corporativas, lanzamientos de producto, fiestas privadas y eventos sociales."
              />
              <EventsPage />
            </>
          } />
          <Route path="/about" element={
            <>
              <SEO
                title="Nuestra Historia"
                description="Conoce a Floristería Edimar, nuestro equipo de maestros floristas y nuestra pasión por el arte floral en Villavicencio."
              />
              <AboutPage />
            </>
          } />
          <Route path="/contact" element={
            <>
              <SEO
                title="Contacto y Ubicación"
                description="Visítanos en Villavicencio o contáctanos. Dirección, horarios, teléfono y mapa de ubicación de Floristería Edimar."
              />
              <ContactPage />
            </>
          } />
        </Routes>
      </main>

      <Footer />

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(prod) => setQuickViewProduct(prod)}
      />

      <FloatingContactButton />
    </div>
  );
}

import React, { useState } from 'react';

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
}

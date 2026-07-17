import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Timeline from './components/Timeline';
import ContactForm from './components/ContactForm';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';

import { SiteSettings, PortfolioItem, Inquiry, ThemeColor, ThemeFont } from './types';
import { defaultSettings, defaultPortfolio, defaultInquiries } from './data/initialData';

export default function App() {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Load from localStorage or default
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('hompy_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('hompy_portfolio');
    return saved ? JSON.parse(saved) : defaultPortfolio;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('hompy_inquiries');
    return saved ? JSON.parse(saved) : defaultInquiries;
  });

  // Theme color maps to apply CSS Variables
  const colorMap: Record<ThemeColor, { hex: string; hover: string; rgb: string }> = {
    blue: { hex: '#3b82f6', hover: '#2563eb', rgb: '59, 130, 246' },
    indigo: { hex: '#6366f1', hover: '#4f46e5', rgb: '99, 102, 241' },
    purple: { hex: '#a855f7', hover: '#9333ea', rgb: '168, 85, 247' },
    cyan: { hex: '#06b6d4', hover: '#0891b2', rgb: '6, 182, 212' },
    rose: { hex: '#f43f5e', hover: '#e11d48', rgb: '244, 63, 94' },
    emerald: { hex: '#10b981', hover: '#059669', rgb: '16, 185, 129' }
  };

  // Inject CSS variables dynamically when settings (colors or fonts) update
  useEffect(() => {
    const colorData = colorMap[settings.primaryColor];
    if (colorData) {
      document.documentElement.style.setProperty('--primary-color', colorData.hex);
      document.documentElement.style.setProperty('--primary-color-hover', colorData.hover);
      document.documentElement.style.setProperty('--primary-color-light', `rgba(${colorData.rgb}, 0.1)`);
      document.documentElement.style.setProperty('--primary-color-rgb', colorData.rgb);
    }

    // Apply font variables onto body class list
    const fontClassMap: Record<ThemeFont, string> = {
      sans: 'font-sans',
      display: 'font-display',
      serif: 'font-serif',
      mono: 'font-mono'
    };

    // Remove all previous font classes
    Object.values(fontClassMap).forEach(cls => {
      document.body.classList.remove(cls);
    });
    // Add current selected font
    document.body.classList.add(fontClassMap[settings.fontFamily]);
  }, [settings.primaryColor, settings.fontFamily]);

  // Handle active section on scroll
  useEffect(() => {
    if (isAdmin) return;

    const handleScroll = () => {
      const sections = ['home', 'services', 'portfolio', 'process', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAdmin]);

  // Scroll logic helper
  const scrollToSection = (id: string) => {
    if (isAdmin) {
      // If clicking home/inquiry logo while in admin panel, first go to client view
      setIsAdmin(false);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // CRUD Settings
  const handleUpdateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    localStorage.setItem('hompy_settings', JSON.stringify(newSettings));
  };

  // CRUD Portfolio
  const handleAddPortfolio = (newItem: Omit<PortfolioItem, 'id'>) => {
    const portfolioId = `p-${Date.now()}`;
    const updated = [{ ...newItem, id: portfolioId }, ...portfolio];
    setPortfolio(updated);
    localStorage.setItem('hompy_portfolio', JSON.stringify(updated));
  };

  const handleUpdatePortfolio = (updatedItem: PortfolioItem) => {
    const updated = portfolio.map(item => item.id === updatedItem.id ? updatedItem : item);
    setPortfolio(updated);
    localStorage.setItem('hompy_portfolio', JSON.stringify(updated));
  };

  const handleDeletePortfolio = (id: string) => {
    const updated = portfolio.filter(item => item.id !== id);
    setPortfolio(updated);
    localStorage.setItem('hompy_portfolio', JSON.stringify(updated));
  };

  // CRUD Inquiries
  const handleAddInquiry = (newInquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
    const date = new Date();
    const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    
    const created: Inquiry = {
      ...newInquiry,
      id: `inq-${Date.now()}`,
      createdAt: formattedDate,
      status: 'pending'
    };

    const updated = [created, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('hompy_inquiries', JSON.stringify(updated));
  };

  const handleUpdateInquiryStatus = (id: string, status: Inquiry['status']) => {
    const updated = inquiries.map(inq => inq.id === id ? { ...inq, status } : inq);
    setInquiries(updated);
    localStorage.setItem('hompy_inquiries', JSON.stringify(updated));
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(inq => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem('hompy_inquiries', JSON.stringify(updated));
  };

  // Reset ALL to factory default
  const handleResetAll = () => {
    localStorage.removeItem('hompy_settings');
    localStorage.removeItem('hompy_portfolio');
    localStorage.removeItem('hompy_inquiries');
    setSettings(defaultSettings);
    setPortfolio(defaultPortfolio);
    setInquiries(defaultInquiries);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-[#f3f4f6] selection:bg-brand selection:text-white transition-all duration-300">
      
      {/* Dynamic Navbar */}
      <Navbar
        settings={settings}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />

      {/* Main Container Switcher */}
      {isAdmin ? (
        <AdminPanel
          settings={settings}
          portfolio={portfolio}
          inquiries={inquiries}
          onUpdateSettings={handleUpdateSettings}
          onAddPortfolio={handleAddPortfolio}
          onUpdatePortfolio={handleUpdatePortfolio}
          onDeletePortfolio={handleDeletePortfolio}
          onUpdateInquiryStatus={handleUpdateInquiryStatus}
          onDeleteInquiry={handleDeleteInquiry}
          onResetAll={handleResetAll}
        />
      ) : (
        <main id="main-content">
          {/* Client Pages */}
          <Hero settings={settings} scrollToSection={scrollToSection} />
          <Services />
          <Portfolio portfolioItems={portfolio} />
          <Timeline />
          <ContactForm settings={settings} onAddInquiry={handleAddInquiry} />
        </main>
      )}

      {/* Corporate footer */}
      <Footer settings={settings} setIsAdmin={setIsAdmin} />
    </div>
  );
}

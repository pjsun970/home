import React, { useState, useEffect } from 'react';
import { Menu, X, Settings, ExternalLink, ShieldCheck, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SiteSettings } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  scrollToSection: (id: string) => void;
  activeSection: string;
}

export default function Navbar({
  settings,
  isAdmin,
  setIsAdmin,
  scrollToSection,
  activeSection
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '홈', id: 'home' },
    { label: '서비스', id: 'services' },
    { label: '포트폴리오', id: 'portfolio' },
    { label: '제작절차', id: 'process' },
    { label: '견적문의', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    scrollToSection(id);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isAdmin
          ? 'bg-black/40 backdrop-blur-md border-b border-blue-900/30 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 group cursor-pointer text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-105 transition-all duration-300">
            <span className="font-display font-extrabold text-white text-base">H</span>
          </div>
          <div>
            <span className="font-display font-black text-xl tracking-wider text-white">
              {settings.brandName}
            </span>
            <span className="block text-[9px] text-gray-500 font-mono tracking-widest uppercase">
              Premium Web Agency
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {!isAdmin && (
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    activeSection === item.id
                      ? 'text-brand drop-shadow-[0_0_8px_rgba(var(--primary-color-rgb),0.5)] font-semibold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Admin Switcher */}
          <button
            id="admin-toggle-btn"
            onClick={() => setIsAdmin(!isAdmin)}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 border cursor-pointer ${
              isAdmin
                ? 'bg-brand/10 border-brand text-brand hover:bg-brand/20 shadow-lg shadow-brand/10'
                : 'bg-blue-600 hover:bg-blue-700 border-transparent text-white'
            }`}
          >
            {isAdmin ? (
              <>
                <ExternalLink size={14} />
                <span>홈페이지 보기</span>
              </>
            ) : (
              <>
                <Settings size={14} className="animate-spin-slow" />
                <span>관리자 대시보드</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center space-x-4 md:hidden">
          <button
            id="mobile-admin-toggle-btn"
            onClick={() => setIsAdmin(!isAdmin)}
            className={`p-2 rounded-xl border cursor-pointer ${
              isAdmin
                ? 'bg-brand/10 border-brand text-brand'
                : 'bg-[#121216] border-white/5 text-gray-300'
            }`}
            title={isAdmin ? "홈페이지 보기" : "관리자 대시보드"}
          >
            <Settings size={16} />
          </button>
          
          {!isAdmin && (
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-[#121216] border border-white/5 text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer (Only when not in admin mode) */}
      <AnimatePresence>
        {isOpen && !isAdmin && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0a0a0d]/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 pt-2 pb-6 space-y-4 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2.5 text-base font-medium tracking-wide border-b border-white/5 transition-all ${
                    activeSection === item.id
                      ? 'text-brand font-bold pl-2'
                      : 'text-gray-400 pl-0'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-2 flex flex-col space-y-3">
                <button
                  id="mobile-nav-contact"
                  onClick={() => handleNavClick('contact')}
                  className="flex items-center justify-center space-x-2 py-3 bg-brand hover:bg-brand-hover text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-brand/20"
                >
                  <MessageSquare size={16} />
                  <span>간편 무료 상담 신청</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Mode Bar Accent */}
      {isAdmin && (
        <div className="bg-brand py-1 px-4 text-center text-[11px] font-bold uppercase tracking-widest text-white flex items-center justify-center space-x-1.5 animate-pulse">
          <ShieldCheck size={12} />
          <span>관리자 대시보드 모드 — 변경사항이 실시간 적용됩니다</span>
        </div>
      )}
    </nav>
  );
}

import React from 'react';
import { ArrowRight, Sparkles, LayoutGrid, Monitor, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
  scrollToSection: (id: string) => void;
}

export default function Hero({ settings, scrollToSection }: HeroProps) {
  // Split title by \n to support multi-line title
  const titleLines = settings.heroTitle.split('\n');

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#020617]"
    >
      {/* Background Image with Dark Vignette overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/85 to-[#020617] z-10" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/50 to-[#020617] z-10" />
        <img
          src={settings.heroBgUrl}
          alt="HomepyEottae Hero Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 transform scale-105 transition-all duration-1000 animate-pulse-slow"
        />
      </div>

      {/* Futuristic Background Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full filter blur-[100px] pointer-events-none animate-pulse-slow z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-hover/5 rounded-full filter blur-[150px] pointer-events-none z-0" />

      {/* Grid Pattern overlay for tech aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-5" />

      {/* Content Container */}
      <div className="relative max-w-5xl mx-auto px-6 text-center z-20 flex flex-col items-center">
        {/* Upper Tag */}
        <motion.div
          id="hero-tag"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 py-2 bg-blue-600/20 rounded-full text-blue-400 text-xs font-bold tracking-tight mb-8 border border-blue-500/30 backdrop-blur-md"
        >
          <div className="flex items-center space-x-2">
            <Sparkles size={14} className="text-blue-400 animate-pulse" />
            <span className="font-display uppercase">
              KOREA PREMIER WEB AGENCY
            </span>
          </div>
        </motion.div>

        {/* Dynamic Main Title with Gradient highlight */}
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-white mb-6 leading-[1.2] sm:leading-[1.15]"
        >
          {titleLines.map((line, idx) => (
            <span key={idx} className="block">
              {idx === titleLines.length - 1 ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                  {line}.
                </span>
              ) : (
                <span>{line}</span>
              )}
            </span>
          ))}
        </motion.h1>

        {/* Dynamic Subtitle */}
        <motion.p
          id="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-slate-400 font-light max-w-2xl leading-relaxed mb-10 text-balance"
        >
          {settings.heroSubtitle}
        </motion.p>

        {/* Interactive Buttons */}
        <motion.div
          id="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-cta-btn"
            onClick={() => scrollToSection('contact')}
            className="group relative flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 w-full sm:w-auto shadow-lg shadow-blue-900/40 cursor-pointer overflow-hidden"
          >
            {/* Glossy hover effect */}
            <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-25deg] -translate-x-full group-hover:animate-[shine_0.8s_ease-in-out_1]" />
            <span>{settings.heroCtaText}</span>
            <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>

          <button
            id="hero-secondary-btn"
            onClick={() => scrollToSection('portfolio')}
            className="flex items-center justify-center space-x-2 bg-transparent hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 w-full sm:w-auto cursor-pointer"
          >
            <span>포트폴리오 구경하기</span>
          </button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          id="hero-badges"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-12 border-t border-white/5 pt-10 w-full"
        >
          <div className="flex flex-col items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white">99%</span>
            <span className="text-xs sm:text-sm text-gray-500 font-medium mt-1">고객 만족도</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white">150+</span>
            <span className="text-xs sm:text-sm text-gray-500 font-medium mt-1">완료된 프로젝트</span>
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white">1:1</span>
            <span className="text-xs sm:text-sm text-gray-500 font-medium mt-1">맞춤 전담 디렉터</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem, PortfolioCategory } from '../types';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';

interface PortfolioProps {
  portfolioItems: PortfolioItem[];
}

export default function Portfolio({ portfolioItems }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { label: '전체', value: 'all' },
    { label: '기업형', value: 'corporate' },
    { label: '쇼핑몰', value: 'commerce' },
    { label: '스타트업', value: 'startup' },
    { label: '개인 브랜딩', value: 'personal' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  const getCategoryLabel = (cat: PortfolioCategory) => {
    switch (cat) {
      case 'corporate': return '기업형';
      case 'commerce': return '쇼핑몰';
      case 'startup': return '스타트업';
      case 'personal': return '개인 브랜딩';
      default: return '';
    }
  };

  return (
    <section id="portfolio" className="relative py-24 bg-[#020617] border-t border-blue-900/30 overflow-hidden">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-display">Showcase</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white mt-3 mb-4 tracking-tight">
              디지털 예술로 승화된 결과물
            </h2>
            <div className="w-12 h-1 bg-blue-600 rounded-full mb-4" />
            <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
              성공적인 비즈니스를 이끄는 "홈피어때"의 엄선된 맞춤형 크리에이티브 포트폴리오를 확인해 보세요.
            </p>
          </div>

          {/* Categories Selector */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0 bg-slate-900/20 backdrop-blur-md p-1.5 rounded-full border border-blue-900/30 self-start md:self-auto max-w-full overflow-x-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.value}
                id={`portfolio-tab-${cat.value}`}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/10 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          id="portfolio-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                id={`portfolio-card-${item.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-slate-900/20 backdrop-blur-md border border-blue-900/30 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/20"
              >
                {/* Image Container with Hover zoom */}
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-black/40">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
                  />
                  
                  {/* Category Pill Over Image */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-blue-600/20 backdrop-blur-md border border-blue-500/30 text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
                    {getCategoryLabel(item.category)}
                  </div>

                  {/* Year Tag */}
                  <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-slate-900/50 backdrop-blur-sm border border-blue-900/30 text-[9px] text-slate-400 font-mono">
                    {item.year}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 sm:p-8 flex flex-col justify-between h-[230px] sm:h-[210px]">
                  <div>
                    <span className="text-[11px] text-slate-500 font-mono tracking-wider uppercase">
                      Client: {item.client}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5 mb-3 group-hover:text-blue-400 transition-colors duration-300 truncate">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Tags and Live link */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-blue-900/30">
                    <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                      {item.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-full text-[10px] bg-blue-950/40 text-blue-400 border border-blue-900/40 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-slate-900 text-slate-500 font-mono">
                          +{item.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <a
                      href={item.link}
                      id={`portfolio-link-${item.id}`}
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group-hover:underline cursor-pointer"
                    >
                      <span>라이브 데모</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="col-span-1 md:col-span-2 py-16 text-center bg-[#0c0c10] border border-white/5 rounded-2xl">
              <Layers size={40} className="mx-auto text-gray-600 mb-4 animate-bounce" />
              <p className="text-gray-400 font-light text-sm">해당 카테고리에 등록된 포트폴리오가 아직 없습니다.</p>
              <p className="text-gray-600 text-xs mt-1 font-mono">Admin 패널에서 새로운 포트폴리오를 작성해보세요!</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, Layers, MessageSquare, Save, Trash2, Plus, Edit, RotateCcw, 
  Palette, Type, Globe, CheckCircle2, ChevronRight, Image as ImageIcon, 
  HelpCircle, User, Star, AlertTriangle, ShieldCheck
} from 'lucide-react';
import { SiteSettings, PortfolioItem, Inquiry, ThemeColor, ThemeFont, PortfolioCategory } from '../types';

interface AdminPanelProps {
  settings: SiteSettings;
  portfolio: PortfolioItem[];
  inquiries: Inquiry[];
  onUpdateSettings: (newSettings: SiteSettings) => void;
  onAddPortfolio: (item: Omit<PortfolioItem, 'id'>) => void;
  onUpdatePortfolio: (item: PortfolioItem) => void;
  onDeletePortfolio: (id: string) => void;
  onUpdateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  onDeleteInquiry: (id: string) => void;
  onResetAll: () => void;
}

export default function AdminPanel({
  settings,
  portfolio,
  inquiries,
  onUpdateSettings,
  onAddPortfolio,
  onUpdatePortfolio,
  onDeletePortfolio,
  onUpdateInquiryStatus,
  onDeleteInquiry,
  onResetAll
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'design' | 'portfolio' | 'inquiries'>('design');
  
  // Design settings temporary state
  const [formSettings, setFormSettings] = useState<SiteSettings>({ ...settings });
  const [showSaveNotice, setShowSaveNotice] = useState(false);

  // Portfolio addition temporary state
  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(null);
  const [portfolioForm, setPortfolioForm] = useState({
    title: '',
    category: 'corporate' as PortfolioCategory,
    client: '',
    year: '2026',
    imageUrl: '',
    description: '',
    tagsString: '',
    link: '#'
  });

  // Background Presets
  const bgPresets = [
    { name: '사이버 네온 테크', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80' },
    { name: '미니멀리스트 건축', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80' },
    { name: '다크 머티리얼 기하학', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80' },
    { name: '우주 & 밤하늘 오라', url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1920&q=80' }
  ];

  // Portfolio Image Presets
  const portfolioImagePresets = [
    { name: '뷰티/코스메틱', url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80' },
    { name: '금융/테크 차트', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
    { name: '건축/디자인 인테리어', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { name: '패션/다이닝 라이프', url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80' }
  ];

  // Theme Colors preset matching hex
  const colorPresets: { id: ThemeColor; hex: string; label: string; hover: string }[] = [
    { id: 'blue', hex: '#3b82f6', label: '일렉트릭 블루', hover: '#2563eb' },
    { id: 'indigo', hex: '#6366f1', label: '오닉스 인디고', hover: '#4f46e5' },
    { id: 'purple', hex: '#a855f7', label: '사이버 퍼플', hover: '#9333ea' },
    { id: 'cyan', hex: '#06b6d4', label: '오로라 시안', hover: '#0891b2' },
    { id: 'rose', hex: '#f43f5e', label: '네온 루비 로즈', hover: '#e11d48' },
    { id: 'emerald', hex: '#10b981', label: '마이크로 에메랄드', hover: '#059669' }
  ];

  // Handle Design updates
  const handleDesignChange = (key: keyof SiteSettings, value: any) => {
    const updated = { ...formSettings, [key]: value };
    
    // Auto sync hex when preset changes
    if (key === 'primaryColor') {
      const preset = colorPresets.find(c => c.id === value);
      if (preset) {
        updated.customPrimaryHex = preset.hex;
      }
    }
    
    setFormSettings(updated);
    onUpdateSettings(updated); // Real-time reflection!
    
    setShowSaveNotice(true);
    setTimeout(() => setShowSaveNotice(false), 2500);
  };

  // Portfolio Form submit
  const handlePortfolioSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portfolioForm.title || !portfolioForm.client || !portfolioForm.imageUrl) {
      alert('필수 양식을 기입해 주세요!');
      return;
    }

    const tags = portfolioForm.tagsString
      ? portfolioForm.tagsString.split(',').map(tag => tag.trim()).filter(Boolean)
      : ['Web', 'Custom'];

    if (editingPortfolioId) {
      onUpdatePortfolio({
        id: editingPortfolioId,
        title: portfolioForm.title,
        category: portfolioForm.category,
        client: portfolioForm.client,
        year: portfolioForm.year,
        imageUrl: portfolioForm.imageUrl,
        description: portfolioForm.description,
        tags,
        link: portfolioForm.link
      });
      setEditingPortfolioId(null);
    } else {
      onAddPortfolio({
        title: portfolioForm.title,
        category: portfolioForm.category,
        client: portfolioForm.client,
        year: portfolioForm.year,
        imageUrl: portfolioForm.imageUrl,
        description: portfolioForm.description,
        tags,
        link: portfolioForm.link
      });
    }

    // Reset Form
    setPortfolioForm({
      title: '',
      category: 'corporate',
      client: '',
      year: '2026',
      imageUrl: '',
      description: '',
      tagsString: '',
      link: '#'
    });
    setIsAddingPortfolio(false);
  };

  const startEditPortfolio = (item: PortfolioItem) => {
    setPortfolioForm({
      title: item.title,
      category: item.category,
      client: item.client,
      year: item.year,
      imageUrl: item.imageUrl,
      description: item.description,
      tagsString: item.tags.join(', '),
      link: item.link
    });
    setEditingPortfolioId(item.id);
    setIsAddingPortfolio(true);
  };

  const handleResetClick = () => {
    if (confirm('모든 디자인 설정 및 포트폴리오/문의사항 데이터를 초기 리얼 상태로 원복하시겠습니까?')) {
      onResetAll();
      setFormSettings({ ...settings });
      // Reload window to reset states clearly
      window.location.reload();
    }
  };

  return (
    <div id="admin-panel-root" className="min-h-screen bg-[#030303] text-gray-200 pt-36 pb-24 px-6 relative overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-brand/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 border-b border-white/5 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-brand">
              <ShieldCheck size={18} className="animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">HompyEottae Console</span>
            </div>
            <h1 className="text-3xl font-display font-black text-white mt-1.5 tracking-tight">
              실시간 사이트 빌더 대시보드
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm font-light mt-1">
              관리자 모드입니다. 왼쪽 메뉴에서 항목을 변경하면 홈페이지 UI에 코딩 없이 실시간으로 반영됩니다.
            </p>
          </div>

          <button
            id="reset-all-btn"
            onClick={handleResetClick}
            className="mt-6 md:mt-0 flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 text-xs font-semibold tracking-wider transition-colors cursor-pointer self-start md:self-auto"
          >
            <RotateCcw size={14} />
            <span>시스템 전체 초기화</span>
          </button>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Side tabs Navigation */}
          <div className="lg:col-span-3 space-y-3 bg-[#0a0a0d] border border-white/5 p-4 rounded-2xl">
            <span className="block text-[10px] font-mono font-bold text-gray-500 tracking-widest uppercase px-3 mb-2">
              관리 카테고리
            </span>

            <button
              id="tab-design-btn"
              onClick={() => { setActiveTab('design'); setIsAddingPortfolio(false); }}
              className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'design'
                  ? 'bg-brand text-white shadow-md shadow-brand/10 font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Palette size={16} />
              <span>실시간 디자인 세팅</span>
            </button>

            <button
              id="tab-portfolio-btn"
              onClick={() => { setActiveTab('portfolio'); }}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'portfolio'
                  ? 'bg-brand text-white shadow-md shadow-brand/10 font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Layers size={16} />
                <span>포트폴리오 관리</span>
              </div>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-white font-mono">
                {portfolio.length}
              </span>
            </button>

            <button
              id="tab-inquiries-btn"
              onClick={() => { setActiveTab('inquiries'); setIsAddingPortfolio(false); }}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-brand text-white shadow-md shadow-brand/10 font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-3">
                <MessageSquare size={16} />
                <span>제작 문의 모니터링</span>
              </div>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-white font-mono">
                {inquiries.length}
              </span>
            </button>
          </div>

          {/* Right Column: Tab View panel */}
          <div className="lg:col-span-9 bg-[#0c0c10] border border-white/5 rounded-2xl p-6 sm:p-8 min-h-[500px] relative">
            
            {/* Real-time sync floating notification banner */}
            <AnimatePresence>
              {showSaveNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-4 right-4 z-20 flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold"
                >
                  <CheckCircle2 size={13} />
                  <span>실시간 UI 연동 완료!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* TAB 1: DESIGN SETTINGS */}
            {activeTab === 'design' && (
              <div id="tab-design-content" className="space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                    <Palette size={18} className="text-brand" />
                    <span>실시간 커스터마이저</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    여기서 메인 문구, 칼라, 폰트, 히어로 패턴을 실시간으로 편집하여 브랜드의 완벽한 톤앤매너를 시뮬레이션 하세요.
                  </p>
                </div>

                <div className="space-y-6 border-t border-white/5 pt-6">
                  {/* Brand & Fonts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                        웹사이트 브랜드 명
                      </label>
                      <input
                        type="text"
                        value={formSettings.brandName}
                        onChange={(e) => handleDesignChange('brandName', e.target.value)}
                        className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                        글로벌 디자인 서체 (Font)
                      </label>
                      <select
                        value={formSettings.fontFamily}
                        onChange={(e) => handleDesignChange('fontFamily', e.target.value)}
                        className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                      >
                        <option value="sans">Pretendard / Noto Sans KR (세련된 고딕 기본)</option>
                        <option value="display">Space Grotesk / Syne (크리에이티브 미래형)</option>
                        <option value="serif">Playfair Display / 명조 (우아한 세리프)</option>
                        <option value="mono">Fira Code / JetBrains Mono (기술적 고밀도 텍스트)</option>
                      </select>
                    </div>
                  </div>

                  {/* Primary Color Selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                      대표 테마 색상 (Point Accent Color)
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                      {colorPresets.map((preset) => (
                        <button
                          key={preset.id}
                          id={`color-preset-${preset.id}`}
                          onClick={() => handleDesignChange('primaryColor', preset.id)}
                          className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            formSettings.primaryColor === preset.id
                              ? 'border-brand bg-brand-light text-white'
                              : 'border-white/5 bg-[#030303] text-gray-400 hover:border-white/10'
                          }`}
                        >
                          <div
                            className="w-5 h-5 rounded-full mb-1.5 border border-white/10 shadow-inner"
                            style={{ backgroundColor: preset.hex }}
                          />
                          <span className="text-[10px] font-medium block whitespace-nowrap">
                            {preset.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hero Copy Edit */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                      히어로 섹션 헤드라인 (줄바꿈 지원)
                    </label>
                    <textarea
                      rows={3}
                      value={formSettings.heroTitle}
                      onChange={(e) => handleDesignChange('heroTitle', e.target.value)}
                      placeholder="텍스트 입력 시 줄바꿈(\n)은 엔터를 입력하세요."
                      className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-4 py-3 text-sm text-white focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                      히어로 섹션 상세 소개 (Subtitle)
                    </label>
                    <textarea
                      rows={3}
                      value={formSettings.heroSubtitle}
                      onChange={(e) => handleDesignChange('heroSubtitle', e.target.value)}
                      className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-4 py-3 text-sm text-white focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  {/* CTA Text & Background Presets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                        핵심 상담 버튼 문구 (CTA)
                      </label>
                      <input
                        type="text"
                        value={formSettings.heroCtaText}
                        onChange={(e) => handleDesignChange('heroCtaText', e.target.value)}
                        className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                        대표 히어로 배경 이미지 (Custom URL)
                      </label>
                      <input
                        type="url"
                        value={formSettings.heroBgUrl}
                        onChange={(e) => handleDesignChange('heroBgUrl', e.target.value)}
                        placeholder="고해상도 이미지 URL 입력"
                        className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-4 py-3 text-xs text-white focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  {/* Background Presets selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                      또는 엄선된 고화질 프리셋 배경 테마 선택
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {bgPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          id={`bg-preset-${idx}`}
                          onClick={() => handleDesignChange('heroBgUrl', preset.url)}
                          className={`group relative aspect-[16/9] rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                            formSettings.heroBgUrl === preset.url
                              ? 'border-brand ring-1 ring-brand'
                              : 'border-white/5'
                          }`}
                        >
                          <img
                            src={preset.url}
                            alt={preset.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                            <span className="text-[10px] font-bold text-white block truncate w-full">
                              {preset.name}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Footer Corporate Contact Details */}
                  <div className="border-t border-white/5 pt-6 space-y-4">
                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">
                      하단 푸터 및 대표 연락 정보 관리
                    </span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1.5">대표 번호</label>
                        <input
                          type="text"
                          value={formSettings.phone}
                          onChange={(e) => handleDesignChange('phone', e.target.value)}
                          className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1.5">대표 이메일</label>
                        <input
                          type="email"
                          value={formSettings.email}
                          onChange={(e) => handleDesignChange('email', e.target.value)}
                          className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1.5">본사 주소</label>
                        <input
                          type="text"
                          value={formSettings.address}
                          onChange={(e) => handleDesignChange('address', e.target.value)}
                          className="w-full bg-[#030303] border border-white/5 focus:border-brand rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PORTFOLIO MANAGER */}
            {activeTab === 'portfolio' && (
              <div id="tab-portfolio-content" className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                      <Layers size={18} className="text-brand" />
                      <span>포트폴리오 관리자</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      메인 화면의 포트폴리오를 작성, 수정, 삭제하여 사이트 쇼케이스를 직접 조율하세요.
                    </p>
                  </div>

                  {!isAddingPortfolio && (
                    <button
                      id="add-portfolio-btn"
                      onClick={() => {
                        setEditingPortfolioId(null);
                        setPortfolioForm({
                          title: '',
                          category: 'corporate',
                          client: '',
                          year: '2026',
                          imageUrl: '',
                          description: '',
                          tagsString: '',
                          link: '#'
                        });
                        setIsAddingPortfolio(true);
                      }}
                      className="flex items-center space-x-1 bg-brand hover:bg-brand-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>새 포트폴리오 작성</span>
                    </button>
                  )}
                </div>

                {/* Form to Add / Edit */}
                {isAddingPortfolio && (
                  <form onSubmit={handlePortfolioSubmit} className="bg-[#030303] border border-white/5 p-6 rounded-2xl space-y-5">
                    <h3 className="text-sm font-bold text-white border-b border-white/5 pb-2.5 flex items-center space-x-1.5">
                      <Plus size={14} className="text-brand" />
                      <span>{editingPortfolioId ? '포트폴리오 수정' : '새로운 포트폴리오 추가'}</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">포트폴리오 제목 *</label>
                        <input
                          type="text"
                          required
                          value={portfolioForm.title}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="예: 리얼 뷰티 에센셜 브랜드 사이트"
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">카테고리 *</label>
                        <select
                          value={portfolioForm.category}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, category: e.target.value as PortfolioCategory }))}
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                        >
                          <option value="corporate">기업 홍보형</option>
                          <option value="commerce">쇼핑몰/커머스</option>
                          <option value="startup">스타트업 플랫폼</option>
                          <option value="personal">개인 브랜딩</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">클라이언트 사명 *</label>
                        <input
                          type="text"
                          required
                          value={portfolioForm.client}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, client: e.target.value }))}
                          placeholder="예: (주)아우라 글로벌"
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">제작 년도</label>
                        <input
                          type="text"
                          value={portfolioForm.year}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, year: e.target.value }))}
                          placeholder="예: 2026"
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">데모 URL 링크</label>
                        <input
                          type="text"
                          value={portfolioForm.link}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, link: e.target.value }))}
                          placeholder="예: #demo-link"
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                          대표 썸네일 이미지 주소 (Custom URL)
                        </label>
                        <input
                          type="url"
                          required
                          value={portfolioForm.imageUrl}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                          placeholder="고화질 이미지 URL 입력"
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                          주요 사용 기술 태그 (쉼표로 구분)
                        </label>
                        <input
                          type="text"
                          value={portfolioForm.tagsString}
                          onChange={(e) => setPortfolioForm(prev => ({ ...prev, tagsString: e.target.value }))}
                          placeholder="예: Next.js, Shopify, Framer Motion"
                          className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Image Preset over Portfolios */}
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                        또는 프리셋 썸네일 테마 고르기
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {portfolioImagePresets.map((preset, pIdx) => (
                          <button
                            key={pIdx}
                            type="button"
                            id={`portfolio-img-preset-${pIdx}`}
                            onClick={() => setPortfolioForm(prev => ({ ...prev, imageUrl: preset.url }))}
                            className={`flex flex-col items-center p-1.5 rounded-lg border text-left cursor-pointer ${
                              portfolioForm.imageUrl === preset.url ? 'border-brand bg-brand-light' : 'border-white/5 bg-[#0a0a0d]'
                            }`}
                          >
                            <img
                              src={preset.url}
                              alt={preset.name}
                              referrerPolicy="no-referrer"
                              className="aspect-[4/3] object-cover rounded-md w-full opacity-70"
                            />
                            <span className="text-[9px] text-gray-400 font-medium block mt-1 text-center w-full truncate">
                              {preset.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 mb-1">프로젝트 상세 설명 *</label>
                      <textarea
                        required
                        rows={3}
                        value={portfolioForm.description}
                        onChange={(e) => setPortfolioForm(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="이 프로젝트의 시각적, 기술적 강점을 상세히 설명해 주세요."
                        className="w-full bg-[#0a0a0d] border border-white/5 focus:border-brand rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none resize-none leading-relaxed"
                      />
                    </div>

                    <div className="flex items-center justify-end space-x-2 border-t border-white/5 pt-4">
                      <button
                        type="button"
                        id="cancel-portfolio-btn"
                        onClick={() => {
                          setIsAddingPortfolio(false);
                          setEditingPortfolioId(null);
                        }}
                        className="px-4 py-2 bg-[#121216] hover:bg-[#1a1a24] text-xs font-semibold text-gray-400 hover:text-white rounded-xl transition-colors cursor-pointer"
                      >
                        취소
                      </button>

                      <button
                        type="submit"
                        id="submit-portfolio-btn"
                        className="flex items-center space-x-1 bg-brand hover:bg-brand-hover text-white text-xs font-bold px-5 py-2 rounded-xl transition-colors cursor-pointer shadow-lg shadow-brand/20"
                      >
                        <Save size={13} />
                        <span>{editingPortfolioId ? '수정 사항 저장' : '새 포트폴리오 등록'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Portfolios Table */}
                <div className="border border-white/5 rounded-2xl overflow-hidden bg-[#030303]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#0a0a0d] text-gray-400 font-mono text-[10px] uppercase tracking-wider border-b border-white/5">
                        <tr>
                          <th className="py-4 px-5">썸네일</th>
                          <th className="py-4 px-5">프로젝트 및 클라이언트</th>
                          <th className="py-4 px-5">분류</th>
                          <th className="py-4 px-5 text-right">관리</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {portfolio.map((item) => (
                          <tr key={item.id} id={`portfolio-row-${item.id}`} className="hover:bg-white/[0.01] transition-colors">
                            <td className="py-4 px-5">
                              <div className="w-12 h-9 rounded-md overflow-hidden bg-black/40 border border-white/10">
                                <img
                                  src={item.imageUrl}
                                  alt={item.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </td>

                            <td className="py-4 px-5">
                              <div className="font-bold text-white text-sm leading-tight truncate max-w-[250px]">
                                {item.title}
                              </div>
                              <div className="text-[10px] text-gray-500 font-mono mt-0.5">
                                Client: {item.client} | {item.year}년
                              </div>
                            </td>

                            <td className="py-4 px-5">
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-light text-brand uppercase border border-brand/10">
                                {item.category === 'corporate' ? '기업형' : 
                                 item.category === 'commerce' ? '쇼핑몰' : 
                                 item.category === 'startup' ? '스타트업' : '개인'}
                              </span>
                            </td>

                            <td className="py-4 px-5 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                id={`edit-portfolio-item-${item.id}`}
                                onClick={() => startEditPortfolio(item)}
                                className="inline-flex items-center justify-center p-1.5 rounded-lg bg-[#121216] border border-white/5 text-gray-400 hover:text-white hover:border-brand/30 transition-all cursor-pointer"
                                title="수정"
                              >
                                <Edit size={13} />
                              </button>

                              <button
                                id={`delete-portfolio-item-${item.id}`}
                                onClick={() => {
                                  if (confirm(`'${item.title}' 포트폴리오를 메인 사이트에서 영구 삭제하시겠습니까?`)) {
                                    onDeletePortfolio(item.id);
                                  }
                                }}
                                className="inline-flex items-center justify-center p-1.5 rounded-lg bg-rose-500/5 border border-rose-500/10 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all cursor-pointer"
                                title="삭제"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {portfolio.length === 0 && (
                    <div className="py-12 text-center text-gray-500">
                      <AlertTriangle size={32} className="mx-auto text-gray-600 mb-2" />
                      <p className="text-xs">등록된 포트폴리오가 단 하나도 없습니다.</p>
                      <p className="text-[10px] text-gray-600 mt-1">상단 "새 포트폴리오 작성"을 통해 생성해 보세요.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: CUSTOMER INQUIRIES */}
            {activeTab === 'inquiries' && (
              <div id="tab-inquiries-content" className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                    <MessageSquare size={18} className="text-brand" />
                    <span>상담 신청 내역 모니터링</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    홈페이지 하단 "당신의 프로젝트를 들려주세요" 폼을 통해 제출된 실제 견적 상담 내역들입니다. 실시간 동기화로 즉각 상태를 조작해보세요.
                  </p>
                </div>

                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      id={`inquiry-card-${inq.id}`}
                      className="bg-[#030303] border border-white/5 rounded-2xl p-6 hover:border-brand/20 transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Accent color bar depending on status */}
                      <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                        inq.status === 'pending' ? 'bg-amber-500' :
                        inq.status === 'contacting' ? 'bg-brand' : 'bg-emerald-500'
                      }`} />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-white text-base">{inq.name}</span>
                            <span className="text-[10px] text-gray-500 font-mono">({inq.createdAt})</span>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-400">
                            <span>연락처: <strong className="text-gray-200">{inq.phone}</strong></span>
                            <span className="hidden sm:inline text-gray-600">|</span>
                            <span>이메일: <strong className="text-gray-200">{inq.email}</strong></span>
                          </div>
                        </div>

                        {/* Status selector and Delete */}
                        <div className="flex items-center space-x-2 self-start sm:self-auto">
                          <select
                            value={inq.status}
                            onChange={(e) => onUpdateInquiryStatus(inq.id, e.target.value as Inquiry['status'])}
                            className={`text-[11px] font-bold px-3 py-1.5 rounded-lg border focus:outline-none cursor-pointer ${
                              inq.status === 'pending'
                                ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                : inq.status === 'contacting'
                                ? 'bg-brand/10 border-brand/20 text-brand'
                                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                            }`}
                          >
                            <option value="pending" className="bg-[#0c0c10] text-amber-400 font-bold">접수 완료</option>
                            <option value="contacting" className="bg-[#0c0c10] text-brand font-bold">상담 진행 중</option>
                            <option value="completed" className="bg-[#0c0c10] text-emerald-400 font-bold">계약 완료</option>
                          </select>

                          <button
                            id={`delete-inquiry-${inq.id}`}
                            onClick={() => {
                              if (confirm(`'${inq.name}' 고객님의 상담 의뢰를 영구 삭제하시겠습니까?`)) {
                                onDeleteInquiry(inq.id);
                              }
                            }}
                            className="p-2 rounded-lg bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                            title="의뢰 삭제"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {/* Summary Badges */}
                      <div className="grid grid-cols-2 gap-4 bg-[#0c0c10] border border-white/5 p-3 rounded-xl mb-4 text-[11px]">
                        <div>
                          <span className="text-gray-500 block uppercase font-mono tracking-wider text-[9px]">의뢰 목적</span>
                          <span className="font-bold text-white mt-0.5 block">{inq.purpose}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block uppercase font-mono tracking-wider text-[9px]">예정 예산</span>
                          <span className="font-bold text-brand mt-0.5 block">{inq.budget}</span>
                        </div>
                      </div>

                      {/* Detail Text content */}
                      <div>
                        <span className="text-[9px] text-gray-500 block uppercase font-mono tracking-wider mb-1">상세 의뢰 기획 내용</span>
                        <div className="bg-[#08080c] border border-white/5 rounded-xl p-4 text-xs text-gray-300 font-light leading-relaxed whitespace-pre-line">
                          {inq.details}
                        </div>
                      </div>
                    </div>
                  ))}

                  {inquiries.length === 0 && (
                    <div className="py-16 text-center text-gray-500">
                      <MessageSquare size={36} className="mx-auto text-gray-600 mb-2 animate-bounce" />
                      <p className="text-xs">아직 접수된 견적 의뢰가 없습니다.</p>
                      <p className="text-[10px] text-gray-600 mt-1">하단 메인 페이지에서 가상의 문의를 전송하여 실시간 쌓이는 로그를 확인해 보세요!</p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

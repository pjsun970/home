import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Phone, Mail, MapPin, Share2, Copy, Check, Sparkles, MessageSquare } from 'lucide-react';
import { SiteSettings, Inquiry } from '../types';

interface ContactFormProps {
  settings: SiteSettings;
  onAddInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export default function ContactForm({ settings, onAddInquiry }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    purpose: '기업 홍보',
    budget: '500만원 ~ 1,000만원',
    details: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.details) {
      alert('필수 입력 항목을 모두 작성해주세요!');
      return;
    }

    onAddInquiry(formData);
    setIsSubmitted(true);
    
    // Clear form
    setFormData({
      name: '',
      email: '',
      phone: '',
      purpose: '기업 홍보',
      budget: '500만원 ~ 1,000만원',
      details: ''
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const handleCopyLink = () => {
    const shareText = `[홈피어때] 프리미엄 맞춤형 웹사이트 제작 전문 파트너! 제작 상담 문의: ${settings.phone} / ${settings.email}`;
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const socialLinks = [
    { name: 'Kakaotalk', icon: '💬', color: 'bg-[#FEE500] text-black', label: '카카오톡 상담' },
    { name: 'Instagram', icon: '📸', color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white', label: '인스타그램' },
    { name: 'Facebook', icon: '👤', color: 'bg-[#1877F2] text-white', label: '페이스북' }
  ];

  const handleSocialClick = (name: string) => {
    alert(`[시뮬레이션] ${name} "홈피어때" 공식 계정으로 연결되거나 공유 팝업이 전송되었습니다!`);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#020617] border-t border-blue-900/30 overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute top-10 right-0 w-80 h-80 bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-display">Inquiry</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mt-3 mb-4 tracking-tight">
            당신의 프로젝트를 들려주세요
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            구상하시는 홈페이지 기획 아이디어를 적어 보내주시면, 담당 전문 디자이너가 24시간 내에 맞춤 분석 후 무료로 예상 견적과 상세 가이드를 제공해 드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Column 1: Info and Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-2xl font-display font-extrabold text-white mb-6">
                HOMPY<span className="text-blue-400">EOTTAE</span>
              </h3>
              
              <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed mb-8">
                합리적인 예산으로 최고의 감도 높은 퀄리티를 구현하는 것, 그것이 "홈피어때"의 변하지 않는 약속입니다. 고민하지 말고 지금 문을 두드리세요.
              </p>

              {/* Contact Icons */}
              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900/20 border border-blue-900/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-500 font-mono tracking-wider uppercase">대표 전화</span>
                    <a href={`tel:${settings.phone}`} className="text-base font-semibold text-white hover:text-blue-400 transition-colors">
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900/20 border border-blue-900/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-500 font-mono tracking-wider uppercase">공식 이메일</span>
                    <a href={`mailto:${settings.email}`} className="text-base font-semibold text-white hover:text-blue-400 transition-colors">
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900/20 border border-blue-900/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-500 font-mono tracking-wider uppercase">찾아오시는 길</span>
                    <span className="text-sm text-slate-300 font-light block leading-snug">
                      {settings.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Share Column */}
            <div className="border-t border-blue-900/30 pt-8">
              <span className="block text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono mb-4">
                공유 및 소셜 연동
              </span>
              
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <button
                    key={social.name}
                    id={`social-${social.name}`}
                    onClick={() => handleSocialClick(social.label)}
                    className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-transform hover:-translate-y-1 cursor-pointer ${social.color}`}
                  >
                    <span>{social.icon}</span>
                    <span>{social.label}</span>
                  </button>
                ))}

                <button
                  id="copy-link-btn"
                  onClick={handleCopyLink}
                  className="flex items-center space-x-2 px-3.5 py-2.5 rounded-full text-xs font-semibold bg-slate-900/20 hover:bg-slate-800 border border-blue-900/30 text-white transition-all hover:-translate-y-1 cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copied ? '복사 완료!' : '정보 복사'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-900/20 backdrop-blur-md border border-blue-900/30 rounded-3xl p-8 sm:p-10 relative shadow-2xl shadow-blue-900/20">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wide uppercase mb-2">
                        의뢰인 성함 / 담당자명 <span className="text-blue-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="예: 홍길동 팀장"
                        className="w-full bg-slate-950/60 border border-blue-900/30 focus:border-blue-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wide uppercase mb-2">
                        연락처 <span className="text-blue-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="예: 010-1234-5678"
                        className="w-full bg-slate-950/60 border border-blue-900/30 focus:border-blue-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 tracking-wide uppercase mb-2">
                      이메일 주소 <span className="text-blue-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="예: sample@company.com"
                      className="w-full bg-slate-950/60 border border-blue-900/30 focus:border-blue-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wide uppercase mb-2">
                        제작 희망 목적
                      </label>
                      <select
                        name="purpose"
                        value={formData.purpose}
                        onChange={handleInputChange}
                        className="w-full bg-slate-950/60 border border-blue-900/30 focus:border-blue-500 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-colors"
                      >
                        <option value="기업 홍보">기업 홍보형 웹사이트</option>
                        <option value="쇼핑몰">이커머스/쇼핑몰</option>
                        <option value="스타트업">스타트업 플랫폼/대시보드</option>
                        <option value="개인 브랜딩">개인 포트폴리오/브랜딩</option>
                        <option value="기타">기타 웹 개발 의뢰</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wide uppercase mb-2">
                        예정된 제작 예산
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full bg-slate-950/60 border border-blue-900/30 focus:border-blue-500 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-colors"
                      >
                        <option value="500만원 미만">500만원 미만</option>
                        <option value="500만원 ~ 1,000만원">500만원 ~ 1,000만원</option>
                        <option value="1,000만원 ~ 2,000만원">1,000만원 ~ 2,000만원</option>
                        <option value="2,000만원 이상">2,000만원 이상 (프리미엄 기획)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 tracking-wide uppercase mb-2">
                      의뢰 요청 상세 기획안 <span className="text-blue-400">*</span>
                    </label>
                    <textarea
                      name="details"
                      value={formData.details}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      placeholder="구현하시려는 기능 목록(예: 다국어 지원, 회원가입, PG사 카드 결제), 벤치마킹하는 레퍼런스 웹사이트 주소 등을 자세히 적어주시면 더욱 상세한 맞춤 견적서 발송에 도움이 됩니다."
                      className="w-full bg-slate-950/60 border border-blue-900/30 focus:border-blue-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-inquiry-btn"
                    className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full text-base transition-all duration-300 shadow-lg shadow-blue-900/40 cursor-pointer"
                  >
                    <Send size={16} />
                    <span>견적 및 상담 신청 보내기</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-6 text-blue-400">
                    <Sparkles size={32} className="animate-bounce" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3">상담 신청이 성공적으로 완료되었습니다!</h3>
                  <div className="w-10 h-0.5 bg-blue-600 mb-4" />
                  
                  <p className="text-slate-400 text-sm font-light max-w-md leading-relaxed mb-8">
                    의뢰해주신 내용은 실시간 상태관리를 통해 상단 <strong className="text-blue-400 font-semibold">"관리자 대시보드 (Inquiries)"</strong> 탭에 즉각 저장 및 동기화되었습니다. 우측 상단 대시보드 버튼을 눌러 제출 내역을 실시간 확인해보실 수 있습니다!
                  </p>

                  <button
                    id="back-to-form-btn"
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-full border border-blue-500/30 text-blue-400 text-xs font-semibold hover:bg-blue-600/20 transition-colors"
                  >
                    추가 문의 작성하기
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck, Github } from 'lucide-react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  setIsAdmin: (val: boolean) => void;
}

export default function Footer({ settings, setIsAdmin }: FooterProps) {
  return (
    <footer id="main-footer" className="bg-[#020617] border-t border-blue-900/30 pt-16 pb-12 text-slate-400 text-xs relative overflow-hidden">
      {/* Background ambient shade */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-40 bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-blue-900/30">
          {/* Logo & Slogan Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="font-display font-black text-white text-sm">H</span>
              </div>
              <span className="font-display font-black text-lg tracking-wider text-white">
                {settings.brandName}
              </span>
            </div>
            
            <p className="text-slate-500 font-light text-xs sm:text-sm leading-relaxed max-w-sm">
              우리는 상상을 현실로 만들어내는 크리에이티브 디지털 크래프트 맨쉽 스튜디오입니다. 트렌디한 디자인과 완성도 높은 고기능 반응형 코드로 압도적인 경쟁력을 선물합니다.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <span className="block text-[11px] font-bold text-white uppercase tracking-widest font-mono">
              Quick Navigation
            </span>
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="hover:text-blue-400 transition-colors text-xs font-light">홈으로 가기</a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors text-xs font-light">제공 서비스</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-blue-400 transition-colors text-xs font-light">웹 쇼케이스</a>
              </li>
              <li>
                <a href="#process" className="hover:text-blue-400 transition-colors text-xs font-light">6단계 제작절차</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition-colors text-xs font-light">1:1 간편 상담</a>
              </li>
            </ul>
          </div>

          {/* Contact Details sync */}
          <div className="md:col-span-4 space-y-4">
            <span className="block text-[11px] font-bold text-white uppercase tracking-widest font-mono">
              Contact & Location
            </span>

            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <Phone size={13} className="text-blue-400" />
                <a href={`tel:${settings.phone}`} className="text-xs font-light">{settings.phone}</a>
              </div>

              <div className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <Mail size={13} className="text-blue-400" />
                <a href={`mailto:${settings.email}`} className="text-xs font-light">{settings.email}</a>
              </div>

              <div className="flex items-start space-x-2 text-slate-500">
                <MapPin size={13} className="text-blue-400 mt-0.5 shrink-0" />
                <span className="text-xs font-light leading-snug">{settings.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer copyright & Admin panel entry */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© 2026 {settings.brandName}. All Rights Reserved.</span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <span className="text-slate-600 font-light">사업자등록번호 120-00-00000 | 통신판매업 제 2026-서울강남-0000호</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              id="footer-admin-btn"
              onClick={() => {
                setIsAdmin(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-1 px-4 py-2 rounded-full bg-slate-900/20 hover:bg-blue-600/20 border border-blue-900/30 hover:border-blue-500/30 text-slate-400 hover:text-blue-400 transition-all text-[11px] font-bold tracking-wider cursor-pointer"
            >
              <ShieldCheck size={11} />
              <span>관리자 로그인</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

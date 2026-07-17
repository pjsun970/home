import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, FileText, Palette, Code2, ShieldAlert, Rocket } from 'lucide-react';

export default function Timeline() {
  const steps = [
    {
      num: '01',
      icon: <MessageSquare className="w-5 h-5 text-brand" />,
      title: '무료 견적 상담 & 접수',
      desc: '의뢰하고자 하는 홈페이지의 목적, 예산 범위, 필요 기능을 토대로 온라인 상담 신청을 접수하고 일차 유선/미팅 상담을 진행합니다.'
    },
    {
      num: '02',
      icon: <FileText className="w-5 h-5 text-brand" />,
      title: '스토리보드 및 상세 기획',
      desc: '고객사의 비즈니스에 밀착 분석하여 최적의 메뉴 구조도(IA)와 와이어프레임스, 화면별 상세 스토리보드를 작성해 방향성을 일치시킵니다.'
    },
    {
      num: '03',
      icon: <Palette className="w-5 h-5 text-brand" />,
      title: 'UI/UX 독점 크리에이티브 디자인',
      desc: '최신 트렌드를 반영하여 모바일과 데스크톱 모두에서 시선을 사로잡는 프리미엄 시각 비주얼 시안을 설계하고 메인 아이덴티티를 확립합니다.'
    },
    {
      num: '04',
      icon: <Code2 className="w-5 h-5 text-brand" />,
      title: '퍼블리싱 & 풀 스택 개발',
      desc: '확정된 디자인 시안을 바탕으로 고화질 고속 반응형 웹 코딩 및 견고한 백엔드/관리자 대시보드 로직을 하드 코딩하여 구현합니다.'
    },
    {
      num: '05',
      icon: <ShieldAlert className="w-5 h-5 text-brand" />,
      title: '엄격한 QA 및 피드백 검수',
      desc: '크로스 브라우징, 모바일 해상도 기기별 최적화, 스피드 최적화 및 보안 검수를 철저히 수행한 뒤 세부 사항을 수정 보완합니다.'
    },
    {
      num: '06',
      icon: <Rocket className="w-5 h-5 text-brand" />,
      title: '도메인 연결 및 성공적인 런칭',
      desc: '서버 셋팅, SEO 최적화 등록 및 소스 이전을 마친 후 웹사이트를 실 오픈하며, 향후 원활한 사용을 위한 1:1 매뉴얼 가이드를 제공합니다.'
    }
  ];

  return (
    <section id="process" className="relative py-24 bg-[#020617] border-t border-blue-900/30 overflow-hidden">
      {/* Background neon orb */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-display">Development Process</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mt-3 mb-4 tracking-tight">
            체계적이고 투명한 6단계 프로세스
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            "홈피어때"는 주먹구구식 제작을 거부합니다. 기획부터 사후 관리까지 디자이너와 개발자가 1:1로 매끄럽게 협업하여 최고 수준의 아웃풋을 약속합니다.
          </p>
        </div>

        {/* Timeline Line Grid */}
        <div className="relative border-l border-blue-900/20 md:border-l-0 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-16 md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:-translate-x-1/2 md:before:w-[1px] md:before:bg-blue-900/20">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                id={`timeline-step-${index}`}
                initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative pl-8 md:pl-0 mb-12 md:mb-0 md:w-full flex flex-col ${
                  isEven ? 'md:items-end md:text-right md:pr-12' : 'md:items-start md:text-left md:pl-12'
                }`}
              >
                {/* Connector Dot */}
                <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-slate-950 border border-blue-500 flex items-center justify-center z-10 md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 shadow-lg shadow-blue-900/40">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                </div>

                {/* Box wrapper */}
                <div className="max-w-md bg-slate-900/20 backdrop-blur-md border border-blue-900/30 hover:border-blue-500/30 p-6 rounded-2xl transition-all duration-300">
                  {/* Title Bar */}
                  <div className={`flex items-center space-x-3 mb-4 ${
                    isEven ? 'md:flex-row-reverse md:space-x-reverse' : 'flex-row'
                  }`}>
                    <div className="w-9 h-9 rounded-xl bg-blue-600/20 flex items-center justify-center shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-blue-400">STEP {step.num}</span>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-none mt-0.5">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  {/* Desc */}
                  <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

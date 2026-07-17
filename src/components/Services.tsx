import React from 'react';
import { Layers, Cpu, Compass, ShoppingBag, Eye, Lock, Globe, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const services = [
    {
      icon: <Compass className="text-brand w-6 h-6" />,
      title: '기획 & UI/UX 디자인',
      description: '단순히 보기 좋은 디자인을 넘어, 브랜드 가치를 담은 탄탄한 기획과 고객 여정을 정밀히 분석한 최적의 사용자 경험(UX)을 도출합니다.'
    },
    {
      icon: <Cpu className="text-brand w-6 h-6" />,
      title: '크리에이티브 인터랙티브 개발',
      description: '사용자의 스크롤과 마우스 인터랙션에 우아하게 반응하여 몰입감을 선호하는 고급 브랜드용 특화 애니메이션 코딩을 선사합니다.'
    },
    {
      icon: <Globe className="text-brand w-6 h-6" />,
      title: '하이브리드 반응형 웹사이트',
      description: '모바일 스마트폰, 태블릿, 와이드 모니터 등 그 어떤 해상도에서도 픽셀 한 단위의 흐트러짐 없이 반응하는 완벽한 레이아웃을 구현합니다.'
    },
    {
      icon: <ShoppingBag className="text-brand w-6 h-6" />,
      title: '프리미엄 커머스 솔루션',
      description: '쇼피파이, 아임웹 등 다양한 커머스 빌더와의 매끄러운 연동뿐만 아니라, 맞춤 설계된 고성능 이커머스 장바구니/결제 환경을 독자 구축합니다.'
    },
    {
      icon: <Eye className="text-brand w-6 h-6" />,
      title: '시맨틱 SEO 검색 최적화',
      description: '네이버, 구글 검색 결과 최상단에 사이트가 매끄럽게 노출될 수 있도록 메타 태그 최적화, 경량 코드화 및 완벽한 시맨틱 구조를 설계합니다.'
    },
    {
      icon: <Lock className="text-brand w-6 h-6" />,
      title: '사용자 친화 어드민 패널',
      description: '기획안 수정, 텍스트 업데이트, 이미지 관리, 견적 요청 상담 모니터링 등 코딩 지식이 전혀 없어도 마우스 조작만으로 가능한 관리 모듈입니다.'
    }
  ];

  return (
    <section id="services" className="relative py-24 bg-[#020617] border-t border-blue-900/30 overflow-hidden">
      {/* Light glow backdrops */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-display">Specialized Services</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mt-3 mb-4 tracking-tight">
            비즈니스의 성공을 디자인합니다
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            기획부터 런칭까지, "홈피어때"만의 독보적인 프로세스로 고객사의 디지털 브랜딩을 빈틈없이 완성합니다.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              id={`service-card-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-slate-900/20 backdrop-blur-md border border-blue-900/30 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-blue-900/20 cursor-default"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
              
              <div className="w-6 h-0.5 bg-slate-800 group-hover:bg-blue-500 group-hover:w-12 transition-all duration-300 mt-6" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

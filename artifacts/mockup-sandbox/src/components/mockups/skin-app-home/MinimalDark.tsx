import React, { useState } from 'react';
import { Moon, CloudRain, Activity, Thermometer, Droplet, ChevronDown, ChevronUp, ArrowRight, Stethoscope } from 'lucide-react';

export function MinimalDark() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <div className="relative min-h-[100dvh] bg-[#0A0E17] text-[#E2E8F0] pb-32">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+KR:wght@300;400;500;700&display=swap');
        .font-mono-custom { font-family: 'JetBrains Mono', monospace; }
        .font-kr { font-family: 'Noto Sans KR', sans-serif; }
        .glow-text { text-shadow: 0 0 10px rgba(0, 240, 255, 0.5); }
        .glow-box { box-shadow: 0 0 15px rgba(0, 240, 255, 0.15); }
        .scanline {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1));
          background-size: 100% 4px;
          pointer-events: none;
          z-index: 50;
          opacity: 0.3;
        }
      `}} />
      <div className="scanline" />

      {/* Main Content Container */}
      <div className="max-w-md mx-auto px-5 pt-12 pb-8 font-kr relative z-10">
        
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="px-2 py-1 bg-[#00F0FF]/10 border border-[#00F0FF]/30 rounded text-[#00F0FF] text-xs font-mono-custom tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
              SYS.INIT // SKIN_DATA
            </div>
          </div>
          
          <h1 className="text-2xl font-bold leading-snug tracking-tight mb-4">
            시험기간 <span className="text-[#00F0FF] glow-text">피부 컨디션 분석</span><br/>
            & 맞춤 관리 추천
          </h1>
          
          <p className="text-[#94A3B8] text-sm leading-relaxed border-l-2 border-[#1E293B] pl-4 py-1">
            시험기간에는 수면 부족과 스트레스, 불규칙한 생활습관으로 피부 컨디션이 쉽게 무너지곤 해요. 이 프로그램은 다음 두 가지 데이터를 활용해서 나의 상태를 또래 평균 및 최근 날씨와 비교하고, 맞춤형 관리법을 알려줍니다.
          </p>
        </header>

        {/* Data Types */}
        <section className="mb-10 space-y-4">
          <div className="text-xs font-mono-custom text-[#64748B] mb-2 uppercase tracking-widest border-b border-[#1E293B] pb-2">
            [ Data Sources ]
          </div>
          
          <div className="group p-5 bg-[#0F172A] border border-[#1E293B] rounded-lg hover:border-[#00F0FF]/50 transition-colors duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
              <Moon size={64} className="text-[#00F0FF]" />
            </div>
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-10 h-10 rounded flex items-center justify-center bg-[#1E293B] text-[#00F0FF] group-hover:glow-box transition-shadow">
                <Activity size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#F1F5F9] mb-1">수면/생활습관 데이터</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  수면시간, 수면의 질, 스트레스, 활동량 비교
                </p>
              </div>
            </div>
          </div>

          <div className="group p-5 bg-[#0F172A] border border-[#1E293B] rounded-lg hover:border-[#00F0FF]/50 transition-colors duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
              <CloudRain size={64} className="text-[#00F0FF]" />
            </div>
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-10 h-10 rounded flex items-center justify-center bg-[#1E293B] text-[#00F0FF] group-hover:glow-box transition-shadow">
                <CloudRain size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#F1F5F9] mb-1">최근 날씨 데이터</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  습도·기온 기반 피부 외부 환경 진단
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How to use */}
        <section className="mb-10">
          <div className="text-xs font-mono-custom text-[#64748B] mb-4 uppercase tracking-widest border-b border-[#1E293B] pb-2">
            [ Instructions ]
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="font-mono-custom text-[#00F0FF] text-sm mt-0.5 opacity-80">01.</div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed flex-1">
                아래 <span className="text-[#F1F5F9] font-medium px-1.5 py-0.5 bg-[#1E293B] rounded text-xs mx-1">피부 진단 시작하기</span> 버튼을 눌러 간단한 질문에 답해주세요.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="font-mono-custom text-[#00F0FF] text-sm mt-0.5 opacity-80">02.</div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed flex-1">
                진단이 끝나면 나의 상태를 데이터와 비교한 분석 결과와 맞춤 관리 추천을 바로 확인할 수 있어요.
              </p>
            </div>
          </div>
        </section>

        {/* Collapsible Data Preview */}
        <section className="mb-8">
          <button 
            onClick={() => setIsPreviewOpen(!isPreviewOpen)}
            className="w-full flex items-center justify-between p-4 bg-[#0F172A] border border-[#1E293B] rounded-lg text-sm font-medium hover:bg-[#1E293B]/50 transition-colors focus:outline-none focus:ring-1 focus:ring-[#00F0FF]/50"
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full inline-block"></span>
              데이터 미리보기 (샘플)
            </span>
            {isPreviewOpen ? <ChevronUp size={16} className="text-[#64748B]" /> : <ChevronDown size={16} className="text-[#64748B]" />}
          </button>

          {isPreviewOpen && (
            <div className="mt-2 p-4 border border-[#1E293B] bg-[#0F172A]/50 rounded-lg space-y-6 animate-in fade-in slide-in-from-top-2 duration-200">
              
              {/* Sleep Table */}
              <div>
                <h4 className="text-xs font-mono-custom text-[#00F0FF] mb-3 flex items-center gap-2">
                  <Activity size={12} /> SLEEP_DATA_LOG
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono-custom">
                    <thead className="text-[#64748B] border-b border-[#1E293B]">
                      <tr>
                        <th className="font-normal pb-2 font-kr">이름</th>
                        <th className="font-normal pb-2">TIME</th>
                        <th className="font-normal pb-2">QUAL</th>
                        <th className="font-normal pb-2">STRESS</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#94A3B8]">
                      <tr className="border-b border-[#1E293B]/50">
                        <td className="py-2 font-kr text-[#CBD5E1]">김유진</td>
                        <td className="py-2">4.5h</td>
                        <td className="py-2 text-rose-400">Low</td>
                        <td className="py-2 text-rose-400">High</td>
                      </tr>
                      <tr className="border-b border-[#1E293B]/50">
                        <td className="py-2 font-kr text-[#CBD5E1]">이민재</td>
                        <td className="py-2">6.0h</td>
                        <td className="py-2 text-amber-400">Med</td>
                        <td className="py-2 text-amber-400">Med</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-kr text-[#CBD5E1]">박수연</td>
                        <td className="py-2">3.0h</td>
                        <td className="py-2 text-rose-400">Low</td>
                        <td className="py-2 text-rose-500 font-bold">CRIT</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Weather Cards */}
              <div>
                <h4 className="text-xs font-mono-custom text-[#00F0FF] mb-3 flex items-center gap-2">
                  <CloudRain size={12} /> WEATHER_METRICS
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-[#0A0E17] border border-[#1E293B] p-3 rounded flex flex-col items-center justify-center text-center">
                    <Thermometer size={14} className="text-[#64748B] mb-1" />
                    <span className="text-[10px] text-[#64748B] mb-0.5 font-kr">평균 기온</span>
                    <span className="font-mono-custom text-sm text-[#F1F5F9]">23.5℃</span>
                  </div>
                  <div className="bg-[#0A0E17] border border-[#1E293B] p-3 rounded flex flex-col items-center justify-center text-center">
                    <Droplet size={14} className="text-[#64748B] mb-1" />
                    <span className="text-[10px] text-[#64748B] mb-0.5 font-kr">평균 습도</span>
                    <span className="font-mono-custom text-sm text-[#F1F5F9]">62%</span>
                  </div>
                  <div className="bg-[#0A0E17] border border-[#1E293B] p-3 rounded flex flex-col items-center justify-center text-center">
                    <CloudRain size={14} className="text-[#64748B] mb-1" />
                    <span className="text-[10px] text-[#64748B] mb-0.5 font-kr">강수 확률</span>
                    <span className="font-mono-custom text-sm text-[#F1F5F9]">30%</span>
                  </div>
                </div>
              </div>

            </div>
          )}
        </section>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-[#0A0E17]/80 backdrop-blur-lg border-t border-[#1E293B]">
        <div className="max-w-md mx-auto">
          <button className="w-full relative group overflow-hidden rounded-md bg-[#00F0FF] text-[#050914] font-bold py-4 px-6 flex items-center justify-center gap-2 transition-all hover:bg-[#33F3FF] glow-box focus:outline-none focus:ring-2 focus:ring-[#00F0FF] focus:ring-offset-2 focus:ring-offset-[#0A0E17]">
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <Stethoscope size={20} />
            <span className="font-kr text-base tracking-wide">피부 진단 시작하기</span>
            <ArrowRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
      
    </div>
  );
}

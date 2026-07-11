import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Droplet, Sun, Moon, Check, Info } from 'lucide-react';

export function CozyJournal() {
  const [isDataPreviewOpen, setIsDataPreviewOpen] = useState(false);

  return (
    <div className="relative min-h-screen font-['Gowun_Dodum'] text-[#5D4037] pb-28 selection:bg-[#FFCCBC] selection:text-[#3E2723]" style={{ backgroundColor: '#FCF9F2' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Gowun+Dodum&family=Nanum+Pen+Script&display=swap');
        
        .journal-texture {
          background-image: radial-gradient(#E8E0D5 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .handwritten {
          font-family: 'Nanum Pen Script', cursive;
        }

        .wavy-underline {
          text-decoration: underline;
          text-decoration-style: wavy;
          text-decoration-color: #FFAE96;
          text-decoration-thickness: 2px;
        }
      `}} />

      {/* Top Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-4 bg-[#FFCCBC] opacity-50" />
      
      <div className="max-w-md mx-auto px-6 pt-12 pb-8 journal-texture min-h-screen">
        
        {/* Header */}
        <header className="mb-10 text-center relative">
          <div className="inline-block p-3 rounded-full bg-[#FFF3E0] shadow-sm mb-4 border-2 border-[#FFCCBC] border-dashed">
            <Droplet className="w-8 h-8 text-[#FF8A65]" />
          </div>
          <h1 className="text-2xl font-bold leading-snug mb-2 text-[#3E2723]">
            시험기간 피부 컨디션 분석<br/>& 맞춤 관리 추천
          </h1>
          <p className="handwritten text-2xl text-[#FFAE96] transform -rotate-2 mt-1">
            "오늘의 나를 다정하게 돌보아요" 🌿
          </p>
        </header>

        {/* Intro Section */}
        <section className="bg-white p-6 rounded-3xl shadow-sm border border-[#F5E6E1] mb-8 relative">
          {/* Tape decoration */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-[#FFCCBC] opacity-60 transform -rotate-1 shadow-sm" style={{ backdropFilter: 'blur(2px)' }} />
          
          <p className="text-[15px] leading-relaxed mb-4">
            시험기간에는 수면 부족과 스트레스, 불규칙한 생활습관으로 <span className="bg-[#FFF3E0] px-1 rounded">피부 컨디션이 쉽게 무너지곤 해요.</span> 🥺
          </p>
          <p className="text-[15px] leading-relaxed">
            이 프로그램은 다음 두 가지 데이터를 활용해서 나의 상태를 또래 평균 및 최근 날씨와 비교하고, <span className="wavy-underline">맞춤형 관리법</span>을 알려줍니다.
          </p>
        </section>

        {/* Data Items */}
        <section className="mb-10 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
            <span className="text-[#FF8A65]">✨</span> 어떤 데이터를 쓰나요?
          </h2>
          
          <div className="bg-[#FFF8F5] p-5 rounded-2xl border-l-4 border-[#FFAE96] shadow-sm transition-transform hover:-translate-y-1 duration-300">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-[#FFCCBC] p-2 rounded-xl text-white">
                <Moon className="w-5 h-5 text-[#D84315]" />
              </div>
              <h3 className="font-bold text-[#4E342E]">수면/생활습관 데이터</h3>
            </div>
            <p className="text-sm text-[#6D4C41] pl-11">
              수면시간, 수면의 질, 스트레스, 활동량 비교 🛌
            </p>
          </div>

          <div className="bg-[#F4F9F4] p-5 rounded-2xl border-l-4 border-[#A5D6A7] shadow-sm transition-transform hover:-translate-y-1 duration-300">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-[#C8E6C9] p-2 rounded-xl">
                <Sun className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <h3 className="font-bold text-[#4E342E]">최근 날씨 데이터</h3>
            </div>
            <p className="text-sm text-[#6D4C41] pl-11">
              습도·기온 기반 피부 외부 환경 진단 🌤️
            </p>
          </div>
        </section>

        {/* How to use */}
        <section className="mb-10">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-5">
            <span className="text-[#FF8A65]">📝</span> 사용 방법
          </h2>
          
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#FFCCBC] before:to-transparent">
            <div className="relative flex items-start gap-4">
              <div className="bg-[#FF8A65] text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm z-10 border-2 border-[#FCF9F2]">
                1
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#F5E6E1] flex-1">
                <p className="text-[15px]">
                  아래 <strong>"피부 진단 시작하기"</strong> 버튼을 눌러 간단한 질문에 답해주세요.
                </p>
              </div>
            </div>
            
            <div className="relative flex items-start gap-4">
              <div className="bg-[#FF8A65] text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm z-10 border-2 border-[#FCF9F2]">
                2
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#F5E6E1] flex-1">
                <p className="text-[15px]">
                  진단이 끝나면 나의 상태를 데이터와 비교한 분석 결과와 <strong className="text-[#D84315]">맞춤 관리 추천</strong>을 바로 확인할 수 있어요.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Data Preview */}
        <section className="mb-8">
          <button 
            onClick={() => setIsDataPreviewOpen(!isDataPreviewOpen)}
            className="w-full bg-[#F5EFE6] border-2 border-[#E8DCC8] border-dashed p-4 rounded-2xl flex items-center justify-between text-[#5D4037] font-bold hover:bg-[#EFE8DD] transition-colors"
          >
            <span className="flex items-center gap-2">
              <Info className="w-5 h-5 text-[#8D6E63]" />
              데이터 미리보기 (살짝 엿보기 👀)
            </span>
            {isDataPreviewOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {isDataPreviewOpen && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top-2 fade-in duration-300">
              
              {/* Sleep Table */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#F5E6E1] overflow-hidden">
                <div className="bg-[#FFF3E0] px-4 py-3 border-b border-[#F5E6E1]">
                  <h4 className="font-bold text-sm text-[#E65100]">수면 데이터 예시</h4>
                </div>
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="text-[#8D6E63] border-b-2 border-[#F5EFE6]">
                        <th className="pb-2 font-semibold">이름</th>
                        <th className="pb-2 font-semibold">수면시간</th>
                        <th className="pb-2 font-semibold">수면질</th>
                        <th className="pb-2 font-semibold">스트레스</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#5D4037]">
                      <tr className="border-b border-[#F5EFE6] hover:bg-[#FAFAFA]">
                        <td className="py-2">지민</td>
                        <td className="py-2">5h 30m</td>
                        <td className="py-2">나쁨</td>
                        <td className="py-2">높음</td>
                      </tr>
                      <tr className="border-b border-[#F5EFE6] hover:bg-[#FAFAFA]">
                        <td className="py-2">민수</td>
                        <td className="py-2">7h 15m</td>
                        <td className="py-2">보통</td>
                        <td className="py-2">중간</td>
                      </tr>
                      <tr className="hover:bg-[#FAFAFA]">
                        <td className="py-2">서연</td>
                        <td className="py-2">4h 00m</td>
                        <td className="py-2">매우 나쁨</td>
                        <td className="py-2">매우 높음</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Weather Cards */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#F5E6E1] overflow-hidden">
                <div className="bg-[#E8F5E9] px-4 py-3 border-b border-[#C8E6C9]">
                  <h4 className="font-bold text-sm text-[#2E7D32]">최근 날씨 요약 (서울 기준)</h4>
                </div>
                <div className="p-4 grid grid-cols-3 gap-3">
                  <div className="bg-[#F1F8E9] p-3 rounded-xl text-center">
                    <p className="text-xs text-[#558B2F] mb-1">평균 기온</p>
                    <p className="font-bold text-lg text-[#33691E]">23.5℃</p>
                  </div>
                  <div className="bg-[#E3F2FD] p-3 rounded-xl text-center">
                    <p className="text-xs text-[#1565C0] mb-1">평균 습도</p>
                    <p className="font-bold text-lg text-[#0D47A1]">62%</p>
                  </div>
                  <div className="bg-[#ECEFF1] p-3 rounded-xl text-center">
                    <p className="text-xs text-[#455A64] mb-1">강수 확률</p>
                    <p className="font-bold text-lg text-[#263238]">30%</p>
                  </div>
                </div>
              </div>

            </div>
          )}
        </section>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[#FCF9F2] via-[#FCF9F2] to-transparent z-50">
        <div className="max-w-md mx-auto">
          <button className="w-full bg-[#FF8A65] hover:bg-[#F4511E] text-white font-bold text-lg py-4 rounded-full shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
            🩺 피부 진단 시작하기 <span className="text-xl ml-1">→</span>
          </button>
        </div>
      </div>
      
    </div>
  );
}

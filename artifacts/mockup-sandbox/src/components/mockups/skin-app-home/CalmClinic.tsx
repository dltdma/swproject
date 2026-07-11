import React, { useState } from 'react';
import { Droplets, Moon, CloudSun, ChevronDown, ChevronUp, Stethoscope } from 'lucide-react';

export function CalmClinic() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <div className="calm-clinic-wrapper relative min-h-[100dvh] bg-[#EDF2F0] flex justify-center">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap');
        .calm-clinic-container { font-family: 'Noto Sans KR', sans-serif; }
      `}} />
      
      <div className="calm-clinic-container w-full max-w-md bg-[#F9FBF9] min-h-[100dvh] relative pb-32 shadow-xl border-x border-[#E9EFEA]">
        {/* Header */}
        <header className="px-6 pt-14 pb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#E8F2EB] flex items-center justify-center mb-6 text-[#4A785A] shadow-sm border border-[#DDE7DF]">
                <Droplets strokeWidth={1.5} size={28} />
            </div>
            <h1 className="text-2xl font-semibold leading-[1.35] tracking-tight text-[#1E2D24] mb-5">
                시험기간 피부 컨디션 분석<br/>& 맞춤 관리 추천
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#5C6E63] font-light">
                시험기간에는 수면 부족과 스트레스, 불규칙한 생활습관으로 피부 컨디션이 쉽게 무너지곤 해요. 이 프로그램은 다음 두 가지 데이터를 활용해서 나의 상태를 또래 평균 및 최근 날씨와 비교하고, 맞춤형 관리법을 알려줍니다.
            </p>
        </header>

        {/* Data Features */}
        <section className="px-6 mb-10 space-y-3">
            {/* Card 1 */}
            <div className="bg-white p-5 rounded-[20px] border border-[#E9EFEA] shadow-[0_4px_24px_-6px_rgba(74,120,90,0.08)] flex items-start gap-4 transition-all hover:shadow-[0_8px_30px_-6px_rgba(74,120,90,0.12)]">
                <div className="mt-0.5 p-2.5 bg-[#F1F6F2] rounded-xl text-[#4A785A]">
                    <Moon size={22} strokeWidth={1.5} />
                </div>
                <div>
                    <h3 className="font-medium text-[#1E2D24] mb-1">수면/생활습관 데이터</h3>
                    <p className="text-sm text-[#6D8074] leading-relaxed">수면시간, 수면의 질, 스트레스, 활동량 비교</p>
                </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-5 rounded-[20px] border border-[#E9EFEA] shadow-[0_4px_24px_-6px_rgba(74,120,90,0.08)] flex items-start gap-4 transition-all hover:shadow-[0_8px_30px_-6px_rgba(74,120,90,0.12)]">
                <div className="mt-0.5 p-2.5 bg-[#F1F6F2] rounded-xl text-[#4A785A]">
                    <CloudSun size={22} strokeWidth={1.5} />
                </div>
                <div>
                    <h3 className="font-medium text-[#1E2D24] mb-1">최근 날씨 데이터</h3>
                    <p className="text-sm text-[#6D8074] leading-relaxed">습도·기온 기반 피부 외부 환경 진단</p>
                </div>
            </div>
        </section>

        {/* How to Use */}
        <section className="px-6 mb-12">
            <h2 className="text-lg font-semibold text-[#1E2D24] mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A785A]"></span>
                사용 방법
            </h2>
            <div className="space-y-6">
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full border border-[#D5E1D8] text-[#4A785A] font-medium flex items-center justify-center text-sm bg-white shadow-sm">1</div>
                    <p className="text-[15px] text-[#4A5D52] pt-0.5 leading-relaxed">
                        아래 <strong className="font-semibold text-[#2D3E35]">피부 진단 시작하기</strong> 버튼을 눌러 간단한 질문에 답해주세요.
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full border border-[#D5E1D8] text-[#4A785A] font-medium flex items-center justify-center text-sm bg-white shadow-sm">2</div>
                    <p className="text-[15px] text-[#4A5D52] pt-0.5 leading-relaxed">
                        진단이 끝나면 나의 상태를 데이터와 비교한 분석 결과와 맞춤 관리 추천을 바로 확인할 수 있어요.
                    </p>
                </div>
            </div>
        </section>

        {/* Collapsible Data Preview */}
        <section className="px-6 mb-8">
            <div className="bg-white rounded-[20px] border border-[#E9EFEA] overflow-hidden shadow-[0_4px_24px_-6px_rgba(74,120,90,0.06)] transition-all duration-300">
                <button 
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="w-full px-5 py-4 flex items-center justify-between bg-white text-left focus:outline-none"
                >
                    <span className="font-medium text-[#1E2D24]">데이터 미리보기</span>
                    <div className={`p-1 rounded-full bg-[#F1F6F2] text-[#4A785A] transition-transform duration-300 ${isPreviewOpen ? 'rotate-180' : ''}`}>
                        <ChevronDown size={18} strokeWidth={2} />
                    </div>
                </button>
                
                {isPreviewOpen && (
                    <div className="px-5 pb-6 pt-2 border-t border-[#F1F6F2] animate-in slide-in-from-top-2 fade-in duration-200">
                        <div className="mb-6">
                            <h4 className="text-xs font-semibold text-[#8DA094] mb-3 uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[#8DA094]"></span>
                                수면 데이터 샘플
                            </h4>
                            <div className="overflow-x-auto rounded-xl border border-[#E9EFEA]">
                                <table className="w-full text-sm text-left whitespace-nowrap">
                                    <thead className="bg-[#F9FBF9]">
                                        <tr className="text-[#6D8074] border-b border-[#E9EFEA]">
                                            <th className="py-2.5 px-3 font-medium">이름</th>
                                            <th className="py-2.5 px-3 font-medium">수면시간</th>
                                            <th className="py-2.5 px-3 font-medium">수면질</th>
                                            <th className="py-2.5 px-3 font-medium">스트레스</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-[#3A4D42]">
                                        <tr className="border-b border-[#F1F6F2]">
                                            <td className="py-2.5 px-3">김도윤</td>
                                            <td className="py-2.5 px-3">5h 30m</td>
                                            <td className="py-2.5 px-3">나쁨</td>
                                            <td className="py-2.5 px-3">높음</td>
                                        </tr>
                                        <tr className="border-b border-[#F1F6F2]">
                                            <td className="py-2.5 px-3">이지아</td>
                                            <td className="py-2.5 px-3">6h 15m</td>
                                            <td className="py-2.5 px-3">보통</td>
                                            <td className="py-2.5 px-3">중간</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-3">박지훈</td>
                                            <td className="py-2.5 px-3">4h 45m</td>
                                            <td className="py-2.5 px-3 text-[#B05B5B]">매우 나쁨</td>
                                            <td className="py-2.5 px-3 text-[#B05B5B]">매우 높음</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        
                        <div>
                            <h4 className="text-xs font-semibold text-[#8DA094] mb-3 uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[#8DA094]"></span>
                                최근 날씨 데이터
                            </h4>
                            <div className="grid grid-cols-3 gap-2.5">
                                <div className="bg-[#F9FBF9] py-3.5 px-2 rounded-xl border border-[#E9EFEA] text-center">
                                    <span className="block text-[11px] text-[#6D8074] mb-1.5 font-medium">평균 기온</span>
                                    <span className="block text-[15px] font-semibold text-[#3D644A]">23.5℃</span>
                                </div>
                                <div className="bg-[#F9FBF9] py-3.5 px-2 rounded-xl border border-[#E9EFEA] text-center">
                                    <span className="block text-[11px] text-[#6D8074] mb-1.5 font-medium">평균 습도</span>
                                    <span className="block text-[15px] font-semibold text-[#3D644A]">62%</span>
                                </div>
                                <div className="bg-[#F9FBF9] py-3.5 px-2 rounded-xl border border-[#E9EFEA] text-center">
                                    <span className="block text-[11px] text-[#6D8074] mb-1.5 font-medium">강수확률</span>
                                    <span className="block text-[15px] font-semibold text-[#3D644A]">30%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>

        {/* Fixed Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#F9FBF9] via-[#F9FBF9] to-transparent pointer-events-none">
            <button className="pointer-events-auto w-full bg-[#4A785A] hover:bg-[#3D644A] text-white py-4.5 rounded-[18px] font-medium text-[17px] flex items-center justify-center gap-2 shadow-[0_8px_24px_-8px_rgba(74,120,90,0.6)] transition-all active:scale-[0.98] h-[58px]">
                <Stethoscope size={20} strokeWidth={2} />
                피부 진단 시작하기 <span className="ml-1 opacity-80 text-lg">→</span>
            </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const questions = [
  {
    id: 'type',
    title: '내 피부 타입은?',
    type: 'single',
    options: [
      { id: 'dry', label: '건성', emoji: '🌵' },
      { id: 'oily', label: '지성', emoji: '🛢️' },
      { id: 'combo', label: '복합성', emoji: '🌗' },
      { id: 'sensitive', label: '민감성', emoji: '🥺' },
      { id: 'normal', label: '중성', emoji: '😌' },
    ]
  },
  {
    id: 'concerns',
    title: '요즘 가장 신경쓰이는 고민은?',
    subtitle: '여러 개 선택 가능해요',
    type: 'multiple',
    options: [
      { id: 'acne', label: '트러블/뾰루지', emoji: '🌋' },
      { id: 'dryness', label: '건조함/당김', emoji: '🍂' },
      { id: 'sebum', label: '유분과다', emoji: '🍳' },
      { id: 'dullness', label: '칙칙함/피로', emoji: '🧟' },
      { id: 'darkcircle', label: '다크서클', emoji: '🐼' },
      { id: 'deadskin', label: '각질', emoji: '❄️' },
      { id: 'elasticity', label: '탄력저하', emoji: '🎈' },
    ]
  },
  {
    id: 'sleepTime',
    title: '하루 평균 수면시간은?',
    type: 'single',
    options: [
      { id: 'lt5', label: '5시간 미만', emoji: '🥱' },
      { id: '5to6', label: '5~6시간', emoji: '😪' },
      { id: '6to7', label: '6~7시간', emoji: '😴' },
      { id: '7to8', label: '7~8시간', emoji: '😌' },
      { id: 'gt8', label: '8시간 이상', emoji: '🤩' },
    ]
  },
  {
    id: 'sleepQuality',
    title: '수면의 질은 어떤가요?',
    type: 'single',
    options: [
      { id: 'verybad', label: '매우 나쁨', emoji: '😫' },
      { id: 'bad', label: '나쁨', emoji: '😩' },
      { id: 'normal', label: '보통', emoji: '😐' },
      { id: 'good', label: '좋음', emoji: '🙂' },
      { id: 'verygood', label: '매우 좋음', emoji: '😆' },
    ]
  },
  {
    id: 'stress',
    title: '최근 스트레스 지수는?',
    type: 'single',
    options: [
      { id: 'low', label: '낮음', emoji: '🧘' },
      { id: 'slightlylow', label: '약간 낮음', emoji: '😌' },
      { id: 'normal', label: '보통', emoji: '😐' },
      { id: 'high', label: '높음', emoji: '🤯' },
      { id: 'veryhigh', label: '매우 높음', emoji: '🌋' },
    ]
  },
  {
    id: 'activity',
    title: '하루에 몸을 얼마나 움직이나요?',
    type: 'single',
    options: [
      { id: 'none', label: '거의 없음 (10분↓)', emoji: '🦥' },
      { id: 'light', label: '조금 (10~30분)', emoji: '🚶' },
      { id: 'moderate', label: '보통 (30~60분)', emoji: '🏃' },
      { id: 'active', label: '많음 (60~90분)', emoji: '🚴' },
      { id: 'veryactive', label: '매우 많음 (90분↑)', emoji: '🏋️' },
    ]
  },
  {
    id: 'water',
    title: '하루에 물은 얼마나 마시나요?',
    type: 'single',
    options: [
      { id: 'lte3', label: '3컵 이하', emoji: '💧' },
      { id: '4to5', label: '4~5컵', emoji: '🚰' },
      { id: '6to7', label: '6~7컵', emoji: '🥤' },
      { id: 'gte8', label: '8컵 이상', emoji: '🌊' },
    ]
  },
];

export function CardQuiz() {
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({
    concerns: []
  });

  const toggleMultiple = (qId: string, optId: string) => {
    setAnswers(prev => {
      const current = (prev[qId] as string[]) || [];
      if (current.includes(optId)) {
        return { ...prev, [qId]: current.filter(id => id !== optId) };
      }
      return { ...prev, [qId]: [...current, optId] };
    });
  }

  const setSingle = (qId: string, optId: string) => {
    setAnswers(prev => ({ ...prev, [qId]: optId }));
  }

  const answeredCount = questions.filter(q => {
    if (q.type === 'multiple') {
      return (answers[q.id] as string[] || []).length > 0;
    }
    return !!answers[q.id];
  }).length;
  
  const progress = (answeredCount / questions.length) * 100;

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        .font-pretendard { font-family: 'Pretendard', sans-serif; }
      `}} />
      <div className="w-full max-w-md mx-auto min-h-[100dvh] bg-slate-50 font-pretendard pb-32 relative">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-slate-50/90 backdrop-blur-md border-b border-slate-200">
          <div className="px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-500" />
              뷰티 프로필
            </h1>
            <span className="text-sm font-bold text-violet-600 bg-violet-100 px-3 py-1 rounded-full">
              {answeredCount} / {questions.length}
            </span>
          </div>
          <div className="h-1 bg-slate-200 w-full">
            <div 
              className="h-full bg-violet-500 transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
        
        {/* Quiz Body */}
        <div className="px-6 py-8 space-y-12">
          {questions.map((q, i) => (
            <div key={q.id} className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationFillMode: 'both', animationDelay: `${i * 100}ms` }}>
              <div>
                <h2 className="text-[1.1rem] font-bold text-slate-900 leading-tight flex items-center">
                  <span className="text-violet-500 mr-2 font-black">Q{i + 1}.</span>
                  {q.title}
                </h2>
                {q.subtitle && (
                  <p className="text-sm text-slate-500 mt-1.5 ml-7">{q.subtitle}</p>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {q.options.map((opt, idx) => {
                  const isSelected = q.type === 'multiple' 
                    ? (answers[q.id] as string[] || []).includes(opt.id)
                    : answers[q.id] === opt.id;
                    
                  const isOddLast = idx === q.options.length - 1 && q.options.length % 2 !== 0;
  
                  return (
                    <button
                      key={opt.id}
                      onClick={() => q.type === 'multiple' ? toggleMultiple(q.id, opt.id) : setSingle(q.id, opt.id)}
                      className={cn(
                        "relative flex items-center justify-center p-4 rounded-3xl border-2 transition-all duration-200 text-center overflow-hidden group select-none outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
                        isOddLast ? "col-span-2 py-6 flex-row gap-4" : "aspect-square flex-col gap-3",
                        isSelected 
                          ? "border-violet-500 bg-violet-50 shadow-md shadow-violet-100/50 scale-[0.98]" 
                          : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/50 shadow-sm hover:-translate-y-0.5"
                      )}
                    >
                      <span className={cn(
                        "filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110",
                        isOddLast ? "text-5xl" : "text-4xl"
                      )}>{opt.emoji}</span>
                      <span className={cn(
                        "font-bold break-keep",
                        isOddLast ? "text-[1.05rem]" : "text-sm",
                        isSelected ? "text-violet-700" : "text-slate-600"
                      )}>{opt.label}</span>
                      
                      {isSelected && (
                        <div className={cn(
                          "absolute bg-violet-500 text-white p-1 rounded-full shadow-sm animate-in zoom-in duration-200",
                          isOddLast ? "top-1/2 -translate-y-1/2 right-6" : "top-3 right-3"
                        )}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        
        {/* Sticky Bottom Action */}
        <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-50 via-slate-50/90 to-transparent pointer-events-none z-20">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button 
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-slate-200 transition-all active:scale-95 flex items-center justify-center gap-2 text-[1.1rem]"
            >
              진단 결과 보기
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

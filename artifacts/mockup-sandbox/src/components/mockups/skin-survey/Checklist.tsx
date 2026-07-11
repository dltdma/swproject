import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';

const SURVEY_DATA = [
  { 
    id: 'q1', 
    type: 'single', 
    title: '1. 나의 피부 타입은?', 
    options: ['건성', '지성', '복합성', '민감성', '중성'] 
  },
  { 
    id: 'q2', 
    type: 'multi', 
    title: '2. 현재 가장 큰 피부 고민은?', 
    desc: '복수 선택 가능',
    options: ['트러블/뾰루지', '건조함/당김', '유분과다', '칙칙함/피로해보임', '다크서클', '각질', '탄력저하', '특별한 고민 없음'] 
  },
  { 
    id: 'q3', 
    type: 'single', 
    title: '3. 하루 평균 수면시간은?', 
    options: ['5시간 미만', '5~6시간', '6~7시간', '7~8시간', '8시간 이상'] 
  },
  { 
    id: 'q4', 
    type: 'single', 
    title: '4. 수면의 질은 어떤가요?', 
    options: ['매우 나쁨', '나쁨', '보통', '좋음', '매우 좋음'] 
  },
  { 
    id: 'q5', 
    type: 'single', 
    title: '5. 요즘 스트레스 정도는?', 
    options: ['낮음', '약간 낮음', '보통', '높음', '매우 높음'] 
  },
  { 
    id: 'q6', 
    type: 'single', 
    title: '6. 하루 신체활동량은?', 
    desc: '걷기, 운동 등 포함',
    options: ['거의 없음(0~10분)', '조금(10~30분)', '보통(30~60분)', '많음(60~90분)', '매우 많음(90분 이상)'] 
  },
  { 
    id: 'q7', 
    type: 'single', 
    title: '7. 하루 물 섭취량은?', 
    options: ['3컵 이하', '4~5컵', '6~7컵', '8컵 이상'] 
  }
];

export function Checklist() {
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({
    q1: '',
    q2: [],
    q3: '',
    q4: '',
    q5: '',
    q6: '',
    q7: '',
  });

  const handleSingleSelect = (qId: string, option: string) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleMultiSelect = (qId: string, option: string) => {
    setAnswers(prev => {
      const current = prev[qId] as string[];
      if (option === '특별한 고민 없음') {
         return { ...prev, [qId]: current.includes(option) ? [] : [option] };
      }
      const newArr = current.includes(option) 
        ? current.filter(x => x !== option) 
        : [...current.filter(x => x !== '특별한 고민 없음'), option];
      return { ...prev, [qId]: newArr };
    });
  };

  const answeredCount = Object.keys(answers).filter(key => {
    const val = answers[key];
    return Array.isArray(val) ? val.length > 0 : val !== '';
  }).length;
  
  const totalQuestions = SURVEY_DATA.length;
  const progressPercentage = (answeredCount / totalQuestions) * 100;
  const isComplete = answeredCount === totalQuestions;

  return (
    <div className="w-full max-w-[390px] mx-auto bg-slate-50 min-h-[100dvh] pb-32 relative font-sans shadow-sm ring-1 ring-slate-100">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap');
        .font-sans { font-family: 'Noto Sans KR', sans-serif; }
      `}} />

      {/* Header & Progress */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-slate-200 px-5 py-4">
        <div className="flex justify-between items-end mb-3">
          <h1 className="text-[19px] font-bold text-slate-900 tracking-tight">피부 컨디션 진단</h1>
          <span className="text-[13px] font-medium text-slate-500">
            <span className="text-blue-600 font-bold">{answeredCount}</span> / {totalQuestions} 완료
          </span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-500 ease-out rounded-full" 
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Survey Content */}
      <div className="px-5 py-8 space-y-8">
        {SURVEY_DATA.map((q, index) => (
          <div 
            key={q.id} 
            className={`scroll-mt-24 ${index !== SURVEY_DATA.length - 1 ? 'border-b border-slate-200/60 pb-8' : ''}`} 
            id={q.id}
          >
            <div className="mb-4">
              <h2 className="text-[17px] font-bold text-slate-900 leading-snug">{q.title}</h2>
              {q.desc && <p className="text-[13px] text-slate-500 mt-1">{q.desc}</p>}
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {q.options.map((option) => {
                const isSelected = q.type === 'single' 
                  ? answers[q.id] === option
                  : (answers[q.id] as string[]).includes(option);
                  
                return (
                  <button
                    key={option}
                    onClick={() => q.type === 'single' ? handleSingleSelect(q.id, option) : handleMultiSelect(q.id, option)}
                    className={`
                      px-4 py-2.5 rounded-full text-[14px] font-medium transition-all duration-200
                      flex items-center gap-1.5 border
                      ${isSelected 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }
                    `}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    {option}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Submit Bottom Sheet */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] p-5 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pointer-events-none">
        <button
          className={`
            w-full py-4 rounded-2xl font-bold text-[16px] transition-all duration-300 pointer-events-auto
            flex justify-center items-center gap-2 shadow-lg
            ${isComplete 
              ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-600/25 translateY-0 opacity-100' 
              : 'bg-slate-200 text-slate-400 opacity-95'
            }
          `}
          disabled={!isComplete}
        >
          {isComplete ? (
            <>
              진단 결과 보기
              <CheckCircle2 className="w-5 h-5" />
            </>
          ) : (
            '모든 문항에 답해주세요'
          )}
        </button>
      </div>
    </div>
  );
}

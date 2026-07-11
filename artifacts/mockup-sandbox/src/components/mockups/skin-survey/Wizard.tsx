import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Check } from 'lucide-react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const questions = [
  {
    id: 1,
    title: "피부 타입을 알려주세요",
    type: "single",
    options: ["건성", "지성", "복합성", "민감성", "중성"]
  },
  {
    id: 2,
    title: "현재 가장 고민인 부분은 무엇인가요?",
    subtitle: "해당하는 것을 모두 선택해주세요 (중복 가능)",
    type: "multiple",
    options: ["트러블 / 뾰루지", "건조함 / 당김", "과도한 유분", "칙칙함 / 피로해보임", "다크서클", "각질", "탄력 저하"]
  },
  {
    id: 3,
    title: "하루 평균 수면시간은\n어떻게 되나요?",
    type: "single",
    options: ["5시간 미만", "5~6시간", "6~7시간", "7~8시간", "8시간 이상"]
  },
  {
    id: 4,
    title: "요즘 수면의 질은 어떤가요?",
    type: "single",
    options: ["매우 나쁨", "나쁨", "보통", "좋음", "매우 좋음"]
  },
  {
    id: 5,
    title: "현재 스트레스 정도를\n평가한다면?",
    type: "single",
    options: ["낮음", "약간 낮음", "보통", "높음", "매우 높음"]
  },
  {
    id: 6,
    title: "하루 신체활동량은\n어느 정도인가요?",
    type: "single",
    options: ["거의 없음 (0~10분)", "조금 (10~30분)", "보통 (30~60분)", "많음 (60~90분)", "매우 많음 (90분 이상)"]
  },
  {
    id: 7,
    title: "하루에 물을 얼마나 드시나요?",
    type: "single",
    options: ["3컵 이하", "4~5컵", "6~7컵", "8컵 이상"]
  }
];

export function Wizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [direction, setDirection] = useState(1);
  const [isNavigating, setIsNavigating] = useState(false);

  const handleNext = () => {
    if (isNavigating) return;
    if (currentStep < questions.length) {
      setDirection(1);
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (isNavigating) return;
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSingleSelect = (option: string) => {
    if (isNavigating) return;
    setAnswers(prev => ({ ...prev, [currentStep]: option }));
    setIsNavigating(true);
    setTimeout(() => {
      handleNext();
      setIsNavigating(false);
    }, 350);
  };

  const handleMultiSelect = (option: string) => {
    setAnswers(prev => {
      const current = prev[currentStep] || [];
      if (current.includes(option)) {
        return { ...prev, [currentStep]: current.filter((o: string) => o !== option) };
      } else {
        return { ...prev, [currentStep]: [...current, option] };
      }
    });
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
    }),
  };

  const currentQ = questions[currentStep];

  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-[480px] mx-auto bg-slate-50 font-noto overflow-hidden relative text-slate-900 shadow-2xl shadow-slate-200/50">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap');
          .font-noto { font-family: 'Noto Sans KR', sans-serif; }
        `}
      </style>

      {/* Header & Progress */}
      {currentStep < questions.length && (
        <motion.div className="flex-none bg-slate-50 z-20 relative">
          <header className="flex items-center justify-between px-4 h-14">
            <button 
              onClick={handlePrev} 
              disabled={currentStep === 0} 
              className={cn(
                "p-2 -ml-2 rounded-full transition-colors", 
                currentStep === 0 ? "opacity-0 pointer-events-none" : "active:bg-slate-200"
              )}
            >
              <ChevronLeft className="w-6 h-6 text-slate-600" />
            </button>
            <div className="flex-1 flex justify-center">
              <span className="text-sm font-bold text-slate-400 tracking-widest">
                {currentStep + 1} <span className="text-slate-300 font-medium">/ {questions.length}</span>
              </span>
            </div>
            <div className="w-10" />
          </header>
          <div className="h-1.5 bg-slate-200 w-full overflow-hidden">
            <div 
              className="h-full bg-teal-500 transition-all duration-500 ease-out" 
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }} 
            />
          </div>
        </motion.div>
      )}

      {/* Main Content Area */}
      <div className="relative flex-1 overflow-hidden bg-slate-50">
        <AnimatePresence initial={false} custom={direction}>
          {currentStep < questions.length ? (
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0 w-full h-full p-6 overflow-y-auto pb-32"
            >
              <h2 className="text-2xl font-bold text-slate-800 mb-2 leading-tight whitespace-pre-wrap">
                {currentQ.title}
              </h2>
              {currentQ.subtitle ? (
                <p className="text-slate-500 text-sm mb-8">{currentQ.subtitle}</p>
              ) : (
                <div className="h-6" />
              )}

              <div className="flex flex-col gap-3">
                {currentQ.options.map((opt) => {
                  if (currentQ.type === 'single') {
                    const isSelected = answers[currentStep] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSingleSelect(opt)}
                        className={cn(
                          "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 relative overflow-hidden",
                          isSelected 
                            ? "border-teal-500 bg-teal-50 shadow-sm" 
                            : "border-slate-200 bg-white hover:border-teal-300 active:scale-[0.98]"
                        )}
                      >
                        <span className={cn(
                          "text-lg font-medium",
                          isSelected ? "text-teal-900" : "text-slate-700"
                        )}>
                          {opt}
                        </span>
                        {isSelected && (
                          <motion.div 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            className="absolute right-5 top-1/2 -translate-y-1/2 text-teal-600"
                          >
                            <Check strokeWidth={3} size={24} />
                          </motion.div>
                        )}
                      </button>
                    );
                  } else {
                    const selectedOptions = answers[currentStep] || [];
                    const isSelected = selectedOptions.includes(opt);
                    return (
                      <button
                        key={opt}
                        onClick={() => handleMultiSelect(opt)}
                        className={cn(
                          "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between active:scale-[0.98]",
                          isSelected 
                            ? "border-teal-500 bg-teal-50 shadow-sm" 
                            : "border-slate-200 bg-white hover:border-teal-300"
                        )}
                      >
                        <span className={cn(
                          "text-lg font-medium",
                          isSelected ? "text-teal-900" : "text-slate-700"
                        )}>
                          {opt}
                        </span>
                        <div className={cn(
                          "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors",
                          isSelected ? "border-teal-500 bg-teal-500" : "border-slate-300 bg-slate-50"
                        )}>
                          {isSelected && <Check size={16} className="text-white" strokeWidth={4} />}
                        </div>
                      </button>
                    );
                  }
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="completion"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 w-full h-full p-6 flex flex-col items-center justify-center bg-teal-600 text-white z-50"
            >
               <motion.div 
                 initial={{ scale: 0, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                 className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-8 shadow-inner"
               >
                 <Check size={48} strokeWidth={3} className="text-white" />
               </motion.div>
               <motion.h2 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.4 }}
                 className="text-3xl font-bold mb-4"
               >
                 진단 완료!
               </motion.h2>
               <motion.p 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.5 }}
                 className="text-teal-50 text-center mb-12 leading-relaxed"
               >
                 입력해주신 정보를 바탕으로<br/>맞춤 피부 분석을 준비하고 있어요.
               </motion.p>
               
               <motion.button 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.6 }}
                 className="w-full max-w-sm bg-white text-teal-700 font-bold text-lg py-4 rounded-xl shadow-xl active:scale-[0.98] transition-all hover:bg-slate-50"
                 onClick={() => {}}
               >
                 진단 결과 보기
               </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Multi-select Next Button */}
      <AnimatePresence>
        {currentStep < questions.length && currentQ.type === 'multiple' && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-50 via-slate-50/90 to-transparent z-10 pt-16 pointer-events-none"
          >
            <button 
              onClick={handleNext} 
              className="w-full bg-slate-900 text-white rounded-2xl py-4 font-bold text-lg shadow-xl active:scale-[0.98] transition-transform flex items-center justify-center gap-2 pointer-events-auto"
            >
              다음 단계
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

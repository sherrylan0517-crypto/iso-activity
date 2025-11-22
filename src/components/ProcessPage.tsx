import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowUp, ArrowDown, ArrowRight } from 'lucide-react';
import ProcessStepCard from './ProcessStepCard';
import { processSteps } from '../data/processSteps';

const ProcessPage = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // 滾動到活動步驟
    if (stepRefs.current[activeStep - 1]) {
      stepRefs.current[activeStep - 1]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [activeStep]);

  const handlePrevious = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleNext = () => {
    if (activeStep < processSteps.length) {
      setActiveStep(activeStep + 1);
    }
  };

  const handleCardClick = (stepId: number) => {
    setActiveStep(stepId);
    setExpandedStep(expandedStep === stepId ? null : stepId);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 分為兩排：第一排（1-4），第二排（5-8）
  const firstRow = processSteps.slice(0, 4);
  const secondRow = processSteps.slice(4, 8);

  return (
    <div className="pb-20 px-4 animate-fade-in bg-gray-50 min-h-screen">
      {/* 進度指示器 */}
      <div className="sticky top-[76px] z-30 bg-emerald-100/95 backdrop-blur-sm py-4 mb-6 border-b-2 border-emerald-500 shadow-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-emerald-900">活動流程</h2>
            <span className="text-base font-bold text-emerald-900">
              {activeStep} / {processSteps.length}
            </span>
          </div>
          {/* 進度條 */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-amber-400 to-purple-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(activeStep / processSteps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* 導航按鈕（桌面版） */}
      <div className="hidden md:flex justify-center gap-4 mb-8 max-w-6xl mx-auto">
        <button
          onClick={handlePrevious}
          disabled={activeStep === 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            activeStep === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-amber-200 text-gray-900 hover:bg-amber-300 hover:shadow-lg active:scale-95'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          上一步
        </button>
        <button
          onClick={handleNext}
          disabled={activeStep === processSteps.length}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            activeStep === processSteps.length
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-purple-200 text-gray-900 hover:bg-purple-300 hover:shadow-lg active:scale-95'
          }`}
        >
          下一步
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* 網格式流程佈局 */}
      <div className="max-w-6xl mx-auto">
        {/* 第一排：1 → 2 → 3 → 4 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 relative">
          {firstRow.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => {
                stepRefs.current[step.id - 1] = el;
              }}
              className="relative flex items-center"
            >
              <ProcessStepCard
                step={step}
                isActive={activeStep === step.id}
                onCardClick={() => handleCardClick(step.id)}
              />
              {/* 箭頭：1→2, 2→3, 3→4 */}
              {index < firstRow.length - 1 && (
                <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="bg-gray-700 border-2 border-gray-800 rounded-full p-1">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 連接線：從4往下到5 */}
        <div className="hidden md:flex justify-center mb-12">
          <div className="flex flex-col items-center">
            <div className="bg-gray-700 border-2 border-gray-800 rounded-full p-1 mb-2">
              <ArrowDown className="w-6 h-6 text-white" />
            </div>
            <div className="w-1 h-12 bg-gray-700 rounded-full" />
          </div>
        </div>

        {/* 第二排：5 → 6 → 7 → 8 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {secondRow.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => {
                stepRefs.current[step.id - 1] = el;
              }}
              className="relative flex items-center"
            >
              <ProcessStepCard
                step={step}
                isActive={activeStep === step.id}
                onCardClick={() => handleCardClick(step.id)}
              />
              {/* 箭頭：5→6, 6→7, 7→8 */}
              {index < secondRow.length - 1 && (
                <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="bg-gray-700 border-2 border-gray-800 rounded-full p-1">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 手機版導航按鈕 */}
      <div className="md:hidden fixed bottom-20 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg z-40">
        <div className="flex justify-between items-center px-4 py-3">
          <button
            onClick={handlePrevious}
            disabled={activeStep === 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              activeStep === 1
                ? 'bg-gray-200 text-gray-400'
                : 'bg-amber-200 text-gray-900'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            上一步
          </button>
          <span className="text-base font-bold text-gray-900">
            {activeStep} / {processSteps.length}
          </span>
          <button
            onClick={handleNext}
            disabled={activeStep === processSteps.length}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              activeStep === processSteps.length
                ? 'bg-gray-200 text-gray-400'
                : 'bg-purple-200 text-gray-900'
            }`}
          >
            下一步
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 回到頂部按鈕 */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-24 right-4 md:right-8 bg-gray-700 border-2 border-gray-800 text-white rounded-full p-3 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-110 z-30"
        aria-label="回到頂部"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
};

export default ProcessPage;

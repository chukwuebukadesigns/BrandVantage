
import React, { useState, useEffect } from 'react';
import { BrandGuideData, Step } from './types';
import { INITIAL_BRAND_DATA } from './constants';
import Wizard from './components/Wizard';
import Preview from './components/Preview';
import { Library, Layout, Download, ChevronRight, Wand2 } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<BrandGuideData>(() => {
    const saved = localStorage.getItem('brand_vantage_data');
    return saved ? JSON.parse(saved) : INITIAL_BRAND_DATA;
  });
  
  const [currentStep, setCurrentStep] = useState<Step>('logo');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    localStorage.setItem('brand_vantage_data', JSON.stringify(data));
  }, [data]);

  const handleUpdate = (updates: Partial<BrandGuideData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const renderHeader = () => (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentStep('logo')}>
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Library className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">BrandVantage</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setCurrentStep('logo')}
              className={`text-sm font-medium transition-colors ${currentStep !== 'preview' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Generator
            </button>
            <button 
              onClick={() => setCurrentStep('preview')}
              className={`text-sm font-medium transition-colors ${currentStep === 'preview' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Preview
            </button>
          </nav>

          <div className="flex items-center gap-3">
             {currentStep !== 'preview' && (
               <button 
                onClick={() => setCurrentStep('preview')}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm active:scale-95"
               >
                 View Brand Guide
                 <ChevronRight className="w-4 h-4" />
               </button>
             )}
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {renderHeader()}
      
      <main className="flex-1 flex flex-col">
        {currentStep === 'preview' ? (
          <Preview data={data} onBack={() => setCurrentStep('template')} onUpdate={handleUpdate} />
        ) : (
          <Wizard 
            data={data} 
            currentStep={currentStep}
            setStep={setCurrentStep}
            onUpdate={handleUpdate} 
          />
        )}
      </main>
    </div>
  );
};

export default App;

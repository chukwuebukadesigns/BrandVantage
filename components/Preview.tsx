
import React, { useRef } from 'react';
import { BrandGuideData } from '../types';
import Slide from './Slide';
import { Download, ChevronLeft, ChevronRight, Share2, Layers, Printer, ArrowLeft } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface PreviewProps {
  data: BrandGuideData;
  onBack: () => void;
  onUpdate: (data: Partial<BrandGuideData>) => void;
}

const Preview: React.FC<PreviewProps> = ({ data, onBack, onUpdate }) => {
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0);
  const [isExporting, setIsExporting] = React.useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const enabledSlides = data.metadata.enabledSlides;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Use orientation: 'l' for landscape, unit: 'mm', format: 'a4'
      const pdf = new jsPDF({
        orientation: 'l',
        unit: 'mm',
        format: 'a4'
      });
      
      const slides = document.querySelectorAll('.guide-slide');
      
      for (let i = 0; i < slides.length; i++) {
        const slide = slides[i] as HTMLElement;
        
        // Render the slide to canvas
        const canvas = await html2canvas(slide, {
          scale: 2,
          useCORS: true,
          logging: false,
          allowTaint: true,
          backgroundColor: '#ffffff'
        });
        
        // Using JPEG instead of PNG often resolves 'wrong signature' errors 
        // and produces smaller PDF files while maintaining quality.
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        
        if (i > 0) pdf.addPage();
        
        // A4 landscape dimensions are 297 x 210 mm
        pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');
      }
      
      pdf.save(`${data.brand.name.toLowerCase() || 'brand'}-brand-guide.pdf`);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export PDF. Please check your console for details.');
    } finally {
      setIsExporting(false);
    }
  };

  const nextSlide = () => setActiveSlideIndex(prev => Math.min(prev + 1, enabledSlides.length - 1));
  const prevSlide = () => setActiveSlideIndex(prev => Math.max(prev - 1, 0));

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-slate-900">
      {/* Sub Header */}
      <div className="flex-none bg-slate-800 border-b border-slate-700 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            Edit Design
          </button>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm">Template:</span>
            <span className="text-white text-sm font-bold capitalize">{data.template}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
           <button className="p-2 text-slate-400 hover:text-white transition-colors" title="Manage Slides">
             <Layers className="w-5 h-5" />
           </button>
           <button 
             onClick={handleExport}
             disabled={isExporting}
             className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-bold hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20"
           >
             <Download className="w-4 h-4" />
             {isExporting ? 'Exporting...' : 'Export PDF'}
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Miniatures */}
        <aside className="hidden lg:flex flex-col w-64 flex-none border-r border-slate-800 bg-slate-900 overflow-y-auto no-scrollbar p-4 gap-4">
           {enabledSlides.map((slideId, idx) => (
             <button 
               key={slideId}
               onClick={() => setActiveSlideIndex(idx)}
               className={`relative aspect-[16/10] w-full rounded-xl overflow-hidden border-2 transition-all ${
                 idx === activeSlideIndex ? 'border-blue-500 ring-4 ring-blue-500/20' : 'border-slate-800 hover:border-slate-700'
               }`}
             >
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center p-2 text-center">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{slideId.replace('_', ' ')}</span>
                </div>
                {/* Visual indicator of active */}
                <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-sm text-[8px] font-bold text-white px-1.5 py-0.5 rounded">
                  {idx + 1}
                </div>
             </button>
           ))}
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 relative flex flex-col items-center justify-center p-8 bg-[#1e1e1e] overflow-y-auto overflow-x-hidden">
           {/* Navigation Controls */}
           <button 
            onClick={prevSlide}
            disabled={activeSlideIndex === 0}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all disabled:opacity-0 z-10"
           >
             <ChevronLeft className="w-8 h-8" />
           </button>
           <button 
            onClick={nextSlide}
            disabled={activeSlideIndex === enabledSlides.length - 1}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all disabled:opacity-0 z-10"
           >
             <ChevronRight className="w-8 h-8" />
           </button>

           <div className="w-full max-w-5xl shadow-2xl shadow-black/50 aspect-[1.414/1] bg-white transition-all duration-300">
              <Slide type={enabledSlides[activeSlideIndex] as any} data={data} index={activeSlideIndex + 1} />
           </div>

           {/* 
             Fix: html2canvas cannot capture elements with display: none (Tailwind's 'hidden').
             Instead, we move them off-screen using absolute positioning so they retain layout metrics.
           */}
           <div className="fixed top-0 left-[-5000px] pointer-events-none" aria-hidden="true">
              {enabledSlides.map((slideId, idx) => (
                <div key={slideId} className="guide-slide w-[1122px] h-[794px] bg-white overflow-hidden">
                  <Slide type={slideId as any} data={data} index={idx + 1} />
                </div>
              ))}
           </div>
           
           <div className="mt-8 text-slate-500 text-xs font-medium tracking-widest uppercase">
              Slide {activeSlideIndex + 1} of {enabledSlides.length}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;


import React from 'react';
import { Step, BrandGuideData } from '../types';
import { 
  Upload, Type, Palette, LayoutTemplate, 
  ArrowRight, ArrowLeft, Plus, X, Wand2, Check
} from 'lucide-react';
import { INDUSTRIES, PERSONALITY_TAGS, GOOGLE_FONTS_POPULAR } from '../constants';
import { generateBrandContent } from '../services/gemini';
// Fix: Added getContrastText to the imports from color services
import { hexToRgb, hexToCmyk, getContrastText } from '../services/color';

interface WizardProps {
  data: BrandGuideData;
  currentStep: Step;
  setStep: (step: Step) => void;
  onUpdate: (data: Partial<BrandGuideData>) => void;
}

const Wizard: React.FC<WizardProps> = ({ data, currentStep, setStep, onUpdate }) => {
  const [isGenerating, setIsGenerating] = React.useState(false);

  const steps: { key: Step; label: string; icon: React.ReactNode }[] = [
    { key: 'logo', label: 'Identity', icon: <Upload className="w-4 h-4" /> },
    { key: 'info', label: 'Strategy', icon: <Type className="w-4 h-4" /> },
    { key: 'colors', label: 'Colors', icon: <Palette className="w-4 h-4" /> },
    { key: 'typography', label: 'Type', icon: <Type className="w-4 h-4" /> },
    { key: 'template', label: 'Layout', icon: <LayoutTemplate className="w-4 h-4" /> },
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ 
          logo: { 
            primary: reader.result as string,
            name: file.name 
          } 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiFill = async () => {
    if (!data.brand.name) {
      alert("Please enter a brand name first.");
      return;
    }
    setIsGenerating(true);
    const result = await generateBrandContent(
      data.brand.name, 
      data.brand.description, 
      data.brand.personality
    );
    onUpdate({
      brand: {
        ...data.brand,
        mission: result.mission,
        vision: result.vision,
      }
    });
    setIsGenerating(false);
  };

  const addSecondaryColor = () => {
    if (data.colors.secondary.length >= 3) return;
    const newColor = { hex: '#cccccc', rgb: '204, 204, 204', cmyk: '0, 0, 0, 20', name: 'Secondary Color' };
    onUpdate({
      colors: {
        ...data.colors,
        secondary: [...data.colors.secondary, newColor]
      }
    });
  };

  const updateColor = (type: 'primary' | 'secondary' | 'accent', index: number | null, hex: string) => {
    const color = {
      hex,
      rgb: hexToRgb(hex),
      cmyk: hexToCmyk(hex),
      name: type.charAt(0).toUpperCase() + type.slice(1)
    };

    if (type === 'primary') {
      onUpdate({ colors: { ...data.colors, primary: color } });
    } else if (type === 'accent') {
      onUpdate({ colors: { ...data.colors, accent: color } });
    } else {
      const newSecondary = [...data.colors.secondary];
      if (index !== null) {
        newSecondary[index] = color;
        onUpdate({ colors: { ...data.colors, secondary: newSecondary } });
      }
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'logo':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload your logo</h2>
              <p className="text-slate-500">The foundation of your brand guidelines.</p>
            </div>
            
            <div className="relative group">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-300 rounded-3xl cursor-pointer bg-white hover:bg-slate-50 transition-all hover:border-blue-400 group-hover:shadow-xl group-hover:shadow-blue-500/5">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {data.logo.primary ? (
                    <img src={data.logo.primary} alt="Logo" className="max-h-40 object-contain" />
                  ) : (
                    <>
                      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Upload className="w-6 h-6 text-blue-600" />
                      </div>
                      <p className="mb-2 text-sm text-slate-700 font-medium">Click to upload or drag and drop</p>
                      <p className="text-xs text-slate-400">PNG, JPG, or SVG (max 10MB)</p>
                    </>
                  )}
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
              </label>
              {data.logo.primary && (
                <button 
                  onClick={(e) => { e.stopPropagation(); onUpdate({ logo: { primary: null, name: null } }); }}
                  className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 rounded-full hover:bg-red-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        );

      case 'info':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Brand Strategy</h2>
              <p className="text-slate-500">Tell us about the heart of your brand.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Brand Name</label>
                  <input 
                    type="text" 
                    value={data.brand.name}
                    onChange={(e) => onUpdate({ brand: { ...data.brand, name: e.target.value } })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="e.g., TechFlow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Tagline</label>
                  <input 
                    type="text" 
                    value={data.brand.tagline}
                    onChange={(e) => onUpdate({ brand: { ...data.brand, tagline: e.target.value } })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="e.g., Simplify Your Workflow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Industry</label>
                  <select 
                    value={data.brand.industry}
                    onChange={(e) => onUpdate({ brand: { ...data.brand, industry: e.target.value } })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none"
                  >
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 mb-1">Personality</label>
                <div className="flex flex-wrap gap-2">
                  {PERSONALITY_TAGS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => {
                        const personality = data.brand.personality.includes(tag)
                          ? data.brand.personality.filter(p => p !== tag)
                          : [...data.brand.personality, tag];
                        onUpdate({ brand: { ...data.brand, personality } });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        data.brand.personality.includes(tag) 
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                          : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-blue-600" />
                  <span className="font-bold text-blue-900">AI Storycraft</span>
                </div>
                <button 
                  onClick={handleAiFill}
                  disabled={isGenerating}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {isGenerating ? 'Drafting...' : 'Generate Statements'}
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Mission Statement</label>
                  <textarea 
                    value={data.brand.mission}
                    onChange={(e) => onUpdate({ brand: { ...data.brand, mission: e.target.value } })}
                    className="w-full px-4 py-3 bg-white/50 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-sm min-h-[80px]"
                    placeholder="Generated by AI or write your own..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Vision Statement</label>
                  <textarea 
                    value={data.brand.vision}
                    onChange={(e) => onUpdate({ brand: { ...data.brand, vision: e.target.value } })}
                    className="w-full px-4 py-3 bg-white/50 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-sm min-h-[80px]"
                    placeholder="Generated by AI or write your own..."
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'colors':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Color Palette</h2>
              <p className="text-slate-500">Colors define the mood of your brand experiences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Primary Color</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="color" 
                      value={data.colors.primary.hex}
                      onChange={(e) => updateColor('primary', null, e.target.value)}
                      className="w-16 h-16 rounded-2xl cursor-pointer border-none p-0 overflow-hidden shadow-lg"
                    />
                    <div className="flex-1">
                      <input 
                        type="text" 
                        value={data.colors.primary.hex.toUpperCase()}
                        onChange={(e) => updateColor('primary', null, e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-mono text-sm uppercase"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-semibold text-slate-700">Secondary Colors</label>
                    {data.colors.secondary.length < 3 && (
                      <button onClick={addSecondaryColor} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                        <Plus className="w-3 h-3" /> ADD COLOR
                      </button>
                    )}
                  </div>
                  <div className="space-y-3">
                    {data.colors.secondary.map((c, idx) => (
                      <div key={idx} className="flex items-center gap-4 animate-in fade-in slide-in-from-left-2 duration-300">
                        <input 
                          type="color" 
                          value={c.hex}
                          onChange={(e) => updateColor('secondary', idx, e.target.value)}
                          className="w-10 h-10 rounded-xl cursor-pointer shadow"
                        />
                        <input 
                          type="text" 
                          value={c.hex.toUpperCase()}
                          onChange={(e) => updateColor('secondary', idx, e.target.value)}
                          className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg font-mono text-xs uppercase"
                        />
                        <button 
                          onClick={() => {
                            const next = [...data.colors.secondary];
                            next.splice(idx, 1);
                            onUpdate({ colors: { ...data.colors, secondary: next } });
                          }}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-3xl p-8 flex flex-col justify-center items-center gap-6 shadow-2xl">
                 <div className="w-full max-w-[240px] aspect-square rounded-2xl shadow-inner relative overflow-hidden" style={{ backgroundColor: data.colors.primary.hex }}>
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                      <span className="text-white font-bold text-2xl" style={{ color: getContrastText(data.colors.primary.hex) }}>
                        Brand Vision
                      </span>
                    </div>
                 </div>
                 <div className="flex gap-2">
                    {data.colors.secondary.map((c, i) => (
                      <div key={i} className="w-8 h-8 rounded-full shadow-sm border border-white/20" style={{ backgroundColor: c.hex }} />
                    ))}
                 </div>
                 <p className="text-white/60 text-xs text-center font-medium max-w-[200px]">
                   A preview of how your brand colors interact together.
                 </p>
              </div>
            </div>
          </div>
        );

      case 'typography':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Typography</h2>
              <p className="text-slate-500">The voice of your brand in written form.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Font (Headlines)</label>
                  <select 
                    value={data.typography.primary.family}
                    onChange={(e) => {
                      const font = GOOGLE_FONTS_POPULAR.find(f => f.family === e.target.value);
                      if (font) onUpdate({ typography: { ...data.typography, primary: font } });
                    }}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {GOOGLE_FONTS_POPULAR.map(f => <option key={f.family} value={f.family}>{f.family}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Secondary Font (Body Text)</label>
                  <select 
                    value={data.typography.secondary.family}
                    onChange={(e) => {
                      const font = GOOGLE_FONTS_POPULAR.find(f => f.family === e.target.value);
                      if (font) onUpdate({ typography: { ...data.typography, secondary: font } });
                    }}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {GOOGLE_FONTS_POPULAR.map(f => <option key={f.family} value={f.family}>{f.family}</option>)}
                  </select>
                </div>
              </div>

              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                 <div style={{ fontFamily: data.typography.primary.family }}>
                   <h1 className="text-4xl font-bold text-slate-900 leading-tight">This is a main headline</h1>
                   <p className="text-blue-600 font-medium mt-1">Secondary Subtitle Preview</p>
                 </div>
                 <div style={{ fontFamily: data.typography.secondary.family }}>
                   <p className="text-slate-600 leading-relaxed">
                     Typography is the art and technique of arranging type to make written language legible, readable and appealing when displayed. The arrangement of type involves selecting typefaces, point sizes, line lengths, line-spacing, and letter-spacing.
                   </p>
                 </div>
              </div>
            </div>
          </div>
        );

      case 'template':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Select a Template</h2>
              <p className="text-slate-500">Choose the visual style for your brand guide book.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { id: 'minimal', name: 'Minimal & Clean', desc: 'Focus on breathing room and refined details.', color: 'bg-white' },
                { id: 'bold', name: 'Bold & Modern', desc: 'High contrast, large type, and vibrant energy.', color: 'bg-slate-900' },
                { id: 'corporate', name: 'Corporate & Professional', desc: 'Structured layouts for clarity and authority.', color: 'bg-blue-600' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => onUpdate({ template: t.id as any })}
                  className={`relative p-6 rounded-3xl text-left transition-all border-2 group ${
                    data.template === t.id 
                      ? 'border-blue-500 bg-blue-50/50 shadow-xl shadow-blue-500/10' 
                      : 'border-white bg-white hover:border-slate-200 shadow-sm'
                  }`}
                >
                  <div className={`w-full aspect-video rounded-xl mb-4 ${t.color} border border-slate-100 flex items-center justify-center overflow-hidden`}>
                     <div className="w-12 h-1 bg-slate-400/20 rounded-full" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">{t.name}</h3>
                  <p className="text-sm text-slate-500">{t.desc}</p>
                  {data.template === t.id && (
                    <div className="absolute top-4 right-4 bg-blue-600 text-white p-1 rounded-full">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const currentStepIndex = steps.findIndex(s => s.key === currentStep);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;

  const handleNext = () => {
    if (!isLastStep) setStep(steps[currentStepIndex + 1].key);
    else setStep('preview');
  };

  const handleBack = () => {
    if (!isFirstStep) setStep(steps[currentStepIndex - 1].key);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 w-full">
      {/* Progress */}
      <div className="flex justify-between items-center mb-12">
        {steps.map((s, i) => (
          <React.Fragment key={s.key}>
            <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setStep(s.key)}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                s.key === currentStep 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                  : i < currentStepIndex 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-white border border-slate-200 text-slate-400'
              }`}>
                {s.icon}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${
                s.key === currentStep ? 'text-blue-600' : 'text-slate-400'
              }`}>{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px bg-slate-200 mx-4 -mt-6" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="bg-white/50 backdrop-blur-sm p-2 rounded-[2.5rem] shadow-2xl shadow-slate-200/50">
        <div className="bg-slate-50/50 rounded-[2rem] p-8 md:p-12 border border-white">
          {renderStepContent()}

          <div className="mt-12 flex justify-between items-center pt-8 border-t border-slate-100">
            <button
              onClick={handleBack}
              disabled={isFirstStep}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-slate-500 hover:text-slate-900 transition-all disabled:opacity-0"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
            >
              {isLastStep ? 'Complete Guide' : 'Continue'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wizard;

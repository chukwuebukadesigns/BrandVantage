
import React from 'react';
import { BrandGuideData } from '../types';
import { getContrastText } from '../services/color';

interface SlideProps {
  type: 'cover' | 'toc' | 'mission' | 'logo_main' | 'logo_variations' | 'colors' | 'typography' | 'application' | 'thanks';
  data: BrandGuideData;
  index: number;
}

const Slide: React.FC<SlideProps> = ({ type, data, index }) => {
  const { template, brand, colors, typography, logo } = data;

  const slideBaseStyle = {
    fontFamily: typography.secondary.family,
    width: '100%',
    height: '100%',
  };

  const headerStyle = {
    fontFamily: typography.primary.family,
  };

  const renderCover = () => (
    <div className={`relative w-full h-full flex flex-col justify-center items-center p-20 ${template === 'bold' ? 'bg-slate-900 text-white' : template === 'corporate' ? 'bg-blue-600 text-white' : 'bg-white text-slate-900'}`}>
       {logo.primary && (
         <img src={logo.primary} alt="Logo" className="max-h-48 mb-12 animate-in fade-in zoom-in duration-700" />
       )}
       <h1 className="text-7xl font-black mb-4 text-center leading-tight uppercase tracking-tighter" style={headerStyle}>
         {brand.name}
       </h1>
       <p className="text-xl opacity-60 font-medium tracking-[0.2em] uppercase">{brand.tagline}</p>
       <div className="absolute bottom-20 left-20 right-20 flex justify-between items-end">
          <div className="text-xs font-bold tracking-widest uppercase opacity-40">
            Brand Identity Guidelines<br />Version 1.0 — {new Date().getFullYear()}
          </div>
          <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center font-bold">
            {index}
          </div>
       </div>
    </div>
  );

  const renderToc = () => (
    <div className="w-full h-full p-20 flex bg-white text-slate-900">
       <div className="w-1/3 flex flex-col justify-between">
          <h2 className="text-5xl font-black uppercase" style={headerStyle}>Contents</h2>
          <div className="text-xs font-bold tracking-widest uppercase opacity-40">
            Section 01 / Guidelines
          </div>
       </div>
       <div className="flex-1 pl-20 flex flex-col justify-center gap-6">
          {data.metadata.enabledSlides.map((s, idx) => (
             <div key={s} className="flex items-end gap-4 group">
                <span className="text-blue-600 font-bold text-sm leading-none pb-1">{String(idx + 1).padStart(2, '0')}</span>
                <span className="text-3xl font-bold uppercase tracking-tight group-hover:text-blue-600 transition-colors" style={headerStyle}>{s.replace('_', ' ')}</span>
                <div className="flex-1 border-b border-slate-100 mb-2" />
             </div>
          ))}
       </div>
    </div>
  );

  const renderMission = () => (
    <div className="w-full h-full p-20 flex flex-col bg-white">
       <h2 className="text-2xl font-bold uppercase tracking-widest text-blue-600 mb-20" style={headerStyle}>The Core</h2>
       <div className="grid grid-cols-2 gap-20 flex-1">
          <div>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 block">Mission</span>
             <p className="text-3xl leading-relaxed text-slate-900 font-medium">{brand.mission || 'To lead the industry with innovation and integrity.'}</p>
          </div>
          <div>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 block">Vision</span>
             <p className="text-3xl leading-relaxed text-slate-900 font-medium">{brand.vision || 'To create a future where simplicity drives success.'}</p>
          </div>
       </div>
    </div>
  );

  const renderLogoMain = () => (
    <div className="w-full h-full p-20 flex flex-col bg-white">
       <div className="flex justify-between items-start mb-12">
          <h2 className="text-4xl font-black uppercase" style={headerStyle}>Primary Logo</h2>
          <div className="text-xs text-slate-400 uppercase font-bold tracking-widest text-right">
            03 / Logo<br />Master Brandmark
          </div>
       </div>
       <div className="flex-1 bg-slate-50 rounded-[2.5rem] flex items-center justify-center p-20 border border-slate-100 relative overflow-hidden">
          {/* Subtle grid lines */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          {logo.primary ? (
            <img src={logo.primary} alt="Primary Logo" className="max-h-64 object-contain relative z-10" />
          ) : (
            <span className="text-4xl font-bold text-slate-300" style={headerStyle}>{brand.name}</span>
          )}
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-[8px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Grid Construction</span>
            <span>Safety Margin Requirement: 2X</span>
          </div>
       </div>
    </div>
  );

  const renderLogoVariations = () => (
    <div className="w-full h-full p-20 flex flex-col bg-white">
       <div className="mb-12">
          <h2 className="text-4xl font-black uppercase" style={headerStyle}>Logo Colorways</h2>
          <p className="text-slate-400 text-sm mt-2 uppercase tracking-widest font-bold">Standard applications and monochrome alternatives</p>
       </div>
       <div className="flex-1 grid grid-cols-2 gap-6">
          <div className="bg-white border border-slate-100 rounded-3xl flex flex-col p-10">
             <span className="text-[10px] font-bold uppercase tracking-widest mb-6 opacity-30">Full Color / Standard</span>
             <div className="flex-1 flex items-center justify-center">
               {logo.primary ? <img src={logo.primary} className="max-h-32 object-contain" /> : <span className="text-2xl font-bold">{brand.name}</span>}
             </div>
          </div>
          <div className="bg-slate-900 rounded-3xl flex flex-col p-10">
             <span className="text-[10px] font-bold uppercase tracking-widest mb-6 opacity-30 text-white">Reversed / On Dark</span>
             <div className="flex-1 flex items-center justify-center">
               {logo.primary ? <img src={logo.primary} className="max-h-32 object-contain brightness-0 invert" /> : <span className="text-2xl font-bold text-white">{brand.name}</span>}
             </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-3xl flex flex-col p-10">
             <span className="text-[10px] font-bold uppercase tracking-widest mb-6 opacity-30">Monochrome / Black</span>
             <div className="flex-1 flex items-center justify-center">
               {logo.primary ? <img src={logo.primary} className="max-h-32 object-contain grayscale brightness-0" /> : <span className="text-2xl font-bold">{brand.name}</span>}
             </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-3xl flex flex-col p-10">
             <span className="text-[10px] font-bold uppercase tracking-widest mb-6 opacity-30">Greyscale / Subtle</span>
             <div className="flex-1 flex items-center justify-center">
               {logo.primary ? <img src={logo.primary} className="max-h-32 object-contain grayscale opacity-30" /> : <span className="text-2xl font-bold opacity-30">{brand.name}</span>}
             </div>
          </div>
       </div>
    </div>
  );

  const renderColors = () => (
    <div className="w-full h-full p-20 flex flex-col bg-white">
       <div className="mb-20">
          <h2 className="text-4xl font-black uppercase" style={headerStyle}>Color System</h2>
       </div>
       <div className="flex-1 flex gap-4">
          <div className="flex-1 flex flex-col rounded-3xl overflow-hidden shadow-2xl" style={{ backgroundColor: colors.primary.hex }}>
             <div className="flex-1" />
             <div className="p-8 backdrop-blur-md bg-white/10" style={{ color: getContrastText(colors.primary.hex) }}>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter" style={headerStyle}>{colors.primary.name}</h3>
                <div className="grid grid-cols-2 gap-y-4 text-[10px] font-bold uppercase tracking-widest opacity-80">
                   <div>HEX: {colors.primary.hex}</div>
                   <div>RGB: {colors.primary.rgb}</div>
                   <div className="col-span-2">CMYK: {colors.primary.cmyk}</div>
                </div>
             </div>
          </div>
          {colors.secondary.map((c, i) => (
            <div key={i} className="w-1/4 flex flex-col rounded-3xl overflow-hidden shadow-xl" style={{ backgroundColor: c.hex }}>
               <div className="flex-1" />
               <div className="p-6 backdrop-blur-md bg-white/10" style={{ color: getContrastText(c.hex) }}>
                  <h4 className="text-lg font-bold mb-3 uppercase tracking-tighter" style={headerStyle}>{c.name}</h4>
                  <div className="text-[8px] font-bold uppercase tracking-widest opacity-80 space-y-2">
                     <div>{c.hex}</div>
                     <div>{c.rgb}</div>
                  </div>
               </div>
            </div>
          ))}
       </div>
    </div>
  );

  const renderTypography = () => (
    <div className="w-full h-full p-20 flex flex-col bg-white">
       <div className="mb-20">
          <h2 className="text-4xl font-black uppercase" style={headerStyle}>Typography</h2>
       </div>
       <div className="flex-1 grid grid-cols-12 gap-10">
          <div className="col-span-7 space-y-12">
             <div className="border-b border-slate-100 pb-12">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 block">Primary Font / {typography.primary.family}</span>
                <h3 className="text-6xl font-black uppercase mb-4" style={{ fontFamily: typography.primary.family }}>ABCDEFGHIJKLM<br />NOPQRSTUVW</h3>
                <h3 className="text-6xl font-light mb-4" style={{ fontFamily: typography.primary.family }}>abcdefghijklm<br />nopqrstuvw</h3>
             </div>
             <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 block">Secondary Font / {typography.secondary.family}</span>
                <p className="text-2xl leading-relaxed text-slate-600" style={{ fontFamily: typography.secondary.family }}>
                   ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                   abcdefghijklmnopqrstuvwxyz<br />
                   0123456789 !@#$%^&*()
                </p>
             </div>
          </div>
          <div className="col-span-5 bg-slate-50 rounded-3xl p-10 flex flex-col gap-6">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type Hierarchy Example</span>
             <div className="space-y-4">
                <h1 className="text-5xl font-black" style={{ fontFamily: typography.primary.family }}>H1 Headline</h1>
                <h2 className="text-3xl font-bold" style={{ fontFamily: typography.primary.family }}>H2 Sub-headline</h2>
                <h3 className="text-xl font-medium" style={{ fontFamily: typography.primary.family }}>H3 Small Headline</h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: typography.secondary.family }}>
                   Body text used for longer paragraphs. It should be legible and comfortable to read across all digital and print platforms.
                </p>
             </div>
          </div>
       </div>
    </div>
  );

  const renderApplication = () => (
    <div className="w-full h-full p-20 flex flex-col bg-white overflow-hidden">
       <div className="mb-12">
          <h2 className="text-4xl font-black uppercase" style={headerStyle}>Applications</h2>
       </div>
       <div className="flex-1 grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-slate-100 rounded-3xl p-12 flex flex-col justify-center gap-12 border border-slate-200 shadow-inner">
             {/* Stationer Mockup */}
             <div className="w-full aspect-[2/1] bg-white shadow-2xl p-10 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                   {logo.primary ? <img src={logo.primary} className="h-8" /> : <span className="font-bold">{brand.name}</span>}
                   <div className="text-[6px] text-slate-400 text-right space-y-1 font-bold tracking-widest uppercase">
                     <div>123 Brand Street</div>
                     <div>Digital District</div>
                     <div>NY 10001</div>
                   </div>
                </div>
                <div className="w-full h-px bg-slate-100 my-4" />
                <div className="flex-1 flex items-center justify-center">
                   <p className="text-[10px] text-slate-300 font-medium italic">Letterhead Application Preview</p>
                </div>
             </div>
          </div>
          <div className="flex flex-col gap-6">
             <div className="flex-1 bg-slate-900 rounded-3xl p-8 flex flex-col justify-between shadow-xl">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                  {logo.primary ? <img src={logo.primary} className="w-6 brightness-0 invert" /> : <span className="text-white font-bold">B</span>}
                </div>
                <div>
                   <span className="text-white/40 text-[8px] font-black uppercase tracking-widest block mb-2">Social Profile</span>
                   <div className="h-1 w-full bg-white/20 rounded-full mb-2" />
                   <div className="h-1 w-2/3 bg-white/20 rounded-full" />
                </div>
             </div>
             <div className="flex-1 rounded-3xl shadow-xl overflow-hidden relative group" style={{ backgroundColor: colors.primary.hex }}>
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                   <span className="text-xl font-black uppercase leading-none" style={{ color: getContrastText(colors.primary.hex), fontFamily: typography.primary.family }}>
                      Campaign Visual<br />Preview
                   </span>
                </div>
             </div>
          </div>
       </div>
    </div>
  );

  const renderThanks = () => (
    <div className={`w-full h-full p-20 flex flex-col justify-center items-center ${template === 'bold' ? 'bg-slate-900 text-white' : template === 'corporate' ? 'bg-blue-600 text-white' : 'bg-white text-slate-900'}`}>
       <h2 className="text-8xl font-black mb-12 uppercase tracking-tighter" style={headerStyle}>Thank You.</h2>
       <div className="flex items-center gap-12">
          {logo.primary && <img src={logo.primary} className="h-12 brightness-0 invert opacity-40" />}
          <div className="h-8 w-px bg-white/20" />
          <div className="text-xs font-bold tracking-[0.2em] uppercase opacity-40">
            For more information visit<br />{brand.name.toLowerCase()}.com
          </div>
       </div>
       <div className="absolute bottom-20 left-20 right-20 flex justify-between items-end opacity-20 text-[10px] font-bold uppercase tracking-widest">
         <span>Copyright © {new Date().getFullYear()}</span>
         <span>Made with BrandVantage</span>
       </div>
    </div>
  );

  const content = () => {
    switch (type) {
      case 'cover': return renderCover();
      case 'toc': return renderToc();
      case 'mission': return renderMission();
      case 'logo_main': return renderLogoMain();
      case 'logo_variations': return renderLogoVariations();
      case 'colors': return renderColors();
      case 'typography': return renderTypography();
      case 'application': return renderApplication();
      case 'thanks': return renderThanks();
      default: return null;
    }
  };

  return (
    <div style={slideBaseStyle} className="select-none overflow-hidden">
      {content()}
      
      {/* Dynamic Font Loader Link */}
      <link href={`https://fonts.googleapis.com/css2?family=${typography.primary.family.replace(' ', '+')}&family=${typography.secondary.family.replace(' ', '+')}&display=swap`} rel="stylesheet" />
    </div>
  );
};

export default Slide;

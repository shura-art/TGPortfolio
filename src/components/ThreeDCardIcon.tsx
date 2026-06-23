import React from 'react';

interface IconProps {
  type: 'ae' | 'logo' | 'clapper' | 'chain';
}

export const ThreeDCardIcon: React.FC<IconProps> = ({ type }) => {
  switch (type) {
    case 'ae':
      return (
        <div className="relative w-20 h-20 select-none animate-float">
          {/* 3D shadows & volumetric backing */}
          <div className="absolute inset-0 bg-[#312061] rounded-2xl transform translate-x-2 translate-y-2.5 rotate-3 shadow-md" />
          <div className="absolute inset-0 bg-[#000511]/30 rounded-2xl blur-xs transform translate-x-3 translate-y-4" />
          
          {/* Main Ae board */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1B0A3A] to-[#6366F1] rounded-2xl border-2 border-[#A5B4FC]/40 p-1.5 flex flex-col justify-between shadow-lg transform -rotate-1">
            {/* Top corner light */}
            <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_6px_#38BDF8]" />
            
            {/* Volumetric "Ae" Letters */}
            <div className="relative text-center font-bold text-3xl leading-none tracking-tight flex items-center justify-center h-full mb-1">
              {/* Backing 3D extruded layer */}
              <span className="absolute text-[#312E81] select-none transform translate-x-1.5 translate-y-1.5">
                Ae
              </span>
              <span className="absolute text-[#1E1B4B] select-none transform translate-x-1 translate-y-1">
                Ae
              </span>
              {/* Front facing glowing layer */}
              <span className="absolute text-[#E0E7FF] bg-clip-text font-extrabold select-none z-10 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                Ae
              </span>
              {/* Ultra glowing cyan accent letters */}
              <span className="absolute text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#818CF8] font-extrabold select-none">
                Ae
              </span>
            </div>
            {/* Low bar line */}
            <div className="h-1 w-full bg-[#818CF8]/50 rounded-full" />
          </div>
        </div>
      );

    case 'logo':
      return (
        <div className="relative w-23 h-20 select-none animate-float-slow">
          {/* 3D background shadow */}
          <div className="absolute inset-0 bg-[#9A3412]/50 rounded-2xl transform translate-x-2 translate-y-2.5 blur-xs" />
          
          {/* Main Goldish-Yellow frame box */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#F59E0B] to-[#EA580C] rounded-2xl border-2 border-[#FEF08A] flex flex-col items-center justify-center shadow-lg p-1">
            {/* Isometric inner grid panel */}
            <div className="w-full h-full bg-[#78350F]/45 rounded-xl flex flex-col items-center justify-center overflow-hidden relative border border-[#FCD34D]/30">
              {/* Animated dots or target overlay */}
              <div className="absolute top-1 left-1 w-1 h-1 bg-[#FCD34D] rounded-full opacity-60" />
              <div className="absolute bottom-1 right-1 w-1 h-1 bg-[#FCD34D] rounded-full opacity-60" />
              
              {/* Wireframe corners */}
              <div className="absolute inset-2 border border-[#FCD34D]/25 border-dashed rounded-lg animate-pulse" />
              
              {/* 3D Volumetric "LOGO" message */}
              <div className="relative flex items-center justify-center font-black text-xl tracking-wider select-none transform rotate-3">
                {/* Extruded layer */}
                <span className="absolute text-[#451A03] transform translate-y-1 translate-x-0.5 pointer-events-none text-2xl">
                  LOGO
                </span>
                <span className="absolute text-[#D97706] transform translate-y-0.5 pointer-events-none text-2xl">
                  LOGO
                </span>
                <span className="relative text-white font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-2xl">
                  LOGO
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'clapper':
      return (
        <div className="relative w-20 h-20 select-none animate-float">
          {/* Volumetric shadow backing */}
          <div className="absolute inset-y-0 inset-x-2 bg-[#1E3A8A]/40 rounded-xl transform translate-x-2.5 translate-y-3 blur-xs" />
          <div className="absolute inset-0 bg-[#0F172A] rounded-xl transform translate-y-1.5 translate-x-1.5" />
          
          {/* Clapper container */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#3B82F6] to-[#1E3A8A] rounded-xl border-2 border-[#93C5FD]/40 flex flex-col overflow-hidden shadow-lg">
            {/* Tilted top bar structure representing Clapperboard action */}
            <div className="h-6 bg-[#1E293B] border-b-2 border-[#93C5FD]/30 flex items-center justify-around relative overflow-hidden transform -rotate-6 -translate-y-1 scale-105 shadow-md">
              {/* Striped markings */}
              <div className="w-3 h-10 bg-white/80 transform rotate-12 -translate-y-1" />
              <div className="w-3 h-10 bg-white/80 transform rotate-12 -translate-y-1" />
              <div className="w-3 h-10 bg-white/80 transform rotate-12 -translate-y-1" />
              <div className="w-3 h-10 bg-white/80 transform rotate-12 -translate-y-1" />
            </div>
            
            {/* Main clapper core area */}
            <div className="flex-1 flex flex-col justify-around p-1.5 text-white bg-radial from-[#1D4ED8] to-[#1E3A8A]">
              <div className="flex justify-between items-center px-1">
                <span className="text-[9px] font-bold tracking-tight opacity-80">SCENE</span>
                <span className="text-[9px] font-bold tracking-tight opacity-80">TAKE</span>
              </div>
              <div className="flex justify-between items-center px-1">
                <span className="text-[11px] font-black family-mono text-[#60A5FA]">08</span>
                <span className="text-[11px] font-black family-mono text-[#60A5FA]">14</span>
              </div>
              <div className="w-full h-1 bg-[#60A5FA]/30 rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'chain':
      return (
        <div className="relative w-20 h-20 select-none animate-float-slow">
          {/* Volumetric shadow backing */}
          <div className="absolute inset-0 bg-[#064E3B]/40 rounded-full transform translate-x-2.5 translate-y-3 blur-xs" />
          
          {/* Double chain ring setup */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Left Ring (Green Solid) */}
            <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-[#10B981] to-[#047857] border-4 border-[#A7F3D0] shadow-md transform -translate-x-3.5 -translate-y-2.5 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-[#14532D]" />
            </div>
            
            {/* Ring Intersection Ring (Right Link) */}
            <div className="absolute w-12 h-12 rounded-full bg-gradient-to-tr from-[#34D399] to-[#065F46] border-4 border-[#A7F3D0] shadow-md transform translate-x-2.5 translate-y-1.5 flex items-center justify-center border-l-transparent border-t-transparent animate-pulse">
              <div className="w-5 h-5 rounded-full bg-[#14532D]/40" />
            </div>
            
            {/* Core Connector Overlay */}
            <div className="absolute w-12 h-12 rounded-full border-4 border-t-[#D1FAE5] border-l-[#D1FAE5] border-b-transparent border-r-transparent transform translate-x-2.5 translate-y-1.5 pointer-events-none" />
            
            {/* Interactive spark dot */}
            <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-[#A7F3D0] rounded-full shadow-[0_0_8px_#10B981] animate-ping" />
          </div>
        </div>
      );

    default:
      return null;
  }
};

import React, { useState, useEffect } from 'react';
import { Section } from './types';
import { SHAPE_PROJECTS, LOGO_PROJECTS, VIDEO_PROJECTS } from './data';
import { 
  CurlyArrow, 
  RoughUnderline, 
  PaperTape, 
  SparklesDoodle, 
  SmileyDoodle, 
  SmallDownArrow, 
  MiniStar 
} from './components/Doodles';
import { ThreeDCardIcon } from './components/ThreeDCardIcon';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ResourcesSection } from './components/ResourcesSection';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, Sparkles, MessageCircle, HelpCircle, Share2, Info } from 'lucide-react';

// Define Telegram WebApp interface inside App.tsx to ensure robust compilation
interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
  };
  BackButton: {
    show: () => void;
    hide: () => void;
    onClick: (cb: () => void) => void;
    offClick: (cb: () => void) => void;
  };
  HapticFeedback: {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  };
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

export default function App() {
  const [currentSection, setCurrentSection] = useState<Section>('dashboard');
  const [showMenu, setShowMenu] = useState(false);

  // Core Telegram Mini App initialization
  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
    }
  }, []);

  // Sync Telegram native back button with router state
  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      if (currentSection !== 'dashboard') {
        tg.BackButton.show();
        const handleBack = () => {
          triggerHaptic('light');
          setCurrentSection('dashboard');
        };
        tg.BackButton.onClick(handleBack);
        return () => {
          tg.BackButton.offClick(handleBack);
        };
      } else {
        tg.BackButton.hide();
      }
    }
  }, [currentSection]);

  // Handle haptic feedback reliably on mobile/desktop
  const triggerHaptic = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    if (window.Telegram?.WebApp?.HapticFeedback) {
      window.Telegram.WebApp.HapticFeedback.impactOccurred(style);
    } else {
      console.log(`[Haptic Emulation]: ${style}`);
    }
  };

  const handleNavigate = (section: Section) => {
    triggerHaptic('medium');
    setCurrentSection(section);
  };

  // Helper title builder for current sub-pages
  const getPageTitle = () => {
    switch (currentSection) {
      case 'shape':
        return 'Шейповая анимация 🌀';
      case 'logo':
        return 'Анимация логотипов ⚡';
      case 'video':
        return 'Монтаж видео 🎥';
      case 'resources':
        return 'Полезные ссылки 🔗';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-[#ECE5DD] bg-notebook-grid text-[#332F2C] flex justify-center selection:bg-purple-200">
      {/* Centered mobile viewport boundary */}
      <div className="w-full max-w-[480px] min-h-screen flex flex-col justify-between px-5 py-6 font-sans relative overflow-x-hidden">
        
        {/* Navigation / Screen Switcher */}
        <AnimatePresence mode="wait">
          {currentSection === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 flex-1 flex flex-col justify-start"
            >
              {/* Header Bar */}
              <header className="flex items-center justify-between z-40 relative">
                {/* Top left round action menu button */}
                <button
                  onClick={() => {
                    triggerHaptic('light');
                    setShowMenu(!showMenu);
                  }}
                  id="menu-toggle-btn"
                  className="w-11 h-11 bg-white rounded-full flex flex-col gap-1 items-center justify-center border border-[#4A3E3D] hover:bg-neutral-50 active:scale-95 transition-all text-[#4A3E3D] font-mono font-black text-lg select-none cursor-pointer"
                  title="Menu"
                >
                  <span className="w-5 h-0.75 bg-[#4A3E3D] rounded-full transition-all" />
                  <span className="w-4 h-0.75 bg-[#4A3E3D] rounded-full transition-all" />
                  <span className="w-5 h-0.75 bg-[#4A3E3D] rounded-full transition-all" />
                </button>

                {/* Profile info / center */}
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C837C] font-mono">PORTFOLIO APP</span>
                </div>

                {/* Top right round avatar profile visual */}
                <div 
                  onClick={() => {
                    triggerHaptic('light');
                    setShowMenu(true);
                  }}
                  id="avatar-btn"
                  className="w-12 h-12 rounded-full border-2 border-[#4A3E3D] overflow-hidden bg-white shadow-xs cursor-pointer hover:rotate-3 transition-transform relative group active:scale-95"
                >
                  <img
                    src="/src/assets/images/motion_designer_avatar_1782209002098.jpg"
                    alt="Motion Designer Avatar"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback profile sketch in case file isn't found
                      e.currentTarget.src = "https://picsum.photos/seed/designer/150/150";
                    }}
                  />
                  {/* Small red live dot */}
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse" />
                </div>
              </header>

              {/* Collapsible Creative Menu Drawer */}
              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="bg-white rounded-3xl p-5 border-2 border-[#4A3E3D] shadow-lg relative z-30 space-y-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full border border-[#4A3E3D] overflow-hidden shrink-0">
                        <img 
                          src="/src/assets/images/motion_designer_avatar_1782209002098.jpg" 
                          alt="Vlad Avatar" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-sans font-black text-lg text-[#332F2C]">Влад • Моушн Дизайнер 🚀</h4>
                        <p className="text-xs text-[#6F6762] leading-normal font-sans">
                          Оживляю бренды, создаю шейповую магию и монтирую сочные ролики. Опыт в AE и Premiere — 5+ лет.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <a
                        href="https://telegram.me/"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => triggerHaptic('medium')}
                        className="flex items-center justify-center gap-1.5 p-2.5 bg-[#8B5CF6] text-white font-bold rounded-xl text-xs hover:bg-opacity-90 active:scale-97 transition-all border border-black/10"
                      >
                        <MessageCircle className="w-4 h-4" /> Написать мне
                      </a>
                      <button
                        onClick={() => {
                          triggerHaptic('medium');
                          alert("Ссылка на мини-апп скопирована! Отправьте её друзьям в Telegram ✨");
                        }}
                        className="flex items-center justify-center gap-1.5 p-2.5 bg-[#ECE5DD] text-[#4A3E3D] font-bold rounded-xl text-xs hover:bg-[#dcd1bf] active:scale-97 transition-all border border-[#4A3E3D]/30 cursor-pointer"
                      >
                        <Share2 className="w-4 h-4" /> Поделиться
                      </button>
                    </div>

                    <div className="text-[10px] text-center text-[#8C837C] font-mono pt-1">
                      Vlad Motion Design &copy; 2026. Made with love.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Large handwritten headline with sticker card */}
              <div className="relative pt-2">
                <div className="relative inline-block">
                  <h1 className="font-serif text-6xl md:text-7xl font-black italic text-[#2D2D2D] tracking-tight relative z-10 leading-none">
                    Привет!
                  </h1>
                  {/* Scribble underline deco */}
                  <RoughUnderline className="absolute bottom-[-10px] left-0 w-36 h-4 opacity-80" />
                </div>
                
                {/* Hand-sketched stars/sparkles flying above */}
                <SparklesDoodle className="absolute top-[-5px] right-[40px] w-9 h-9 animate-spin" style={{ animationDuration: '12s' }} />
                <SmileyDoodle className="absolute bottom-[-30px] right-2 w-11 h-11 rotate-12 hover:rotate-0 transition-transform cursor-pointer" />
              </div>

              {/* Paper note sticker style dashboard note */}
              <div className="relative mt-2">
                {/* Small overlay craft adhesive tape */}
                <PaperTape className="absolute top-[-14px] left-[35%] z-20 rotate-[-2deg]" />

                <div className="ruled-paper p-5 pt-8 rounded-xs hand-drawn-border relative overflow-hidden">
                  {/* Heart decoration sketch */}
                  <div className="absolute right-3 top-3 text-[#FF7675] font-script text-3xl font-black rotate-12 select-none">
                    ♥
                  </div>
                  <p className="font-hand font-semibold text-lg text-[#2D2D2D] leading-relaxed relative z-10 select-none">
                    Здесь собраны мои работы и полезные материалы ✨
                  </p>
                </div>
              </div>

              {/* Main Navigation 2x2 grid colorful cards */}
              <main className="grid grid-cols-2 gap-4 pt-4">
                {/* Card 1: Shape Animation */}
                <div
                  onClick={() => handleNavigate('shape')}
                  id="nav-card-shape"
                  className="group relative h-48 rounded-[24px] bg-gradient-to-br from-[#A855F7] to-[#7C3AED] p-4 text-white hover:shadow-lg transition-all duration-300 transform active:translate-y-1 cursor-pointer flex flex-col justify-between border border-black/10 shadow-md"
                >
                  <div className="flex justify-between items-start">
                    <ThreeDCardIcon type="ae" />
                    <span className="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center animate-pulse">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-sm tracking-tight leading-tight group-hover:scale-103 transition-transform select-none">
                      Шейповая анимация
                    </h3>
                    <p className="text-[10px] text-[#DDD6FE] font-mono select-none">After Effects</p>
                  </div>
                  {/* Arrow action trigger button */}
                  <div className="absolute bottom-3 right-3 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white border border-white/25">
                    <SmallDownArrow className="w-5 h-5 -rotate-45" />
                  </div>
                </div>

                {/* Card 2: Logo Animation */}
                <div
                  onClick={() => handleNavigate('logo')}
                  id="nav-card-logo"
                  className="group relative h-48 rounded-[24px] bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] p-4 text-[#451A03] hover:shadow-lg transition-all duration-300 transform active:translate-y-1 cursor-pointer flex flex-col justify-between border border-black/10 shadow-md"
                >
                  <div className="flex justify-between items-start">
                    <ThreeDCardIcon type="logo" />
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-sm tracking-tight leading-tight select-none">
                      Анимация логотипов
                    </h3>
                    <p className="text-[10px] text-[#78350F] font-mono select-none">Vibrant Reveals</p>
                  </div>
                  <div className="absolute bottom-3 right-3 w-7 h-7 bg-black/10 hover:bg-black/15 rounded-full flex items-center justify-center text-[#451A03] border border-[#78350F]/20">
                    <SmallDownArrow className="w-5 h-5 -rotate-45" />
                  </div>
                </div>

                {/* Card 3: Video Editing */}
                <div
                  onClick={() => handleNavigate('video')}
                  id="nav-card-video"
                  className="group relative h-48 rounded-[24px] bg-gradient-to-br from-[#3B82F6] to-[#2563EB] p-4 text-white hover:shadow-lg transition-all duration-300 transform active:translate-y-1 cursor-pointer flex flex-col justify-between border border-black/10 shadow-md"
                >
                  <div className="flex justify-between items-start">
                    <ThreeDCardIcon type="clapper" />
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-sm tracking-tight leading-tight select-none">
                      Монтаж видео
                    </h3>
                    <p className="text-[10px] text-[#BFDBFE] font-mono select-none">Commercials / Reels</p>
                  </div>
                  <div className="absolute bottom-3 right-3 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white border border-white/25">
                    <SmallDownArrow className="w-5 h-5 -rotate-45" />
                  </div>
                </div>

                {/* Card 4: Useful Links */}
                <div
                  onClick={() => handleNavigate('resources')}
                  id="nav-card-resources"
                  className="group relative h-48 rounded-[24px] bg-gradient-to-br from-[#4ADE80] to-[#16A34A] p-4 text-white hover:shadow-lg transition-all duration-300 transform active:translate-y-1 cursor-pointer flex flex-col justify-between border border-black/10 shadow-md"
                >
                  <div className="flex justify-between items-start">
                    <ThreeDCardIcon type="chain" />
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-sm tracking-tight leading-tight select-none">
                      Полезные ссылки
                    </h3>
                    <p className="text-[10px] text-[#D1FAE5] font-mono select-none">Tools & Stocks</p>
                  </div>
                  <div className="absolute bottom-3 right-3 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white border border-white/25">
                    <SmallDownArrow className="w-5 h-5 -rotate-45" />
                  </div>
                </div>
              </main>

              {/* Bottom Area speech bubble with directed arrows */}
              <div className="relative pt-2 mt-auto">
                <div className="bg-white rounded-[50px] p-5 shadow-sm border border-[#E5E7EB] relative text-center">
                  <p className="font-sans text-[#1A1A1A] text-sm font-bold select-none">
                    Выбирай раздел и смотри работы!
                  </p>
                </div>
                {/* directed arrow sketch pointing toward cards above */}
                <CurlyArrow className="absolute top-[-30px] left-[15px] w-14 h-14 -rotate-12 transform scale-x-[-1] opacity-70 pointer-events-none" />
                <CurlyArrow className="absolute top-[-25px] right-[15px] w-14 h-14 rotate-12 opacity-70 pointer-events-none" />
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="sub-section"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-5 flex-1 flex flex-col justify-start"
            >
              {/* Back Navigation Bar for Non-Telegram testing & Web fallback */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleNavigate('dashboard')}
                  className="flex items-center gap-1.5 text-xs font-hand font-extrabold text-[#4A3E3D] px-3.5 py-2 bg-white rounded-full border-1.5 border-[#4A3E3D] hover:bg-neutral-50 cursor-pointer active:scale-95 transition-all shadow-[2px_2px_0px_#4A3E3D]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Назад на главную
                </button>
                <div className="text-[11px] font-mono uppercase bg-[#332F2C] text-[#ECE5DD] px-2.5 py-1 rounded-md tracking-wider font-semibold">
                  Section View
                </div>
              </div>

              {/* Title Header with Sticker design */}
              <div className="relative pt-1 border-b border-[#4A3E3D]/10 pb-4">
                <h2 className="font-sans font-black text-2.5xl tracking-tight text-[#332F2C]">
                  {getPageTitle()}
                </h2>

                <p className="text-xs text-[#6F6762] italic font-sans leading-relaxed mt-1">
                  {currentSection === 'shape' && 'Эксперименты с плавными геометрическими формами и кастомными путями.'}
                  {currentSection === 'logo' && 'Интеграция корпоративного стиля, векторная интерполяция и неоновое свечение.'}
                  {currentSection === 'video' && 'Профессиональное сведение, зашкаливающая динамика переходов и трекинг объектов.'}
                  {currentSection === 'resources' && 'Инструменты нового поколения, бесплатные шрифты и вдохновляющие кураторы.'}
                </p>

                {/* Sparkling vector sticker badge inside head */}
                <SparklesDoodle className="absolute top-[-10px] right-2 w-8 h-8 animate-pulse" />
              </div>

              {/* Content sections */}
              <div className="flex-1">
                {currentSection === 'shape' && (
                  <ProjectShowcase projects={SHAPE_PROJECTS} onTriggerHaptics={triggerHaptic} />
                )}
                {currentSection === 'logo' && (
                  <ProjectShowcase projects={LOGO_PROJECTS} onTriggerHaptics={triggerHaptic} />
                )}
                {currentSection === 'video' && (
                  <ProjectShowcase projects={VIDEO_PROJECTS} onTriggerHaptics={triggerHaptic} />
                )}
                {currentSection === 'resources' && (
                  <ResourcesSection onTriggerHaptics={triggerHaptic} />
                )}
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

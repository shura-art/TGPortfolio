import React, { useState } from 'react';
import { ResourceLink } from '../types';
import { RESOURCE_LINKS } from '../data';
import { Sparkles, Wrench, Image, Type, ExternalLink, Moon } from 'lucide-react';
import { MiniStar } from './Doodles';

interface ResourcesProps {
  onTriggerHaptics?: (style?: 'light' | 'medium' | 'heavy') => void;
}

export const ResourcesSection: React.FC<ResourcesProps> = ({ onTriggerHaptics }) => {
  const [activeCategory, setActiveCategory] = useState<ResourceLink['category'] | 'all'>('all');

  const categories: { key: ResourceLink['category'] | 'all'; label: string; bg: string }[] = [
    { key: 'all', label: 'Все ссылки', bg: 'bg-[#ECE5DD]' },
    { key: 'ai', label: 'Нейросети 🤖', bg: 'bg-[#E0F2FE]' },
    { key: 'motion', label: 'Моушн софт 🛠️', bg: 'bg-[#F3E8FF]' },
    { key: 'stocks', label: 'Стоки 📦', bg: 'bg-[#D1FAE5]' },
    { key: 'typography', label: 'Шрифты ✍️', bg: 'bg-[#FEF3C7]' },
  ];

  const handleCategorySelect = (key: ResourceLink['category'] | 'all') => {
    onTriggerHaptics?.('light');
    setActiveCategory(key);
  };

  const getIcon = (type: ResourceLink['iconType']) => {
    switch (type) {
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'wrench':
        return <Wrench className="w-5 h-5 text-purple-500" />;
      case 'image':
        return <Image className="w-5 h-5 text-emerald-500" />;
      case 'font':
        return <Type className="w-5 h-5 text-indigo-500" />;
    }
  };

  const filteredLinks = activeCategory === 'all' 
    ? RESOURCE_LINKS 
    : RESOURCE_LINKS.filter(link => link.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Category Filter Pills (Hand-drawn styled tag selectors) */}
      <div className="flex flex-wrap gap-2 pb-1 overflow-x-auto scrollbar-none scroll-smooth">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => handleCategorySelect(cat.key)}
            className={`px-4 py-2 rounded-full text-xs font-sans font-bold tracking-tight border transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-95 ${
              activeCategory === cat.key 
                ? 'bg-[#332F2C] text-[#ECE5DD] border-[#332F2C] shadow-md -translate-y-0.5' 
                : 'bg-white text-[#4A3E3D] border-[#4A3E3D]/15 hover:border-[#4A3E3D] hover:shadow-xs'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid of resource cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-8">
        {filteredLinks.map((link) => (
          <div
            key={link.id}
            className="group bg-white rounded-2xl p-4 border border-[#4A3E3D]/12 shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
          >
            {/* Top corner gradient backdrop */}
            <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-10 filter blur-xl transition-transform group-hover:scale-150 duration-500 ${
              link.category === 'ai' ? 'bg-sky-500' :
              link.category === 'motion' ? 'bg-purple-500' :
              link.category === 'stocks' ? 'bg-emerald-500' : 'bg-amber-500'
            }`} />

            <div className="space-y-2.5 z-10 relative">
              {/* Card Title & Icon */}
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#ECE5DD] rounded-xl flex items-center justify-center border border-[#4A3E3D]/10">
                  {getIcon(link.iconType)}
                </div>
                <div>
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-md ${
                    link.category === 'ai' ? 'bg-sky-100 text-sky-800' :
                    link.category === 'motion' ? 'bg-purple-100 text-purple-800' :
                    link.category === 'stocks' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {link.category.toUpperCase()}
                  </span>
                  <h4 className="font-sans font-black text-sm text-[#332F2C] mt-1 group-hover:text-[#8B5CF6] transition-colors flex items-center gap-1">
                    {link.title}
                  </h4>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-xs text-[#6F6762] font-sans leading-relaxed">
                {link.description}
              </p>
            </div>

            {/* Tap Button to Open Website Link */}
            <div className="pt-3 mt-1.5 border-t border-[#4A3E3D]/6 flex items-center justify-between z-10 relative">
              <span className="text-[10px] font-mono text-[#A19791] font-medium tracking-tight">
                {new URL(link.url).hostname}
              </span>
              
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTriggerHaptics?.('medium')}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-[#8B5CF6] hover:text-[#7C3AED] transition-colors focus:underline"
              >
                Открыть
                <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Mini tip doodle */}
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-250 flex items-start gap-3">
        <MiniStar className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
        <div>
          <h5 className="text-xs font-sans font-bold text-amber-900">Мой совет на миллион:</h5>
          <p className="text-[11px] text-amber-850 font-sans mt-1 leading-normal">
            Используй плагины AEScripts для автоматизации рутины, а вдохновение для композиций собирай в мудборды Runway. Это сэкономит тонну времени и нервов на дедлайнах!
          </p>
        </div>
      </div>
    </div>
  );
};

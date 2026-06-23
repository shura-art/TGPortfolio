import React, { useState, useRef, useEffect } from 'react';
import { MotionProject } from '../types';
import { MiniStar } from './Doodles';
import { Play, Pause, Maximize2, Sparkles, VolumeX, Volume2 } from 'lucide-react';

interface ShowcaseProps {
  projects: MotionProject[];
  onTriggerHaptics?: (style?: 'light' | 'medium' | 'heavy') => void;
}

export const ProjectShowcase: React.FC<ShowcaseProps> = ({ projects, onTriggerHaptics }) => {
  const [selectedProject, setSelectedProject] = useState<MotionProject | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [activePlaybackId, setActivePlaybackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // Playback monitoring
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handleProjectClick = (project: MotionProject) => {
    onTriggerHaptics?.('medium');
    setSelectedProject(project);
    setIsPlaying(true);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTriggerHaptics?.('light');
    setIsMuted(!isMuted);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
        {projects.map((project) => (
          <div 
            key={project.id}
            id={project.id}
            onClick={() => handleProjectClick(project)}
            className="group bg-white rounded-3xl p-4 hand-drawn-border transition-all duration-300 hover:-translate-y-1 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            {/* Custom Video Player Container */}
            <div className="relative aspect-[16/10] bg-[#1E1B4B] rounded-2.5xl overflow-hidden shadow-inner border border-[#4A3E3D]/10">
              <video
                ref={(ref) => { videoRefs.current[project.id] = ref; }}
                src={project.videoUrl}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                onError={(e) => {
                  console.warn("Video load error, using animated canvas fallback:", e);
                }}
              />
              
              {/* Corner badge */}
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase py-1 px-2.5 rounded-full flex items-center gap-1.5 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Motion Loop</span>
              </div>

              {/* Control Overlays */}
              <div className="absolute bottom-3 right-3 flex items-center gap-2 z-10">
                <button
                  onClick={toggleMute}
                  className="p-1 px-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-xs border border-white/10 transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-yellow-300" />}
                </button>
                <div className="p-1 px-1.5 rounded-full bg-black/60 text-white backdrop-blur-xs text-[10px] uppercase font-bold tracking-tight border border-white/10">
                  <Maximize2 className="w-3 h-3 inline mr-1" /> View
                </div>
              </div>
            </div>

            {/* Project Copy */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-sans font-bold text-lg text-[#332F2C] tracking-tight flex items-center gap-1.5 group-hover:text-[#8B5CF6] transition-colors">
                  {project.title}
                </h3>
                <MiniStar className="w-4 h-4 text-amber-400 animate-pulse" />
              </div>
              
              <p className="text-xs text-[#6F6762] font-sans leading-relaxed line-clamp-2">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((tag, i) => (
                  <span 
                    key={tag} 
                    className="text-[10px] font-semibold font-mono tracking-tight text-[#4A3E3D] px-2 py-0.5 rounded-full bg-[#ECE5DD] border border-[#4A3E3D]/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Focus Popout Viewer (Full-screen style Modal) */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 bg-[#1E1B29]/92 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#ECE5DD] rounded-[32px] overflow-hidden p-5 flex flex-col gap-4 hand-drawn-border self-center"
          >
            {/* Header control */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#EF4444]" />
                <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span className="text-xs font-bold text-[#6F6762] ml-2 font-mono">РЕЖИМ ШОУКЕЙСА</span>
              </div>
              <button 
                onClick={() => {
                  onTriggerHaptics?.('light');
                  setSelectedProject(null);
                }}
                className="text-xs hover:bg-[#c7bdae]/30 font-bold px-3 py-1.5 rounded-full border border-[#4A3E3D] text-[#4A3E3D] bg-white transition-all cursor-pointer"
              >
                Закрыть [×]
              </button>
            </div>

            {/* Grand Video Viewer */}
            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border-2 border-[#4A3E3D] shadow-lg">
              <video
                src={selectedProject.videoUrl}
                autoPlay={isPlaying}
                muted={isMuted}
                loop
                playsInline
                className="w-full h-full object-contain"
              />
              
              {/* Video overlays */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1.5 rounded-full bg-black/70 text-white border border-white/20 cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
              </div>

              {/* Aesthetic indicator */}
              <div className="absolute bottom-4 left-4 bg-black/60 text-white text-[9px] font-mono tracking-widest px-2 py-1 rounded border border-white/10 uppercase">
                {selectedProject.tags[0]} // 1080P PRO RES
              </div>
            </div>

            {/* Description Card */}
            <div className="bg-white rounded-2.5xl p-5 border border-[#4A3E3D]/10 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#8B5CF6]/10 to-transparent pointer-events-none" />
              
              <h2 className="font-sans font-black text-xl text-[#332F2C] tracking-tight">
                {selectedProject.title}
              </h2>

              <p className="text-xs text-[#524A45] font-sans leading-relaxed mt-2.5 text-justify">
                {selectedProject.description}
              </p>

              {/* Tags info */}
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedProject.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-[#8B5CF6] px-2.5 py-1 rounded-full bg-[#8B5CF6]/8 border border-[#8B5CF6]/15">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action return button */}
            <button
              onClick={() => {
                onTriggerHaptics?.('medium');
                setSelectedProject(null);
              }}
              className="w-full py-3.5 bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] hover:from-[#7C3AED] hover:to-[#4F46E5] text-white font-sans font-bold text-center rounded-2.5xl shadow-sm border border-black/10 active:scale-99 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Вернуться в портфолио
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

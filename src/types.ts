export type Section = 'dashboard' | 'shape' | 'logo' | 'video' | 'resources';

export interface MotionProject {
  id: string;
  title: string;
  description: string;
  videoUrl: string; // fallback high quality loop video
  tags: string[];
  vibrantColor: string;
  accentColor: string;
}

export interface ResourceLink {
  id: string;
  category: 'ai' | 'motion' | 'stocks' | 'typography';
  title: string;
  description: string;
  url: string;
  iconType: 'sparkles' | 'wrench' | 'image' | 'font';
}

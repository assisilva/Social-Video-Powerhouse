
export enum AspectRatio {
  PORTRAIT = '9:16',
  SQUARE = '1:1',
  LANDSCAPE = '16:9'
}

export enum Platform {
  TIKTOK = 'TikTok',
  INSTAGRAM = 'Instagram Reels',
  YOUTUBE = 'YouTube Shorts',
  FACEBOOK = 'Facebook Reels'
}

export interface VideoClip {
  id: string;
  url: string;
  name: string;
  duration: number;
  thumbnail: string;
}

export interface Project {
  id: string;
  name: string;
  status: 'draft' | 'processing' | 'ready';
  aspectRatio: AspectRatio;
  createdAt: string;
  thumbnail?: string;
}

export interface AICutSuggestion {
  start: number;
  end: number;
  score: number;
  reason: string;
  transcript: string;
}

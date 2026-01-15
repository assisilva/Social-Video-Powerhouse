
import React, { useState, useRef, useEffect } from 'react';
import { AspectRatio } from '../types';

interface VideoEditorProps {
  projectId: string;
  onBack: () => void;
}

const VideoEditor: React.FC<VideoEditorProps> = ({ projectId, onBack }) => {
  const [aspect, setAspect] = useState<AspectRatio>(AspectRatio.PORTRAIT);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(60); // Mock 60 seconds
  const [showCaptions, setShowCaptions] = useState(true);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <div>
            <h2 className="font-semibold text-white">Viral Podcast Clip #4</h2>
            <p className="text-xs text-slate-500">Autosaved at 12:45 PM</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-800 p-1 rounded-lg">
            {[AspectRatio.PORTRAIT, AspectRatio.SQUARE, AspectRatio.LANDSCAPE].map((ratio) => (
              <button
                key={ratio}
                onClick={() => setAspect(ratio)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${aspect === ratio ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {ratio}
              </button>
            ))}
          </div>
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/20 transition-all">
            Export
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Toolbar */}
        <div className="w-16 border-r border-slate-800 flex flex-col items-center py-6 gap-6 bg-slate-900/30">
          <button className="p-3 text-indigo-400 bg-indigo-400/10 rounded-xl"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg></button>
          <button className="p-3 text-slate-500 hover:text-slate-300"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg></button>
          <button className="p-3 text-slate-500 hover:text-slate-300"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg></button>
          <button className="p-3 text-slate-500 hover:text-slate-300"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></button>
        </div>

        {/* Video Canvas */}
        <div className="flex-1 bg-slate-950 flex flex-col items-center justify-center p-8">
          <div className={`relative bg-black rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 ring-1 ring-slate-800 ${
            aspect === AspectRatio.PORTRAIT ? 'h-[600px] aspect-[9/16]' : 
            aspect === AspectRatio.SQUARE ? 'h-[400px] aspect-square' : 
            'w-[700px] aspect-[16/9]'
          }`}>
            {/* Mock Video Placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-indigo-900/40 via-slate-900 to-slate-900 flex items-center justify-center relative group">
              <img src="https://picsum.photos/800/1200" alt="Video frame" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" />
              
              {/* Dynamic Captions */}
              {showCaptions && (
                <div className="absolute bottom-[20%] w-full px-6 text-center">
                  <span className="bg-yellow-400 text-black px-4 py-2 font-black text-2xl uppercase tracking-tighter italic transform -rotate-2 inline-block shadow-lg">
                    "This is a total game changer!"
                  </span>
                </div>
              )}

              {/* Play Overlay */}
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white/20 transition-all"
              >
                <svg className={`w-10 h-10 text-white ${isPlaying ? 'fill-white' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isPlaying ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  )}
                </svg>
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex items-center gap-8 bg-slate-900/80 px-8 py-3 rounded-2xl border border-slate-800 backdrop-blur-md">
            <button className="text-slate-400 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.334 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" /></svg></button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl"
            >
              {isPlaying ? (
                 <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              ) : (
                 <svg className="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              )}
            </button>
            <button className="text-slate-400 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.934 12.8a1 1 0 000-1.6l-5.334-4A1 1 0 005 8v8a1 1 0 001.6.8l5.334-4zM19.934 12.8a1 1 0 000-1.6l-5.334-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.334-4z" /></svg></button>
          </div>
        </div>

        {/* AI Suggestions Sidebar */}
        <div className="w-80 border-l border-slate-800 bg-slate-900/20 p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 text-indigo-400 font-bold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            AI ASSISTANT
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-300">VIRAL CLIP SUGGESTIONS</h3>
            {[
              { time: '0:12 - 0:45', score: 98, label: 'Hook: High Energy' },
              { time: '1:05 - 1:55', score: 85, label: 'Storytelling segment' },
              { time: '2:30 - 3:00', score: 92, label: 'The Big Reveal' },
            ].map((s, idx) => (
              <div key={idx} className="bg-slate-800/40 border border-slate-700 p-4 rounded-xl hover:bg-slate-800/60 transition-all cursor-pointer group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono text-indigo-400">{s.time}</span>
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] font-bold rounded-full">SCORE: {s.score}</span>
                </div>
                <p className="text-sm font-medium text-slate-200">{s.label}</p>
                <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="flex-1 py-1.5 bg-indigo-600 rounded-lg text-[10px] font-bold">USE CLIP</button>
                  <button className="px-2 py-1.5 bg-slate-700 rounded-lg"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg></button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto space-y-4">
            <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-2xl">
              <p className="text-xs text-indigo-300 font-medium mb-2">PRO TIP</p>
              <p className="text-xs text-slate-400 leading-relaxed">Adding "Quick Cuts" transitions here will increase retention by 25% on TikTok.</p>
              <button className="mt-3 w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold rounded-lg transition-colors">Apply Auto-Cuts</button>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="h-48 border-t border-slate-800 bg-slate-900/40 p-4 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
              Add Audio
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-700">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
              Auto Captions
            </button>
          </div>
          <div className="text-xs font-mono text-slate-500">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        <div className="relative h-20 bg-slate-800/30 rounded-xl overflow-hidden group">
          {/* Waveform Visualization Mock */}
          <div className="absolute inset-0 flex items-center px-4 gap-0.5">
            {Array.from({ length: 120 }).map((_, i) => (
              <div 
                key={i} 
                className="flex-1 bg-indigo-500/30 rounded-full" 
                style={{ height: `${Math.random() * 80 + 10}%` }}
              />
            ))}
          </div>

          {/* Timeline Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-white z-10" 
            style={{ left: `${(currentTime / duration) * 100}%` }}
          >
            <div className="w-3 h-3 bg-white rounded-full -ml-[5px] -mt-1 shadow-lg" />
          </div>

          {/* Draggable Handles Mock */}
          <div className="absolute inset-y-0 left-[20%] right-[40%] bg-indigo-500/20 border-x-4 border-indigo-500 z-0">
             <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-indigo-500 text-[10px] font-bold rounded">CLIP 1</div>
          </div>
        </div>

        {/* Scroll Zoom Controls */}
        <div className="mt-2 flex justify-center">
          <div className="flex bg-slate-800 p-1 rounded-lg gap-1">
             <button className="p-1 hover:bg-slate-700 rounded text-slate-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg></button>
             <div className="w-32 h-1.5 bg-slate-700 rounded-full self-center">
                <div className="w-1/2 h-full bg-slate-500 rounded-full" />
             </div>
             <button className="p-1 hover:bg-slate-700 rounded text-slate-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoEditor;

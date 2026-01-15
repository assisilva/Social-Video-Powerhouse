
import React, { useState } from 'react';
import { Project, AspectRatio } from '../types';

interface DashboardProps {
  onNewProject: () => void;
  onOpenProject: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNewProject, onOpenProject }) => {
  const [projects] = useState<Project[]>([
    { id: '1', name: 'Podcast Highlights - Ep 12', status: 'ready', aspectRatio: AspectRatio.PORTRAIT, createdAt: '2 hours ago', thumbnail: 'https://picsum.photos/seed/1/300/500' },
    { id: '2', name: 'Product Demo - Launch', status: 'processing', aspectRatio: AspectRatio.LANDSCAPE, createdAt: '5 hours ago', thumbnail: 'https://picsum.photos/seed/2/500/300' },
    { id: '3', name: 'Cooking Tutorial #4', status: 'ready', aspectRatio: AspectRatio.SQUARE, createdAt: 'Yesterday', thumbnail: 'https://picsum.photos/seed/3/400/400' },
    { id: '4', name: 'Travel Vlog Short', status: 'ready', aspectRatio: AspectRatio.PORTRAIT, createdAt: '2 days ago', thumbnail: 'https://picsum.photos/seed/4/300/500' },
  ]);

  return (
    <div className="flex-1 p-8 overflow-y-auto bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Your Studio</h1>
            <p className="text-slate-400 font-medium">Create viral content in seconds with AI-powered editing.</p>
          </div>
          <button 
            onClick={onNewProject}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-indigo-600 rounded-2xl hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 active:scale-95"
          >
            <svg className="w-6 h-6 mr-3 transition-transform group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create New Project
          </button>
        </header>

        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Videos Created', value: '42', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z', color: 'indigo' },
            { label: 'AI Time Saved', value: '18h', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: 'emerald' },
            { label: 'Total Views', value: '1.2M', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z', color: 'amber' },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className={`p-2.5 rounded-xl bg-${stat.color}-500/10 text-${stat.color}-500`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} /></svg>
                </div>
                <span className="text-slate-400 font-semibold text-sm uppercase tracking-wider">{stat.label}</span>
              </div>
              <div className="text-3xl font-black text-white">{stat.value}</div>
            </div>
          ))}
        </section>

        {/* Project Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white">Recent Projects</h2>
            <div className="flex gap-2">
               <button className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors">View All</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id} 
                onClick={() => onOpenProject(project.id)}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-3xl bg-slate-800 border border-slate-700/50 shadow-lg aspect-[10/12] mb-4">
                  {project.thumbnail && (
                    <img 
                      src={project.thumbnail} 
                      alt={project.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80" 
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                  
                  {project.status === 'processing' && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                       <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                       <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">AI Processing...</span>
                    </div>
                  )}

                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className="px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-black text-white">
                      {project.aspectRatio}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-600/20 backdrop-blur-sm">
                    <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors truncate">{project.name}</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">{project.createdAt}</p>
              </div>
            ))}
            
            {/* Empty State / Add Card */}
            <button 
              onClick={onNewProject}
              className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800/30 transition-all aspect-[10/12] group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-indigo-400 transition-colors mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </div>
              <span className="text-sm font-bold text-slate-500 group-hover:text-slate-300">New Project</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;

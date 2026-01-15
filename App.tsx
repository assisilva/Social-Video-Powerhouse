
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import VideoEditor from './components/VideoEditor';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentProject, setCurrentProject] = useState<string | null>(null);

  const handleOpenProject = (id: string) => {
    setCurrentProject(id);
  };

  const handleNewProject = () => {
    // Simulated project creation
    setCurrentProject('new-project-' + Date.now());
  };

  if (currentProject) {
    return (
      <div className="h-screen w-full bg-slate-950">
        <VideoEditor 
          projectId={currentProject} 
          onBack={() => setCurrentProject(null)} 
        />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-slate-900 overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 flex items-center justify-end px-8 gap-6 border-b border-slate-800 bg-slate-900/50">
           <div className="flex items-center gap-3">
             <div className="flex -space-x-3 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900" src="https://picsum.photos/seed/user1/40/40" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900" src="https://picsum.photos/seed/user2/40/40" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900" src="https://picsum.photos/seed/user3/40/40" alt="" />
             </div>
             <div className="text-xs font-bold text-slate-500">JOINED BY 3 TEAM MATES</div>
           </div>
           
           <div className="h-8 w-px bg-slate-800" />
           
           <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-2 right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
           </button>

           <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
             <div className="text-right hidden sm:block">
               <div className="text-sm font-bold text-white">Alex Rivera</div>
               <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Creator Pro</div>
             </div>
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5">
               <img src="https://picsum.photos/seed/alex/100/100" className="w-full h-full rounded-[14px] object-cover" alt="User avatar" />
             </div>
           </div>
        </header>

        {activeTab === 'dashboard' && (
          <Dashboard onNewProject={handleNewProject} onOpenProject={handleOpenProject} />
        )}
        
        {activeTab === 'projects' && (
           <div className="flex-1 flex flex-col items-center justify-center p-8">
              <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center text-slate-600 mb-6">
                 <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">My Projects</h2>
              <p className="text-slate-400 max-w-sm text-center">Manage all your video content from one place. Projects are automatically saved as you edit.</p>
           </div>
        )}

        {activeTab === 'templates' && (
           <div className="flex-1 p-8 overflow-y-auto">
             <h2 className="text-2xl font-bold text-white mb-8">Creative Templates</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1, 2, 3, 4, 5, 6].map((i) => (
                 <div key={i} className="group relative rounded-3xl overflow-hidden aspect-video bg-slate-800 border border-slate-700/50 cursor-pointer">
                    <img src={`https://picsum.photos/seed/template${i}/600/400`} alt="Template" className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-slate-900 via-transparent to-transparent">
                      <span className="text-xs font-black text-indigo-400 tracking-widest uppercase mb-1">PODCAST</span>
                      <h4 className="font-bold text-white text-lg">Neon Subtitles Glow</h4>
                    </div>
                 </div>
               ))}
             </div>
           </div>
        )}

        {activeTab === 'library' && (
          <div className="flex-1 p-8">
            <h2 className="text-2xl font-bold text-white mb-8">Royalty Free Music</h2>
            <div className="space-y-4">
              {[
                { name: 'Phonk Beats Alpha', genre: 'High Energy', time: '2:45' },
                { name: 'Lo-Fi Chill Hop', genre: 'Relaxing', time: '3:12' },
                { name: 'Cinematic Surge', genre: 'Epic', time: '1:55' },
                { name: 'Corporate Smooth', genre: 'Business', time: '4:20' },
              ].map((track, i) => (
                <div key={i} className="flex items-center gap-6 p-4 bg-slate-800/40 hover:bg-slate-800/80 rounded-2xl border border-slate-700/30 transition-all group cursor-pointer">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-slate-200">{track.name}</div>
                    <div className="text-xs text-slate-500 font-medium">{track.genre}</div>
                  </div>
                  <div className="text-sm font-mono text-slate-500">{track.time}</div>
                  <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl text-xs font-bold text-slate-200">USE</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;

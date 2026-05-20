import React, { useState } from 'react';
import { LayoutDashboard, Compass, Send, Settings, Play, CheckCircle, BarChart3, Plus } from 'lucide-react';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('projects');

    const mockProjects = [
        { id: '1', name: 'AI Content OS Launch', status: 'COMPLETED', assets: 12, progress: 100 },
        { id: '2', name: 'Viral Tech Trends', status: 'PROCESSING', assets: 4, progress: 65 },
        { id: '3', name: 'Autonomous Video Pipeline', status: 'PENDING', assets: 0, progress: 0 },
    ];

    const mockTrends = [
        { id: '1', keyword: 'AI Video OS', score: 0.98, platform: 'TikTok' },
        { id: '2', keyword: 'Autonomous Content', score: 0.85, platform: 'YouTube' },
        { id: '3', keyword: 'Social Media Automation', score: 0.92, platform: 'Instagram' },
    ];

    return (
        <div className="flex h-screen bg-neutral-950 text-neutral-200">
            {/* Sidebar */}
            <aside className="w-64 border-r border-neutral-800 flex flex-col p-6 space-y-8 bg-black/50 backdrop-blur-md">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <Play className="w-4 h-4 text-white fill-current" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">ContentAI</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <NavItem icon={<LayoutDashboard />} label="Dashboard" active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
                    <NavItem icon={<Compass />} label="Trends" active={activeTab === 'trends'} onClick={() => setActiveTab('trends')} />
                    <NavItem icon={<Send />} label="Distribution" />
                    <NavItem icon={<BarChart3 />} label="Analytics" />
                    <NavItem icon={<Settings />} label="Settings" />
                </nav>

                <div className="pt-6 border-t border-neutral-800">
                    <button className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/20">
                        <Plus className="w-5 h-5" />
                        <span>New Intent</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-12">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {activeTab === 'projects' ? 'Project Overview' : 'Global Trend Signals'}
                        </h1>
                        <p className="text-neutral-500">
                            {activeTab === 'projects' ? 'Manage and monitor your automated video pipeline.' : 'Real-time intelligence from social media platforms.'}
                        </p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center overflow-hidden">
                            <img src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff" alt="Avatar" />
                        </div>
                    </div>
                </header>

                {activeTab === 'projects' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {mockProjects.map((p) => (
                            <div key={p.id} className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all group cursor-pointer shadow-xl backdrop-blur-sm">
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${p.status === 'COMPLETED' ? 'bg-green-500/10 text-green-400' :
                                            p.status === 'PROCESSING' ? 'bg-blue-500/10 text-blue-400' : 'bg-neutral-800 text-neutral-400'
                                        }`}>
                                        {p.status}
                                    </div>
                                    <CheckCircle className={`w-5 h-5 ${p.status === 'COMPLETED' ? 'text-green-500' : 'text-neutral-700'}`} />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">{p.name}</h3>

                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-neutral-500">Progress</span>
                                        <span className="text-neutral-300">{p.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-1000"
                                            style={{ width: `${p.progress}%` }}
                                        />
                                    </div>
                                    <div className="flex justify-between pt-2">
                                        <span className="text-sm text-neutral-500">{p.assets} Assets generated</span>
                                        <button className="text-xs text-purple-400 font-bold hover:underline">View details</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {mockTrends.map((t) => (
                            <div key={t.id} className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4 flex items-center justify-between hover:bg-neutral-800/50 transition-all">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center font-bold text-lg text-purple-500">
                                        {t.platform[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">{t.keyword}</h4>
                                        <span className="text-xs text-neutral-500">Trending on {t.platform}</span>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-8">
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-green-400">+{(t.score * 100).toFixed(0)}%</div>
                                        <div className="text-[10px] text-neutral-500 uppercase tracking-wider">Velocity</div>
                                    </div>
                                    <button className="p-2 hover:bg-neutral-700 rounded-lg transition-all text-neutral-400 hover:text-white">
                                        <Plus className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active = false, onClick }: any) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-purple-600/10 text-purple-400 border border-purple-500/20 shadow-lg shadow-purple-500/5' : 'text-neutral-500 hover:text-neutral-200 hover:bg-neutral-900'
            }`}
    >
        {React.cloneElement(icon, { className: 'w-5 h-5' })}
        <span className="font-medium tracking-wide">{label}</span>
    </button>
);

export default Dashboard;

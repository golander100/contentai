import React, { useState } from 'react';
import { Send, Sparkles, Target, Zap, ArrowRight, Check } from 'lucide-react';

const IntentStudio = ({ onCancel }: { onCancel: () => void }) => {
    const [step, setStep] = useState(1);
    const [prompt, setPrompt] = useState('');

    const steps = [
        { id: 1, label: 'Objective', icon: <Target className="w-5 h-5" /> },
        { id: 2, label: 'Strategy', icon: <Sparkles className="w-5 h-5" /> },
        { id: 3, label: 'Execution', icon: <Zap className="w-5 h-5" /> },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
                {/* Progress Bar */}
                <div className="p-8 border-b border-neutral-800 bg-black/20">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
                            <Sparkles className="w-6 h-6 text-purple-500" />
                            <span>Intent Studio</span>
                        </h2>
                        <button onClick={onCancel} className="text-neutral-500 hover:text-white transition-colors">✕</button>
                    </div>

                    <div className="flex justify-between relative">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-neutral-800 -translate-y-1/2 -z-10" />
                        {steps.map((s) => (
                            <div key={s.id} className="flex flex-col items-center space-y-2">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step === s.id ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/30' :
                                        step > s.id ? 'bg-green-500 border-green-500 text-white' : 'bg-neutral-900 border-neutral-800 text-neutral-500'
                                    }`}>
                                    {step > s.id ? <Check className="w-5 h-5" /> : s.icon}
                                </div>
                                <span className={`text-xs font-semibold ${step >= s.id ? 'text-neutral-200' : 'text-neutral-600'}`}>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Form Content */}
                <div className="p-10 space-y-8">
                    {step === 1 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-neutral-400 uppercase tracking-widest">What are we building today?</label>
                                <textarea
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="e.g., A 30-second TikTok about the future of autonomous content agents with a funny tone."
                                    className="w-full h-32 bg-black border border-neutral-800 rounded-2xl p-4 text-white placeholder-neutral-700 outline-none focus:border-purple-500/50 transition-all resize-none shadow-inner"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <SelectionCard icon={<Send className="w-4 h-4" />} title="Short Form" subtitle="TikTok, Reels, Shorts" />
                                <SelectionCard icon={<Play className="w-4 h-4" />} title="Long Form" subtitle="YouTube Documentary" />
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                            <label className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Trend Matching Strategy</label>
                            <div className="space-y-4">
                                <button className="w-full p-4 rounded-2xl bg-black border-2 border-purple-500/30 flex items-center justify-between group hover:border-purple-500/60 transition-all">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                                            <Sparkles className="w-5 h-5" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-bold text-white">AI Predicted Viral Trends</div>
                                            <div className="text-xs text-neutral-500 italic">Recommended based on current signals</div>
                                        </div>
                                    </div>
                                    <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-white" />
                                    </div>
                                </button>

                                <button className="w-full p-4 rounded-2xl bg-black border border-neutral-800 flex items-center justify-between group hover:border-neutral-700 transition-all">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-neutral-500">
                                            <Target className="w-5 h-5" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-bold text-neutral-400">Direct Niche Keyword</div>
                                            <div className="text-xs text-neutral-600 font-medium">Bypass AI trend analysis</div>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="flex flex-col items-center justify-center py-12 space-y-6 animate-in zoom-in duration-500">
                            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center">
                                <Check className="w-10 h-10 text-green-500" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-2xl font-bold text-white mb-2">Ready to Launch</h3>
                                <p className="text-neutral-500">Our agents are standing by to process your intent.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="p-8 border-t border-neutral-800 bg-black/20 flex justify-between">
                    <button
                        onClick={() => setStep(s => Math.max(1, s - 1))}
                        className={`px-6 py-2 text-sm font-bold text-neutral-500 hover:text-white transition-colors ${step === 1 ? 'invisible' : ''}`}
                    >
                        Back
                    </button>

                    <button
                        onClick={() => step < 3 ? setStep(s => s + 1) : onCancel()}
                        className="px-8 py-3 bg-white text-black rounded-xl font-bold flex items-center space-x-2 hover:bg-neutral-200 active:scale-[0.98] transition-all"
                    >
                        <span>{step === 3 ? 'Start Generation' : 'Continue'}</span>
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

const SelectionCard = ({ icon, title, subtitle }: any) => (
    <button className="p-4 rounded-2xl bg-black border border-neutral-800 hover:border-purple-500/50 transition-all group flex flex-col items-start text-left">
        <div className="p-2 rounded-lg bg-neutral-800 text-neutral-400 group-hover:text-purple-400 transition-colors mb-4">{icon}</div>
        <div className="font-bold text-white mb-1 tracking-tight">{title}</div>
        <div className="text-[10px] uppercase font-bold text-neutral-600 tracking-widest">{subtitle}</div>
    </button>
);

export default IntentStudio;

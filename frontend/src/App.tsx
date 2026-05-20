import React, { useState } from 'react';
import Dashboard from './components/Dashboard.js';
import IntentStudio from './components/IntentStudio.js';

const App = () => {
    const [showStudio, setShowStudio] = useState(false);

    return (
        <div className="min-h-screen bg-neutral-950">
            <Dashboard />

            {/* Overlay a subtle "New Intent" button trigger if needed, or link it into Dashboard */}
            {/* For demonstration, we'll auto-show the studio after 2 seconds or by clicking a placeholder in Dashboard */}

            {/* We'll override the main new intent button in dashboard if we can or just add a global trigger for now */}
            <div className="fixed bottom-8 right-8 z-40">
                <button
                    onClick={() => setShowStudio(true)}
                    className="p-4 bg-purple-600 rounded-full shadow-2xl shadow-purple-500/40 hover:scale-110 active:scale-95 transition-all text-white"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5v14" /></svg>
                </button>
            </div>

            {showStudio && <IntentStudio onCancel={() => setShowStudio(false)} />}
        </div>
    );
};

export default App;

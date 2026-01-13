
import React from 'react';
import AgentSimulator from './components/AgentSimulator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600 rounded-lg text-white shadow-md shadow-purple-100">
              <i className="fas fa-robot text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Time-Telling AI Agent</h1>
              <p className="text-xs text-slate-500 font-medium">Powered by Gemini & Google ADK Logic</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full border border-purple-100">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold text-purple-700 uppercase tracking-widest">Live Agent</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="space-y-6">
          {/* Agent Component */}
          <div className="animate-fadeIn">
            <AgentSimulator />
          </div>

          {/* Context Card */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                <i className="fas fa-tools text-purple-500"></i>
                Agent Capabilities
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                This agent is equipped with a <code>getCurrentTime</code> tool. When you ask about a city's time, it autonomously recognizes the need for data, calls the function, and presents the result.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-5 rounded-2xl text-white shadow-lg shadow-purple-100">
              <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
                <i className="fas fa-info-circle"></i>
                How it works
              </h3>
              <p className="text-xs text-purple-50 text-slate-600 leading-relaxed">
                1. Analyzes your query<br/>
                2. Executes tool for world time<br/>
                3. Synthesizes a human-like response
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-xs font-medium">
            Agentic AI Assignment Submission • Built with Google GenAI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

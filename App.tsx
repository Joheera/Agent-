
import React, { useState } from 'react';
import TheorySection from './components/TheorySection';
import AgentSimulator from './components/AgentSimulator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'agent'>('theory');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-600 rounded-lg text-white">
              <i className="fas fa-microchip text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Agentic Explorer</h1>
              <p className="text-xs text-slate-500 font-medium">Assignment: Build a Time-Telling AI Agent</p>
            </div>
          </div>
          
          <nav className="flex p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setActiveTab('theory')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'theory' 
                  ? 'bg-white text-purple-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <i className="fas fa-book-open mr-2"></i>
              Theory
            </button>
            <button
              onClick={() => setActiveTab('agent')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'agent' 
                  ? 'bg-white text-purple-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <i className="fas fa-robot mr-2"></i>
              The Agent
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Side: Summary / Status */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg shadow-purple-200">
              <h2 className="text-lg font-bold mb-2">System Overview</h2>
              <p className="text-purple-100 text-sm mb-4">
                This environment demonstrates an <strong>Active AI Agent</strong> loop:
              </p>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">1</span>
                  <span>User inputs a location query.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">2</span>
                  <span>Gemini reasons it needs the <strong>getCurrentTime</strong> tool.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">3</span>
                  <span>The application executes the logic locally.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">4</span>
                  <span>Agent synthesizes results into a human response.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Quick Links</h3>
              <div className="space-y-3">
                <a href="https://google.github.io/adk-docs/get-started/python/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors text-slate-600 text-sm group">
                  <span>Google ADK Docs</span>
                  <i className="fas fa-external-link-alt group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs"></i>
                </a>
                <a href="https://ai.google.dev/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors text-slate-600 text-sm group">
                  <span>Gemini API Portal</span>
                  <i className="fas fa-external-link-alt group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Tab Content */}
          <div className="lg:col-span-8">
            {activeTab === 'theory' ? (
              <TheorySection />
            ) : (
              <div className="animate-fadeIn">
                <AgentSimulator />
                <div className="mt-6 p-4 bg-purple-50 rounded-xl border border-purple-100 flex gap-3 items-start">
                  <i className="fas fa-info-circle text-purple-500 mt-1"></i>
                  <div>
                    <h4 className="text-sm font-bold text-purple-800">Assignment Implementation</h4>
                    <p className="text-xs text-purple-700 leading-relaxed">
                      This React simulation replicates the Python ADK assignment logic. It uses <strong>Function Calling</strong> to bridge the gap between AI reasoning and real-world system data (the current time).
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            Created for Agentic AI Study & Gemini ADK Exploration • 2024
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

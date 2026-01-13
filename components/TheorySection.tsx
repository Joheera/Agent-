
import React from 'react';

const TheorySection: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="p-2 bg-purple-100 text-purple-600 rounded-lg"><i className="fas fa-brain"></i></span>
          What is Agentic AI?
        </h2>
        <p className="text-slate-600 leading-relaxed">
          In my own words, <strong>Agentic AI</strong> is artificial intelligence that doesn't just process information, but <strong>takes action</strong>. 
          While traditional AI is reactive (it answers when spoken to), Agentic AI is goal-oriented. It can perceive its environment, 
          reason about complex goals, break them down into smaller steps, and use external tools (like APIs, web search, or database queries) 
          to complete a task autonomously. It is an AI with "agency"—the power to act on your behalf.
        </p>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="p-2 bg-pink-100 text-pink-600 rounded-lg"><i className="fas fa-exchange-alt"></i></span>
          Agentic AI vs. Normal Chatbots
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-700 mb-2">Normal Chatbot</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex gap-2"><i className="fas fa-check text-red-500 mt-1"></i> Responds based on training data.</li>
              <li className="flex gap-2"><i className="fas fa-check text-red-500 mt-1"></i> Limited to conversation.</li>
              <li className="flex gap-2"><i className="fas fa-check text-red-500 mt-1"></i> Static knowledge cutoff.</li>
              <li className="flex gap-2"><i className="fas fa-check text-red-500 mt-1"></i> User does the heavy lifting.</li>
            </ul>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <h3 className="font-semibold text-purple-700 mb-2">Agentic AI</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex gap-2"><i className="fas fa-bolt text-purple-500 mt-1"></i> Uses real-time tools and APIs.</li>
              <li className="flex gap-2"><i className="fas fa-bolt text-purple-500 mt-1"></i> Solves multi-step problems.</li>
              <li className="flex gap-2"><i className="fas fa-bolt text-purple-500 mt-1"></i> Self-corrects and iterates.</li>
              <li className="flex gap-2"><i className="fas fa-bolt text-purple-500 mt-1"></i> Executes tasks, doesn't just talk.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="p-2 bg-pink-100 text-pink-600 rounded-lg"><i className="fas fa-lightbulb"></i></span>
          Real-Life Example
        </h2>
        <div className="bg-pink-50 p-4 rounded-xl border border-pink-100">
          <p className="text-slate-700">
            <strong>The "Travel Concierge" Agent:</strong> Imagine asking an AI, "Book me a weekend trip to Lahore under $200." 
            A normal chatbot might give you travel tips. An <strong>Agentic AI</strong> would check your calendar for free dates, 
            search flight and hotel APIs for current prices, verify your dietary preferences from previous chats, 
            present the best option, and—once approved—complete the booking and add the boarding pass to your digital wallet.
          </p>
        </div>
      </section>
    </div>
  );
};

export default TheorySection;

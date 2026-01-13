import React from 'react';
import { User, Bot, BarChart3, Target, DollarSign, Search } from 'lucide-react';

const AdInnovationHub: React.FC = () => {
  return (
    <section id="advertising-hub" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Advertising Innovation Hub
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            A collaborative ecosystem where Human Strategy meets AI Execution.
          </p>
        </div>

        {/* Explanation Text - Reorganized */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
             <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <User className="h-6 w-6 text-white" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">The Human Role</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Focuses on high-level strategy, campaign structure for seasons (AWO & Prime), choosing business objectives, and quality control.
                        </p>
                    </div>
                </div>
             </div>

             <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Bot className="h-6 w-6 text-white" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-secondary transition-colors">The AI Agent Role</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Handles optimization, real-time bidding, keyword analysis, exclusions, and auto-targeting based on historical data.
                        </p>
                    </div>
                </div>
             </div>
        </div>

        {/* The Agents Grid */}
        <div className="mt-20">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-10">Meet The Agents</h3>
            <div className="grid md:grid-cols-4 gap-6">
                <AgentCard 
                    name="Atlas" 
                    role="Budget Allocation" 
                    desc="Optimizes budget allocation for campaign objectives."
                    icon={DollarSign}
                    color="bg-red-500"
                />
                <AgentCard 
                    name="Hermes" 
                    role="Campaign Structure" 
                    desc="Auto-creates structured campaigns based on historical data."
                    icon={Layers}
                    color="bg-blue-500"
                />
                <AgentCard 
                    name="Jarvis" 
                    role="Keyword Analysis" 
                    desc="Optimizes keywords (performance & research) and handles exclusions."
                    icon={Search}
                    color="bg-green-500"
                />
                <AgentCard 
                    name="Aegis" 
                    role="Bidding Management" 
                    desc="Real-time bidding (RTB) protocol learning from history."
                    icon={Target}
                    color="bg-purple-500"
                />
            </div>
             <div className="mt-10 text-center">
                <div className="inline-block bg-yellow-100 border border-yellow-200 rounded-full px-6 py-2 hover:bg-yellow-200 transition-colors cursor-default">
                    <span className="font-bold text-yellow-800">All Agents</span> work together for Auto Monitoring & Alerting
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

const AgentCard = ({ name, role, desc, icon: Icon, color }: { name: string, role: string, desc: string, icon: any, color: string }) => (
    <div className="group bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex flex-col items-center text-center hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-default">
        <div className={`h-14 w-14 ${color} rounded-full flex items-center justify-center mb-4 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
            <Icon className="h-7 w-7 text-white" />
        </div>
        <h4 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">{name}</h4>
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">{role}</span>
        <p className="text-sm text-gray-600">{desc}</p>
    </div>
);

// Helper component for icon usage inside formatting
function Layers(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
    )
}

export default AdInnovationHub;
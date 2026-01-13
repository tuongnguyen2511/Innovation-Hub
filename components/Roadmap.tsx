import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Implementation Roadmap
          </h2>
          <p className="mt-4 text-xl text-gray-300">
            A phased approach to full automation and optimization.
          </p>
        </div>

        <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gray-700 -translate-y-1/2 z-0"></div>

            <div className="grid lg:grid-cols-3 gap-8 relative z-10">
                {/* Step 1 */}
                <RoadmapStep 
                    step="01"
                    title="Build Objective"
                    focus="Shaping"
                    items={[
                        "Target ACOS",
                        "Max GMV - Revenue",
                        "Target IS (Impression Share)",
                        "Target Order / Maximize Order",
                        "Set Budget limits & Logic"
                    ]}
                    agents={["Atlas", "Hermes", "Jarvis"]}
                    color="border-red-500"
                    bgColor="bg-red-500"
                />

                {/* Step 2 */}
                <RoadmapStep 
                    step="02"
                    title="Self-Enhance"
                    focus="Enhance"
                    items={[
                        "Auto-choose Product, Keyword, Audience",
                        "Auto-create structured campaigns",
                        "Auto-apply bidding for objectives",
                        "Apply structure via historical data"
                    ]}
                    agents={["Atlas", "Hermes", "Aegis", "Jarvis"]}
                    color="border-green-500"
                    bgColor="bg-green-500"
                />

                {/* Step 3 */}
                <RoadmapStep 
                    step="03"
                    title="Auto Monitoring"
                    focus="Integration"
                    items={[
                        "Scan & exclude inefficient keywords",
                        "Hourly drive bid, placement & inventory",
                        "Auto-monitoring via multiple factors (Ranking, CR, Budget)",
                        "Human: Quality control"
                    ]}
                    agents={["All Agents"]}
                    color="border-purple-500"
                    bgColor="bg-purple-500"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

const RoadmapStep = ({ step, title, focus, items, agents, color, bgColor }: { step: string, title: string, focus: string, items: string[], agents: string[], color: string, bgColor: string }) => (
    <div className={`bg-gray-800 rounded-2xl p-8 border-t-4 ${color} shadow-xl flex flex-col h-full hover:bg-gray-750 transition-colors`}>
        <div className="flex justify-between items-start mb-6">
            <div>
                <span className={`text-xs font-bold uppercase tracking-widest ${bgColor} px-2 py-1 rounded text-white`}>Step {step}</span>
                <h3 className="text-2xl font-bold mt-2">{title}</h3>
                <span className="text-gray-400 text-sm font-medium">Phase: {focus}</span>
            </div>
        </div>
        
        <ul className="space-y-3 mb-8 flex-grow">
            {items.map((item, idx) => (
                <li key={idx} className="flex items-start text-gray-300 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-gray-500 mr-2 flex-shrink-0" />
                    {item}
                </li>
            ))}
        </ul>

        <div className="pt-6 border-t border-gray-700">
            <p className="text-xs text-gray-500 uppercase mb-2">Powered By</p>
            <div className="flex flex-wrap gap-2">
                {agents.map((agent) => (
                    <span key={agent} className="px-3 py-1 bg-gray-700 rounded-full text-xs font-semibold text-white">
                        {agent}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

export default Roadmap;
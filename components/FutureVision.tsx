import React from 'react';
import { Database, LineChart, Target, PieChart, Users, Zap } from 'lucide-react';

const FutureVision: React.FC = () => {
  return (
    <section id="future" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Outcome Box */}
        <div className="group bg-primary rounded-3xl p-8 md:p-12 text-white overflow-hidden relative shadow-2xl transition-all hover:shadow-primary/50">
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center relative z-10">
                <div>
                    <h3 className="text-3xl font-bold mb-6">Outcome & Far Future</h3>
                    <div className="space-y-4">
                        <div className="flex items-start group/item">
                            <Zap className="h-6 w-6 text-accent mr-4 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                            <p className="text-lg text-gray-200">Improve productivity of Performance team in the next 2-3 years.</p>
                        </div>
                         <div className="flex items-start group/item">
                            <Zap className="h-6 w-6 text-accent mr-4 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                            <p className="text-lg text-gray-200">Save time on manual implementation & invest in learning/development.</p>
                        </div>
                         <div className="flex items-start group/item">
                            <Zap className="h-6 w-6 text-accent mr-4 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                            <p className="text-lg text-gray-200">End-to-end digital fulfillment solution integration.</p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 lg:mt-0 relative">
                     {/* Simplified Venn Diagram Representation */}
                     <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors duration-300">
                        <div className="text-center font-bold text-xl mb-4 text-accent">AI Agent Hub</div>
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="bg-white/20 p-4 rounded-lg hover:scale-105 transition-transform cursor-default">Sale Channels<br/><span className="text-xs opacity-75">(Amazon, Wayfair)</span></div>
                            <div className="bg-white/20 p-4 rounded-lg hover:scale-105 transition-transform cursor-default">DSP<br/><span className="text-xs opacity-75">(Google, Meta)</span></div>
                            <div className="bg-white/20 p-4 rounded-lg hover:scale-105 transition-transform cursor-default">Affiliate Network</div>
                            <div className="bg-white/20 p-4 rounded-lg hover:scale-105 transition-transform cursor-default">Internal System</div>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FutureVision;
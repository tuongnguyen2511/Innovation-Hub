import React from 'react';
import { AlertTriangle, TrendingDown, Clock, Layers, FileX, Shuffle, ArrowDownCircle } from 'lucide-react';

const ProblemStatement: React.FC = () => {
  return (
    <section id="overview" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Current Challenges
          </h2>
          <p className="mt-4 text-xl text-gray-500 mb-6">
            Identifying bottlenecks in our current Advertising and Operations workflows.
          </p>
          <a 
            href="#advertising-hub"
            className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-green-600 transition-colors animate-bounce"
          >
            <ArrowDownCircle className="h-5 w-5" />
            See how our AI Agents solve this
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Advertising Hub Problems */}
          <div className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="bg-red-50 p-6 border-b border-red-100 transition-colors group-hover:bg-red-100">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
                  <TrendingDown className="h-6 w-6 text-red-600 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Advertising Hub Issues</h3>
              </div>
            </div>
            <div className="p-8">
              <ul className="space-y-6">
                <li className="flex items-start group/item">
                  <AlertTriangle className="h-6 w-6 text-red-400 mt-0.5 flex-shrink-0 group-hover/item:text-red-500 transition-colors" />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">Funnel Focus Limitation</h4>
                    <p className="mt-1 text-gray-500">Heavily focused on lower funnel behavior (Sponsored Ads), missing broader opportunities.</p>
                  </div>
                </li>
                <li className="flex items-start group/item">
                  <Shuffle className="h-6 w-6 text-red-400 mt-0.5 flex-shrink-0 group-hover/item:text-red-500 transition-colors" />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">Fragmented Data</h4>
                    <p className="mt-1 text-gray-500">Ads data is scattered, making holistic analysis difficult.</p>
                  </div>
                </li>
                 <li className="flex items-start group/item">
                  <Clock className="h-6 w-6 text-red-400 mt-0.5 flex-shrink-0 group-hover/item:text-red-500 transition-colors" />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">Manual & Reactive</h4>
                    <p className="mt-1 text-gray-500">Time-consuming performance checks and manual bidding. Lack of strategic long-term planning.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Listing OPS Problems */}
          <div className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
             <div className="bg-orange-50 p-6 border-b border-orange-100 transition-colors group-hover:bg-orange-100">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 rounded-lg group-hover:bg-orange-200 transition-colors">
                  <Layers className="h-6 w-6 text-orange-600 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Listing OPS & Promotion</h3>
              </div>
            </div>
            <div className="p-8">
              <ul className="space-y-6">
                 <li className="flex items-start group/item">
                  <FileX className="h-6 w-6 text-orange-400 mt-0.5 flex-shrink-0 group-hover/item:text-orange-500 transition-colors" />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">Manual Processes</h4>
                    <p className="mt-1 text-gray-500">Non-standardized processes with tasks performed manually.</p>
                  </div>
                </li>
                <li className="flex items-start group/item">
                  <Clock className="h-6 w-6 text-orange-400 mt-0.5 flex-shrink-0 group-hover/item:text-orange-500 transition-colors" />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">Inefficient Verification</h4>
                    <p className="mt-1 text-gray-500">Takes significant time to recheck and collect information.</p>
                  </div>
                </li>
                 <li className="flex items-start group/item">
                  <Shuffle className="h-6 w-6 text-orange-400 mt-0.5 flex-shrink-0 group-hover/item:text-orange-500 transition-colors" />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">System Fragmentation</h4>
                    <p className="mt-1 text-gray-500">Data and systems are disconnected, leading to errors and delays.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
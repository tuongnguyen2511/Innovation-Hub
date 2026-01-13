import React from 'react';
import { Package, RefreshCw, AlertOctagon, Link } from 'lucide-react';

const MerchantHub: React.FC = () => {
  return (
    <section id="merchant-center" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Merchant Center Hub
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Streamlining product management and system integration.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
            {/* Flow Diagram */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
                
                {/* Node 1 */}
                <div className="group bg-green-100 p-8 rounded-2xl border-2 border-green-200 w-full md:w-1/3 text-center relative z-10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                        <Package className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Product Management</h3>
                    <p className="text-sm text-gray-600 mb-4">(Improvement)</p>
                    <ul className="text-left text-sm space-y-2 text-gray-700">
                        <li className="flex items-start"><span className="mr-2 text-green-600">•</span> All-in-one feed management (content, image)</li>
                        <li className="flex items-start"><span className="mr-2 text-green-600">•</span> Real-time updates</li>
                        <li className="flex items-start"><span className="mr-2 text-green-600">•</span> Auto error detection (missing titles, mismatch types)</li>
                    </ul>
                </div>

                {/* Connector Arrow 1 */}
                <div className="hidden md:flex flex-col items-center justify-center w-1/3 opacity-60">
                    <div className="h-0.5 w-full bg-red-300 border-t-2 border-dashed border-red-400 animate-pulse"></div>
                </div>
                 {/* Mobile Arrow */}
                 <div className="md:hidden h-12 w-0.5 bg-red-300 border-l-2 border-dashed border-red-400 animate-pulse"></div>

                {/* Central Node (TBU) */}
                <div className="group bg-yellow-100 p-8 rounded-2xl border-2 border-yellow-200 w-full md:w-1/4 text-center relative z-10 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                    <h3 className="text-2xl font-black text-yellow-700 group-hover:animate-pulse">TBU</h3>
                    <span className="text-xs text-yellow-600 mt-2">Central Processing</span>
                </div>

                {/* Connector Arrow 2 */}
                <div className="hidden md:flex flex-col items-center justify-center w-1/3 opacity-60">
                    <div className="h-0.5 w-full bg-red-300 border-t-2 border-dashed border-red-400 animate-pulse"></div>
                    <ArrowRightIcon className="text-red-400 -mt-3 ml-auto animate-pulse" />
                </div>
                 {/* Mobile Arrow */}
                 <div className="md:hidden h-12 w-0.5 bg-red-300 border-l-2 border-dashed border-red-400 animate-pulse"></div>

                {/* Node 3 */}
                <div className="group bg-red-100 p-8 rounded-2xl border-2 border-red-200 w-full md:w-1/3 text-center relative z-10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                     <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                        <Link className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Integration</h3>
                    <ul className="text-left text-sm space-y-2 text-gray-700 mt-4">
                        <li className="flex items-start"><span className="mr-2 text-red-600">•</span> Integrate with Inventory (Stock status)</li>
                        <li className="flex items-start"><span className="mr-2 text-red-600">•</span> Integrate with Ads Hub</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

function ArrowRightIcon(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    )
}

export default MerchantHub;
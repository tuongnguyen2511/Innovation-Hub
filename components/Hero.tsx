import React from 'react';
import { ArrowRight, Database, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-primary overflow-hidden min-h-screen flex items-center">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-secondary rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float-delayed"></div>
        <div className="absolute -bottom-32 left-1/4 w-80 h-80 bg-accent rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse-slow"></div>
        <svg className="absolute inset-0 h-full w-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" className="animate-pulse" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center text-white bg-white/10 rounded-full p-1 pr-4 sm:text-base lg:text-sm xl:text-base hover:bg-white/20 transition-colors duration-300 cursor-default">
              <span className="px-3 py-0.5 text-white text-xs font-semibold leading-5 uppercase tracking-wide bg-accent rounded-full shadow-lg">
                Confidential
              </span>
              <span className="ml-4 text-sm">07/2025 | Data & Digital</span>
            </div>
            <h1 className="mt-4 text-4xl tracking-tight font-extrabold text-white sm:mt-5 sm:leading-none lg:mt-6 lg:text-5xl xl:text-6xl">
              Innovation Project <br className="hidden md:inline" />
              <span className="text-accent inline-block hover:scale-105 transition-transform duration-300 origin-left">Hub</span>
            </h1>
            <p className="mt-3 text-base text-gray-300 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              Revolutionizing marketing strategy through the synergy of Human expertise and AI Agents.
              Integrating Advertising Hub and Merchant Center for seamless automation.
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#advertising-hub"
                  className="group flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  Explore Overview
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#advertising-hub"
                  className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-white/10 hover:bg-white/20 md:py-4 md:text-lg md:px-10 backdrop-blur-sm transition-all duration-300"
                >
                  Meet the Agents
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-2xl lg:max-w-md transform hover:scale-[1.02] transition-transform duration-500">
              <div className="relative block w-full bg-white/95 backdrop-blur rounded-lg overflow-hidden p-8 border border-white/20">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="group bg-blue-50 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-blue-100 transition-colors duration-300">
                        <Database className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform duration-300" />
                        <h3 className="font-bold text-gray-800">Unified Data</h3>
                    </div>
                    <div className="group bg-green-50 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-green-100 transition-colors duration-300">
                        <Cpu className="h-10 w-10 text-secondary mb-2 group-hover:rotate-12 transition-transform duration-300" />
                        <h3 className="font-bold text-gray-800">AI Agents</h3>
                    </div>
                 </div>
                 <div className="mt-6">
                    <h3 className="text-xl font-bold text-primary mb-2">Core Solutions</h3>
                    <ul className="space-y-3">
                        <li className="flex items-center text-gray-600 group cursor-default">
                            <span className="w-2 h-2 bg-accent rounded-full mr-2 group-hover:scale-150 transition-transform"></span>
                            Advertising Innovation Hub
                        </li>
                        <li className="flex items-center text-gray-600 group cursor-default">
                            <span className="w-2 h-2 bg-accent rounded-full mr-2 group-hover:scale-150 transition-transform"></span>
                            Merchant Center Hub
                        </li>
                    </ul>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
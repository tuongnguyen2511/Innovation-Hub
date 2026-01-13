import React from 'react';
import { MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
            <div className="bg-accent p-4 rounded-full mb-6 animate-bounce">
                <MessageCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Q&A</h2>
            <p className="text-gray-400 mb-8 max-w-lg">
                Have questions about the Innovation Project Hub, AI Agents, or the Roadmap? 
                Let's discuss the future of our digital strategy.
            </p>
            <div className="text-sm text-gray-500">
                &copy; 2025 Innovation Project Hub. Confidential. Data & Digital Team.
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState } from 'react';
import { Download, MessageSquare, X, Calendar } from 'lucide-react';

const PersistentCTA = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 shadow-2xl z-50 border-t-4 border-blue-400">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="hidden lg:block">
            <h3 className="font-semibold text-lg">Ready to transform your data challenges into business wins?</h3>
            <p className="text-blue-100 text-sm">Available for full-time opportunities starting May 2025</p>
          </div>
          <div className="lg:hidden">
            <h3 className="font-semibold">Let's connect!</h3>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <a
            href="https://customer-assets.emergentagent.com/job_portfolio-faang/artifacts/9xh8wtir_Resume_SAI.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm"
            data-testid="persistent-resume-cta"
          >
            <Download size={16} className="mr-2" />
            <span className="hidden sm:inline">Download</span> Resume
          </a>
          
          <a
            href="https://calendly.com/saikat1327"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-colors text-sm"
            data-testid="persistent-calendly-cta"
          >
            <Calendar size={16} className="mr-2" />
            <span className="hidden sm:inline">Schedule</span> Chat
          </a>
          
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center px-4 py-2 border border-white text-white font-medium rounded-lg hover:bg-white/10 transition-colors text-sm"
            data-testid="persistent-contact-cta"
          >
            <MessageSquare size={16} className="mr-2" />
            Contact
          </button>

          <button
            onClick={() => setIsVisible(false)}
            className="text-white hover:text-gray-300 transition-colors ml-4"
            data-testid="close-persistent-cta"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersistentCTA;
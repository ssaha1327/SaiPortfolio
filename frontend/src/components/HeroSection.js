import React from 'react';
import { Download, Mail, ExternalLink, FileText } from 'lucide-react';

const HeroSection = ({ personalInfo }) => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToResume = () => {
    const element = document.getElementById('resume');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {personalInfo.name}
              </h1>
              <h2 className="text-xl lg:text-2xl text-blue-600 font-medium">
                Data & Business Analyst | MBA Candidate
              </h2>
              <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium">
                "Turning messy data into actionable business strategy"
              </p>
              <div className="flex items-center space-x-4 text-gray-600">
                <span>{personalInfo.location}</span>
                <span>•</span>
                <span>{personalInfo.email}</span>
                <span>•</span>
                <span className="text-blue-600 font-medium">Open to Full-Time Opportunities</span>
              </div>
              
              {/* Key Impact Metrics */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Impact at a Glance</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">15%</div>
                    <div className="text-sm text-gray-600">Planning Error Reduction</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">$80K+</div>
                    <div className="text-sm text-gray-600">Client Launch Value</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">40%</div>
                    <div className="text-sm text-gray-600">ETL Efficiency Gain</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">20%</div>
                    <div className="text-sm text-gray-600">Cost Reduction</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToResume}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                data-testid="view-resume-btn"
              >
                <FileText size={20} className="mr-2" />
                View Resume
              </button>
              
              <a
                href="https://customer-assets.emergentagent.com/job_portfolio-faang/artifacts/9xh8wtir_Resume_SAI.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-900 transition-colors shadow-lg"
                data-testid="download-cv-btn"
              >
                <Download size={20} className="mr-2" />
                View/Download CV
              </a>

              <button
                onClick={scrollToContact}
                className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                data-testid="contact-me-btn"
              >
                <Mail size={20} className="mr-2" />
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                data-testid="linkedin-link"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                data-testid="github-link"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              <a
                href={personalInfo.portfolio_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                data-testid="portfolio-link"
              >
                <ExternalLink size={24} />
              </a>
            </div>
          </div>

          {/* Professional Photo */}
          <div className="lg:order-first">
            <div className="relative">
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full blur-3xl opacity-30 scale-110"></div>
              
              <div className="relative w-80 h-80 mx-auto rounded-full overflow-hidden shadow-xl border-4 border-white/80 backdrop-blur-sm">
                <img
                  src="/saikat-profile.jpg"
                  alt="Saikat Saha - Professional Headshot"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out filter brightness-110 contrast-105"
                  style={{
                    filter: 'brightness(1.05) contrast(1.05) saturate(1.1)'
                  }}
                />
                {/* Subtle overlay for enhanced depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 rounded-full"></div>
              </div>
              
              {/* Enhanced status indicator */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-green-400 to-green-600 w-10 h-10 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-green-300 rounded-full animate-pulse shadow-inner"></div>
              </div>
              
              {/* Subtle floating elements for visual interest */}
              <div className="absolute top-8 -left-8 w-6 h-6 bg-blue-200 rounded-full opacity-60 animate-float"></div>
              <div className="absolute bottom-12 -left-6 w-4 h-4 bg-indigo-200 rounded-full opacity-40 animate-float-delay"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-80 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>
    </section>
  );
};

export default HeroSection;
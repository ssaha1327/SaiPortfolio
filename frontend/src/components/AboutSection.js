import React from 'react';
import { Award, BookOpen, Target, Zap } from 'lucide-react';

const AboutSection = ({ about }) => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {about}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Mission</h3>
                  <p className="text-gray-700">
                    Leveraging advanced analytics and data science to solve complex business challenges and drive strategic decision-making.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Passion</h3>
                  <p className="text-gray-700">
                    Transforming raw data into actionable insights that create measurable business impact and operational excellence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <Award className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">4+ Years</h3>
              <p className="text-gray-600 text-sm">Professional Experience</p>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg text-center">
              <BookOpen className="w-8 h-8 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">MBA Candidate</h3>
              <p className="text-gray-600 text-sm">Business Analytics Focus, Supply Chain Management</p>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg text-center">
              <Award className="w-8 h-8 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Lean Six Sigma</h3>
              <p className="text-gray-600 text-sm">Green Belt Certified</p>
            </div>

            <div className="bg-pink-50 p-6 rounded-lg text-center">
              <Target className="w-8 h-8 text-pink-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">15-20%</h3>
              <p className="text-gray-600 text-sm">Cost Reduction Achieved</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <blockquote className="text-xl text-gray-700 italic max-w-3xl mx-auto">
            "Outside of academics and work, I pursue fitness and music, believing that a balanced lifestyle enhances creativity and problem-solving abilities."
          </blockquote>
          <p className="text-gray-500 mt-4">Personal Philosophy</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
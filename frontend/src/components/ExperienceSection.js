import React from 'react';
import { Building, MapPin, Calendar, ChevronRight } from 'lucide-react';

const ExperienceSection = ({ experience }) => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            4+ years of experience in business analysis, financial modeling, and BI reporting across manufacturing, consulting, and academia.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200 lg:left-1/2 lg:-ml-px"></div>

          <div className="space-y-12">
            {experience.map((job, index) => (
              <div
                key={job.company}
                className={`relative flex items-start lg:justify-center lg:items-center ${
                  index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 w-3 h-3 bg-blue-600 rounded-full lg:left-1/2 lg:-ml-1.5">
                  <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping absolute inset-0"></div>
                </div>

                {/* Content */}
                <div className={`ml-12 lg:ml-0 lg:w-5/12 ${index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'}`}>
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {job.position}
                      </h3>
                      <div className="flex items-center text-blue-600 font-medium mb-2">
                        <Building size={16} className="mr-2" />
                        {job.company}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm space-x-4">
                        <div className="flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Calendar size={14} className="mr-1" />
                          {job.duration}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {job.description.map((item, i) => (
                        <li key={i} className="flex items-start text-gray-700">
                          <ChevronRight size={16} className="mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
import React from 'react';
import { 
  BarChart3, 
  Code, 
  Cog, 
  Cloud, 
  Database, 
  TrendingUp,
  Zap,
  Target,
  Download,
  ExternalLink,
  Users,
  Calendar
} from 'lucide-react';

const SkillsSection = ({ skills }) => {
  const getIconForCategory = (category) => {
    switch (category.toLowerCase()) {
      case 'analytics & bi':
        return <BarChart3 className="w-6 h-6" />;
      case 'programming & data':
        return <Code className="w-6 h-6" />;
      case 'process improvement':
        return <Target className="w-6 h-6" />;
      case 'cloud & data systems':
        return <Cloud className="w-6 h-6" />;
      default:
        return <Database className="w-6 h-6" />;
    }
  };

  const getColorForCategory = (category) => {
    switch (category.toLowerCase()) {
      case 'analytics & bi':
        return 'text-blue-600 bg-blue-100';
      case 'programming & data':
        return 'text-green-600 bg-green-100';
      case 'process improvement':
        return 'text-purple-600 bg-purple-100';
      case 'cloud & data systems':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Skills & Technical Proficiency
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive expertise across analytics, programming, and process improvement methodologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {skills.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${getColorForCategory(skillGroup.category)}`}>
                {getIconForCategory(skillGroup.category)}
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {skillGroup.category}
              </h3>
              
              <ul className="space-y-2">
                {skillGroup.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-gray-700 text-sm flex items-center"
                  >
                    <div className={`w-2 h-2 rounded-full mr-3 ${getColorForCategory(skillGroup.category).split(' ')[1].replace('bg-', 'bg-')}`}></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Certifications & Achievements
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Lean Six Sigma</h4>
              <p className="text-gray-600 text-sm mb-4">Green Belt Certified</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="/downloads/lean-six-sigma-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-green-100 text-green-700 text-xs rounded-lg hover:bg-green-200 transition-colors"
                  data-testid="lean-six-sigma-preview"
                >
                  <ExternalLink size={14} className="mr-1" />
                  Preview
                </a>
                <a
                  href="/downloads/lean-six-sigma-certificate.pdf"
                  download
                  className="inline-flex items-center px-3 py-2 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors"
                  data-testid="lean-six-sigma-download"
                >
                  <Download size={14} className="mr-1" />
                  Download
                </a>
              </div>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Google Data Analytics</h4>
              <p className="text-gray-600 text-sm mb-4">Professional Certificate</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="/downloads/google-data-analytics-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-blue-100 text-blue-700 text-xs rounded-lg hover:bg-blue-200 transition-colors"
                  data-testid="google-analytics-preview"
                >
                  <ExternalLink size={14} className="mr-1" />
                  Preview
                </a>
                <a
                  href="/downloads/google-data-analytics-certificate.pdf"
                  download
                  className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors"
                  data-testid="google-analytics-download"
                >
                  <Download size={14} className="mr-1" />
                  Download
                </a>
              </div>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-4">
                <Cloud className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">AWS Cloud Practitioner</h4>
              <p className="text-gray-600 text-sm mb-4">Cloud Computing Certification</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <span className="inline-flex items-center px-3 py-2 bg-orange-100 text-orange-700 text-xs rounded-lg opacity-50">
                  <ExternalLink size={14} className="mr-1" />
                  Preview (In Progress)
                </span>
                <a
                  href="/downloads/aws-cloud-practitioner-certificate.txt"
                  download
                  className="inline-flex items-center px-3 py-2 bg-orange-600 text-white text-xs rounded-lg hover:bg-orange-700 transition-colors"
                  data-testid="aws-cloud-download"
                >
                  <Download size={14} className="mr-1" />
                  Info
                </a>
              </div>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-full mb-4">
                <Database className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Snowflake</h4>
              <p className="text-gray-600 text-sm mb-4">Data Platform Certified</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="/downloads/snowflake-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-purple-100 text-purple-700 text-xs rounded-lg hover:bg-purple-200 transition-colors"
                  data-testid="snowflake-preview"
                >
                  <ExternalLink size={14} className="mr-1" />
                  Preview
                </a>
                <a
                  href="/downloads/snowflake-certificate.pdf"
                  download
                  className="inline-flex items-center px-3 py-2 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 transition-colors"
                  data-testid="snowflake-download"
                >
                  <Download size={14} className="mr-1" />
                  Download
                </a>
              </div>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-600 rounded-full mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">HubSpot</h4>
              <p className="text-gray-600 text-sm mb-4">Marketing & Sales Certification</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="/downloads/hubspot-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-red-100 text-red-700 text-xs rounded-lg hover:bg-red-200 transition-colors"
                  data-testid="hubspot-preview"
                >
                  <ExternalLink size={14} className="mr-1" />
                  Preview
                </a>
                <a
                  href="/downloads/hubspot-certificate.pdf"
                  download
                  className="inline-flex items-center px-3 py-2 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors"
                  data-testid="hubspot-download"
                >
                  <Download size={14} className="mr-1" />
                  Download
                </a>
              </div>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full mb-4">
                <Calendar className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Project Management</h4>
              <p className="text-gray-600 text-sm mb-4">Professional Certificate</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="/downloads/project-management-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-indigo-100 text-indigo-700 text-xs rounded-lg hover:bg-indigo-200 transition-colors"
                  data-testid="project-management-preview"
                >
                  <ExternalLink size={14} className="mr-1" />
                  Preview
                </a>
                <a
                  href="/downloads/project-management-certificate.pdf"
                  download
                  className="inline-flex items-center px-3 py-2 bg-indigo-600 text-white text-xs rounded-lg hover:bg-indigo-700 transition-colors"
                  data-testid="project-management-download"
                >
                  <Download size={14} className="mr-1" />
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="text-center bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
            <TrendingUp className="w-12 h-12 mx-auto mb-4" />
            <h4 className="text-2xl font-bold mb-2">15%</h4>
            <p className="text-blue-100">Planning Error Reduction</p>
          </div>

          <div className="text-center bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg">
            <Zap className="w-12 h-12 mx-auto mb-4" />
            <h4 className="text-2xl font-bold mb-2">40%</h4>
            <p className="text-green-100">ETL Cycle Time Reduction</p>
          </div>

          <div className="text-center bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg">
            <Cog className="w-12 h-12 mx-auto mb-4" />
            <h4 className="text-2xl font-bold mb-2">60%</h4>
            <p className="text-purple-100">Team Efficiency Improvement</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
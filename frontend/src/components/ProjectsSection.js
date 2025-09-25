import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, Star, Crown, Award, TrendingUp } from 'lucide-react';

const ProjectsSection = ({ projects }) => {
  const flagshipProjects = projects.filter(p => p.flagship);
  const supportingProjects = projects.filter(p => !p.flagship);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Case Studies & Impact Stories
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Data-driven solutions that delivered measurable business impact across supply chain optimization, 
            financial forecasting, and large-scale analytics. Each project showcases strategic decision-making 
            under constraints.
          </p>
        </div>

        {/* Flagship Projects */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Crown className="w-6 h-6 text-yellow-500 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Flagship Projects</h3>
            <Crown className="w-6 h-6 text-yellow-500 ml-3" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
          {flagshipProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white border-2 border-yellow-200 rounded-lg shadow-lg hover:shadow-xl transition-all group relative overflow-hidden"
            >
              {/* Flagship Badge */}
              <div className="absolute top-4 left-4 z-10">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                  <Crown size={12} className="mr-1" />
                  FLAGSHIP
                </div>
              </div>
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-lg h-48">
                <img
                  src={project.thumbnail_image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    // Fallback to gradient with letter if image fails to load
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center" style={{display: 'none'}}>
                  <div className="text-4xl font-bold text-blue-600">
                    {project.category.charAt(0).toUpperCase()}
                  </div>
                </div>
                {project.featured && (
                  <div className="absolute top-4 right-4">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  </div>
                )}
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-blue-600 font-medium text-sm mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-gray-700 text-sm line-clamp-3">
                    {project.problem}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Links */}
                <div className="flex items-center justify-between">
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    View Details
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                  
                  <div className="flex space-x-2">
                    {project.github_link && (
                      <a
                        href={project.github_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                        title="View on GitHub"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.colab_link && (
                      <a
                        href={project.colab_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                        title="Open in Colab"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>

        {/* Supporting Projects */}
        {supportingProjects.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-center mb-8">
              <Award className="w-5 h-5 text-blue-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">Supporting Projects & Specialized Skills</h3>
            </div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {supportingProjects.slice(0, 8).map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow group"
                >
                  <div className="mb-3">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {project.title}
                    </h4>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Link
                      to={`/projects/${project.id}`}
                      className="text-blue-600 hover:text-blue-700 text-xs font-medium"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="text-center">
          <Link
            to="/projects"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            data-testid="view-all-projects-btn"
          >
            View Complete Project Portfolio
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
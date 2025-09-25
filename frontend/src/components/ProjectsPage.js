import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Filter, Search, Star, ArrowRight, Github, ExternalLink } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTool, setSelectedTool] = useState('all');

  const categories = ['all', 'sql-analytics', 'automation', 'forecasting', 'optimization', 'analytics', 'data-engineering', 'visualization', 'process-improvement'];
  const tools = ['all', 'Python', 'SQL', 'Tableau', 'Excel', 'Power BI', 'Spark', 'R'];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(`${API}/projects`);
        setProjects(response.data);
        setFilteredProjects(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    let filtered = projects;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    // Filter by tool
    if (selectedTool !== 'all') {
      filtered = filtered.filter(project => 
        project.tools.some(tool => tool.toLowerCase().includes(selectedTool.toLowerCase()))
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        project.tools.some(tool => tool.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredProjects(filtered);
  }, [projects, selectedCategory, selectedTool, searchTerm]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            All Projects
          </h1>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive showcase of data analytics, business intelligence, and process improvement projects with detailed methodologies and quantifiable results.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                data-testid="projects-search"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                data-testid="category-filter"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Tool Filter */}
            <div>
              <select
                value={selectedTool}
                onChange={(e) => setSelectedTool(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                data-testid="tool-filter"
              >
                {tools.map(tool => (
                  <option key={tool} value={tool}>
                    {tool === 'all' ? 'All Tools' : tool}
                  </option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center text-gray-600">
              <Filter size={20} className="mr-2" />
              <span>{filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        {/* Featured Projects Banner */}
        {selectedCategory === 'all' && !searchTerm && !selectedTool !== 'all' && (
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-4">Featured Projects</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {projects.filter(p => p.featured).map(project => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="bg-white/10 backdrop-blur-sm p-4 rounded-lg hover:bg-white/20 transition-all"
                >
                  <div className="flex items-center mb-2">
                    <Star className="w-4 h-4 text-yellow-300 mr-2" />
                    <h3 className="font-semibold truncate">{project.title}</h3>
                  </div>
                  <p className="text-blue-100 text-sm">{project.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow group"
              data-testid={`project-card-${project.id}`}
            >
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
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  </div>
                )}
                {project.privacy_note && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded backdrop-blur-sm bg-white/90">
                      Synthetic Data
                    </div>
                  </div>
                )}
                {/* Overlay for better badge visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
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

                {/* Tools Used */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Tools Used:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded">
                        +{project.tools.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      #{tag}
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

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedTool('all');
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-16">
          <Link
            to="/"
            className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
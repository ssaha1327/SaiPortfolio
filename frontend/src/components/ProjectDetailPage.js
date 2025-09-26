import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  Download, 
  Eye, 
  Tag,
  Settings,
  Target,
  Lightbulb,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await axios.get(`${API}/projects/${projectId}`);
        setProject(response.data);

        // Fetch related projects (same category, excluding current)
        const relatedResponse = await axios.get(`${API}/projects?category=${response.data.category}`);
        const related = relatedResponse.data.filter(p => p.id !== projectId).slice(0, 3);
        setRelatedProjects(related);

        setLoading(false);
      } catch (error) {
        console.error('Error fetching project:', error);
        setLoading(false);
      }
    };

    if (projectId) {
      fetchProject();
    }
  }, [projectId]);

  const handleDownloadTracking = async (artifactId) => {
    try {
      await axios.post(`${API}/analytics/download/${artifactId}`);
    } catch (error) {
      console.error('Error tracking download:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
          <p className="text-gray-600 mb-6">The project you're looking for doesn't exist.</p>
          <Link to="/projects" className="text-blue-600 hover:text-blue-700">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to="/projects"
              className="inline-flex items-center text-blue-100 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Projects
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <span className="px-3 py-1 bg-white/20 text-white rounded-full text-sm">
                  {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                </span>
                {project.featured && (
                  <span className="ml-3 px-3 py-1 bg-yellow-500/20 text-yellow-200 rounded-full text-sm flex items-center">
                    <Eye size={14} className="mr-1" />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold mb-4">
                {project.title}
              </h1>
              
              <p className="text-xl text-blue-100 mb-6">
                {project.subtitle}
              </p>

              {/* Action buttons removed - consolidated to single button below */}
            </div>

            {/* Project Hero Image Placeholder */}
            <div className="relative">
              <div className="w-full h-64 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <div className="text-6xl font-bold text-white/50">
                  {project.category.charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Privacy Note */}
            {project.privacy_note && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-orange-900 mb-1">Privacy Note</h4>
                  <p className="text-orange-800 text-sm">{project.privacy_note}</p>
                </div>
              </div>
            )}

            {/* Problem Statement */}
            <section className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Target className="w-6 h-6 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Problem Statement</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{project.problem}</p>
            </section>

            {/* Approach */}
            <section className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Settings className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Approach & Methodology</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{project.approach}</p>
            </section>

            {/* Outcome */}
            <section className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Outcome & Impact</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{project.outcome}</p>
            </section>

            {/* What I Learned */}
            <section className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Lightbulb className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Key Learnings</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{project.what_learned}</p>
            </section>

            {/* Embedded Visualizations */}
            {(project.tableau_embed || project.powerbi_embed) && (
              <section className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Interactive Visualizations</h2>
                
                {project.tableau_embed && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Interactive Tableau Dashboard</h3>
                    <div className="relative w-full bg-gray-50 rounded-lg p-4">
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                          <p className="text-sm text-gray-500">Loading Tableau Dashboard...</p>
                        </div>
                      </div>
                      <iframe
                        src={project.tableau_embed}
                        className="relative z-10 w-full h-[600px] border-0 rounded-lg bg-white"
                        title="Tableau Dashboard"
                        allowFullScreen
                        frameBorder="0"
                        scrolling="no"
                        onLoad="this.previousElementSibling.style.display='none'"
                      />
                    </div>
                    <div className="mt-3 text-center">
                      <p className="text-sm text-gray-500 mb-2">
                        Interactive dashboard - explore the visualizations above
                      </p>
                      <p className="text-xs text-gray-400">
                        If the dashboard doesn't load above, 
                        <a 
                          href={project.tableau_link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-blue-600 hover:underline ml-1"
                        >
                          click here to open it in Tableau Public
                        </a>
                      </p>
                    </div>
                  </div>
                )}

                {project.powerbi_embed && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Power BI Report</h3>
                    <div className="relative pb-9/16">
                      <iframe
                        src={project.powerbi_embed}
                        className="w-full h-96 border border-gray-200 rounded"
                        title="Power BI Report"
                      />
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Conditional Action Section */}
            {!project.hide_view_project ? (
              <section className="bg-white p-8 rounded-lg shadow-md text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">View Project Details</h2>
                {project.github_link ? (
                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    <ExternalLink size={20} className="mr-3" />
                    View Project
                  </a>
                ) : project.colab_link ? (
                  <a
                    href={project.colab_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-8 py-4 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors shadow-lg"
                  >
                    <ExternalLink size={20} className="mr-3" />
                    View Project
                  </a>
                ) : (
                  <div className="text-gray-500 italic">
                    Project documentation available upon request
                  </div>
                )}
              </section>
            ) : project.tableau_link ? (
              <section className="bg-white p-8 rounded-lg shadow-md text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore Interactive Dashboard</h2>
                <a
                  href={project.tableau_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-medium rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 shadow-lg"
                >
                  <ExternalLink size={20} className="mr-3" />
                  View Tableau Dashboard
                </a>
              </section>
            ) : null}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Info</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Tools & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded flex items-center"
                      >
                        <Tag size={12} className="mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Projects</h3>
                
                <div className="space-y-4">
                  {relatedProjects.map((relatedProject) => (
                    <Link
                      key={relatedProject.id}
                      to={`/projects/${relatedProject.id}`}
                      className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <h4 className="font-medium text-gray-900 mb-1 hover:text-blue-600">
                        {relatedProject.title}
                      </h4>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {relatedProject.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>

                <Link
                  to="/projects"
                  className="block mt-4 text-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  View All Projects →
                </Link>
              </div>
            )}

            {/* Contact CTA */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Interested in This Work?</h3>
              <p className="text-blue-100 text-sm mb-4">
                Let's discuss how similar methodologies can be applied to your business challenges.
              </p>
              <Link
                to="/#contact"
                className="inline-block w-full text-center bg-white text-blue-600 font-medium py-2 px-4 rounded hover:bg-gray-100 transition-colors"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
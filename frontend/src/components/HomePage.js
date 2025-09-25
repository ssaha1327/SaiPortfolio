import React, { useEffect, useState } from 'react';
import axios from 'axios';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import TestimonialsSection from './TestimonialsSection';
import ResumeSection from './ResumeSection';
import ContactSection from './ContactSection';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch portfolio data
        const portfolioResponse = await axios.get(`${API}/portfolio`);
        setPortfolioData(portfolioResponse.data);

        // Fetch featured projects
        const projectsResponse = await axios.get(`${API}/projects?featured=true`);
        setFeaturedProjects(projectsResponse.data);

        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Portfolio</h2>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <HeroSection personalInfo={portfolioData.personal_info} />
      <AboutSection about={portfolioData.about} />
      <ProjectsSection projects={featuredProjects} />
      <ExperienceSection experience={portfolioData.experience} />
      <SkillsSection skills={portfolioData.skills} />
      <TestimonialsSection />
      <ResumeSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;
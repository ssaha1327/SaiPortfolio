import React from 'react';
import { Calendar, Clock, ArrowRight, BookOpen, TrendingUp, Target, Zap } from 'lucide-react';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "How I Used Forecasting to Reduce Planning Errors by 15%",
      excerpt: "Deep dive into the machine learning approach that transformed Sumitomo's inventory allocation strategy. Learn about the trade-offs between model complexity and interpretability.",
      category: "Forecasting",
      readTime: "6 min read",
      date: "2024-08-15",
      tags: ["Python", "Prophet", "ARIMA", "Business Impact"],
      featured: true
    },
    {
      id: 2,
      title: "Lessons from Optimizing a Supply Chain Network",
      excerpt: "Why linear programming isn't just math - it's strategic thinking. How we achieved 15-20% cost reduction by reframing facility location as a decision science problem.",
      category: "Optimization", 
      readTime: "8 min read",
      date: "2024-07-20",
      tags: ["Excel Solver", "OR-Tools", "Strategy"],
      featured: true
    },
    {
      id: 3,
      title: "Top 5 Mistakes Analysts Make in Dashboard Design",
      excerpt: "From Tableau fails to Power BI wins - what I learned building executive dashboards at Capgemini. Spoiler: it's not about the charts, it's about the decisions.",
      category: "Visualization",
      readTime: "5 min read", 
      date: "2024-06-10",
      tags: ["Tableau", "Power BI", "UX", "Stakeholder Management"],
      featured: true
    },
    {
      id: 4,
      title: "Scaling Data Quality: From Informatica to Culture Change",
      excerpt: "Technical solutions are only 30% of data quality problems. Here's how we tackled the other 70% through process design and stakeholder alignment.",
      category: "Data Engineering",
      readTime: "7 min read",
      date: "2024-05-25",
      tags: ["Informatica IDQ", "Data Governance", "Process Improvement"],
      featured: false
    },
    {
      id: 5,
      title: "Apache Spark for Financial Analytics: Lessons Learned",
      excerpt: "Processing millions of transactions taught me that big data isn't just about scale - it's about asking the right questions at the right granularity.",
      category: "Big Data",
      readTime: "9 min read",
      date: "2024-04-15", 
      tags: ["Spark", "PySpark", "Financial Analytics", "Architecture"],
      featured: false
    }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Insights & Thought Leadership
          </h1>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Practical insights from transforming data into business strategy. Real projects, real decisions, real impact.
          </p>
        </div>

        {/* Featured Articles */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <TrendingUp className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Featured Articles</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-xs">
                      <Clock size={12} className="mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-500 text-xs">
                      <Calendar size={12} className="mr-1" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    
                    <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm group-hover:translate-x-1 transition-transform">
                      Read More
                      <ArrowRight size={14} className="ml-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <BookOpen className="w-6 h-6 text-gray-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Recent Articles</h2>
          </div>
          
          <div className="space-y-6">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-blue-200 hover:border-blue-400"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                        {post.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-xs">
                        <Calendar size={12} className="mr-1" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center text-gray-500 text-xs">
                        <Clock size={12} className="mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button className="ml-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm hover:translate-x-1 transition-all">
                    Read
                    <ArrowRight size={14} className="ml-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-lg">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Get notified when I publish new insights on data analytics, business strategy, and decision-making frameworks.
            </p>
            <div className="flex max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button className="px-6 py-3 bg-blue-500 hover:bg-blue-400 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Back to Portfolio */}
        <div className="text-center mt-12">
          <a
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
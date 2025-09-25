import React from 'react';
import { Quote, Star, User, Building, Award } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      title: "Professor of Operations Management",
      company: "Mason School of Business, William & Mary",
      image: "/images/testimonials/placeholder-1.jpg",
      quote: "Saikat's forecasting model directly improved our understanding of advanced analytics applications in supply chain. His ability to translate complex statistical concepts into actionable business insights is exceptional.",
      project: "Financial Forecasting & Analytics Labs",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "CFO",
      company: "Sumitomo Drive Technologies",
      image: "/images/testimonials/placeholder-2.jpg",
      quote: "Saikat's forecasting model reduced our planning errors by 15% and directly improved inventory allocation across multiple regions. His collaborative approach with stakeholders was outstanding.",
      project: "Financial Forecasting & Market Analysis",
      rating: 5
    },
    {
      id: 3,
      name: "Jennifer Park",
      title: "Senior Business Analyst",
      company: "Capgemini",
      image: "/images/testimonials/placeholder-3.jpg",
      quote: "Working with Saikat on the HP and Kohler dashboards showed me what's possible when you combine technical skills with business acumen. His automation scripts achieved 100% reporting accuracy.",
      project: "BI & Product Strategy Consulting",
      rating: 5
    },
    {
      id: 4,
      name: "Prof. David Kim",
      title: "Director, Analytics Program",
      company: "Mason School of Business",
      image: "/images/testimonials/placeholder-4.jpg",
      quote: "Saikat's teaching effectiveness improved classroom efficiency by 35%. His ability to create reusable frameworks and explain complex concepts clearly makes him an exceptional future leader.",
      project: "Graduate Assistant - Data Analytics",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Colleagues & Leaders Say
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Testimonials from CFOs, professors, and senior business leaders who've seen the impact of data-driven decision making firsthand.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="w-8 h-8 text-blue-200" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 mb-6 text-lg leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              {/* Project Context */}
              <div className="mb-4">
                <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                  <Award size={14} className="mr-2" />
                  {testimonial.project}
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mr-4">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.title}</div>
                  <div className="flex items-center text-sm text-blue-600">
                    <Building size={14} className="mr-1" />
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Data Challenges?
            </h3>
            <p className="text-gray-600 mb-6">
              Let's discuss how analytical thinking and business acumen can drive measurable impact in your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://calendly.com/saikatsaha/30min-discussion"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
              >
                Schedule a Discussion
              </a>
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
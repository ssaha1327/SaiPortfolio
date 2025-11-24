import React from 'react';
import { Download, FileText, ExternalLink, Eye } from 'lucide-react';

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Download my complete resume or view the interactive version below.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Resume Actions */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="https://customer-assets.emergentagent.com/job_portfolio-faang/artifacts/9xh8wtir_Resume_SAI.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
              data-testid="download-resume-btn"
            >
              <Download size={20} className="mr-2" />
              View/Download Resume
            </a>
            
            <a
              href="https://tinyurl.com/saikatport"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
              data-testid="view-portfolio-btn"
            >
              <ExternalLink size={20} className="mr-2" />
              View Original Portfolio
            </a>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center px-8 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              data-testid="print-resume-btn"
            >
              <FileText size={20} className="mr-2" />
              Print Resume
            </button>
          </div>

          {/* Interactive Resume */}
          <div className="bg-white border-2 border-gray-200 rounded-lg shadow-lg p-8 mb-8" data-testid="interactive-resume">
            {/* Header */}
            <div className="text-center mb-8 pb-6 border-b-2 border-gray-200">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Saikat Saha</h1>
              <p className="text-lg text-blue-600 font-medium mb-4">Data & Business Intelligence Analyst | MBA Candidate</p>
              <div className="flex flex-wrap justify-center gap-4 text-gray-600">
                <span>Atlanta, GA</span>
                <span>•</span>
                <span>+1-804-791-8050</span>
                <span>•</span>
                <span>ssaha@wm.edu</span>
                <span>•</span>
                <a href="https://www.linkedin.com/in/saikat-saha14/" className="text-blue-600 hover:underline">LinkedIn</a>
                <span>•</span>
                <a href="https://tinyurl.com/saikat1327port" className="text-blue-600 hover:underline">Portfolio</a>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">Summary</h2>
              <p className="text-gray-700 leading-relaxed">
                Data-driven MBA candidate with 4+ years of experience in business analysis, financial modeling, and BI reporting across manufacturing, consulting, and academia. Skilled in Excel (VBA, pivot tables, macros), SQL, Python, Tableau, and Power BI with proven ability to automate workflows, build KPIs, and deliver insights that improve decision-making. Certified Lean Six Sigma Green Belt with expertise in root cause analysis, process improvement, and metric development.
              </p>
            </div>

            {/* Professional Experience */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">Professional Experience</h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">Graduate Assistant - Data Analytics & Business Intelligence</h3>
                      <p className="text-blue-600">Mason School of Business, William & Mary</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Sep 2024 - May 2025</p>
                      <p>Williamsburg, VA</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Delivered Excel (VBA, pivot tables, macros) and Python analytics labs for 40+ MBA students, creating reusable templates that improved classroom efficiency by 35%.</li>
                    <li>Taught students to build Excel-based financial models using linear programming (Solver) to minimize/maximize functions such as cost, revenue, profit, and headcount, enabling adaptive data-driven decision-making.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">Financial / Business Analyst Intern</h3>
                      <p className="text-blue-600">Sumitomo Drive Technologies</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Jun 2024 - Aug 2024</p>
                      <p>Chesapeake, VA</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Collaborated with CFO and stakeholders to address a 6-month forecasting lag by integrating external shipment data (FedEx, UPS, Amazon) into Python models (FB Prophet, ARIMA, SARIMAX) with SQL integration, reducing planning errors by 15% and improving inventory allocation.</li>
                    <li>Automated ETL workflows (Python, SQL Alchemy, Pandas) that transformed sales and supply chain datasets, reducing reporting cycle times by 40% and increasing data reliability.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">Consultant - BI & Product Strategy</h3>
                      <p className="text-blue-600">Capgemini</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Aug 2021 - Jul 2023</p>
                      <p>Kolkata, India</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Designed Tableau dashboards and Excel-based statistical models that provided executives with real-time workforce visibility, improving resource allocation by 15% across HP and Kohler projects.</li>
                    <li>Implemented Go and Python automation scripts for data processing, achieving 100% reporting accuracy and enabling developers to focus on additional client product requirements.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">Sr. Software Engineer</h3>
                      <p className="text-blue-600">Capgemini</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Sep 2019 - Aug 2021</p>
                      <p>Gandhinagar, India</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Designed and maintained SQL-based backend systems (DDL, stored procedures, query optimization) for healthcare applications, supporting $80K+ client launches and increasing product renewals by 30%.</li>
                    <li>Automated QA pipelines using Python and Selenium, accelerating release cycles by 50% while ensuring regulatory compliance and maintaining product reliability for Terumo BCT healthcare systems.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">Education</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">MBA, Business Analytics & Supply Chain</h3>
                    <p className="text-blue-600">Mason School of Business, William & Mary</p>
                  </div>
                  <div className="text-right text-gray-600 text-sm">
                    <p>Aug 2023 - May 2025</p>
                    <p>Williamsburg, VA</p>
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">Bachelors of Technology</h3>
                    <p className="text-blue-600">Vellore Institute of Technology</p>
                  </div>
                  <div className="text-right text-gray-600 text-sm">
                    <p>Sep 2015 - May 2019</p>
                    <p>Vellore, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">Skills & Technical Proficiency</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Analytics & Programming</h4>
                  <p className="text-gray-700 text-sm">SQL (MySQL, PostgreSQL, SQL Server, BigQuery), Python (Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Statsmodels, Prophet, XGBoost)</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Data Visualization</h4>
                  <p className="text-gray-700 text-sm">Tableau, Power BI, Excel (pivot tables, macros, VBA)</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Process Improvement</h4>
                  <p className="text-gray-700 text-sm">Lean Six Sigma Green Belt, Root Cause Analysis, Value Stream Mapping, DMAIC</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Certifications</h4>
                  <p className="text-gray-700 text-sm">Google Data Analytics, SnowFlake, Python, HubSpot, AWS Cloud Practitioner (ongoing)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Resume Stats */}
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="text-2xl font-bold text-blue-600">4+</h4>
              <p className="text-gray-700 text-sm">Years Experience</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="text-2xl font-bold text-green-600">15%</h4>
              <p className="text-gray-700 text-sm">Error Reduction</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="text-2xl font-bold text-purple-600">40%</h4>
              <p className="text-gray-700 text-sm">Efficiency Gain</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <h4 className="text-2xl font-bold text-orange-600">$80K+</h4>
              <p className="text-gray-700 text-sm">Client Launches</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
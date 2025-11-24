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
              href="https://tinyurl.com/saikat1327port"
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
                      <h3 className="font-semibold text-gray-900">Data & Business Intelligence Analyst</h3>
                      <p className="text-blue-600">VroomBricks Inc.</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Aug 2025 - Present</p>
                      <p>Hampton, VA</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Built AI-powered admin dashboards (Power BI, Tableau) to track transaction progress, user engagement funnels, and stakeholder responsiveness, reducing deal bottlenecks by identifying delays caused by relocation concierges, attorneys, and lenders.</li>
                    <li>Prototyped Agentic AI workflows (Lang Chain, Lang Graph) for automated reminders and predictive deadline management, improving calendar adherence and cutting missed task deadlines by 25%.</li>
                    <li>Applied ML models (clustering, forecasting, anomaly detection) on property and transaction data to surface drop-off points, forecast workload peaks, and recommend interventions that improved conversion rates and reduced average transaction completion time.</li>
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
                    <li>Forecasting lacked seasonality insights. Engineered machine learning pipelines (Prophet, ARIMA, XGBoost) in Python with SQL-based data extraction from NetSuite, cutting error margin below 15%.</li>
                    <li>Manual reporting delayed insights. Automated ETL workflows in Python (Pandas, SQL Alchemy) for data cleaning and transformation, reducing reporting cycle time by 40%.</li>
                    <li>Executives lacked real-time visibility. Designed interactive Power BI dashboards integrating Salesforce & NetSuite, improving supply chain planning and boosting on-time fulfillment by 10%.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">Consultant - BI & Product Strategy</h3>
                      <p className="text-blue-600">Capgemini (Hewlett Packard & Kohler Corp, US)</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Aug 2021 - Jul 2023</p>
                      <p>Kolkata, India</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Executives lacked performance insights. Created Tableau dashboards & Excel-based statistical models, improving workforce allocation decisions by 15%.</li>
                    <li>Manual processes consumed 15+ hours/week. Implemented Go & Python automation scripts for data processing, achieving 100% reporting accuracy and freeing analysts for strategic analysis.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">Sr. Software Engineer</h3>
                      <p className="text-blue-600">Capgemini (Terumo BCT, US)</p>
                    </div>
                    <div className="text-right text-gray-600 text-sm">
                      <p>Sep 2019 - Aug 2021</p>
                      <p>Gandhinagar, India</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Client required healthcare app launches within months. Developed full-stack solutions (.NET, SQL, C#) with automated QA testing in Selenium, enabling $80K+ launches and increasing renewals by 30%.</li>
                    <li>Manual QA slowed releases. Created automated testing pipelines, cutting release cycles by 50% while ensuring product reliability.</li>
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

            {/* Key Projects & Research */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">Key Projects & Research</h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">AnalytIQ - Self-Correcting AI Assistant</h3>
                      <p className="text-blue-600 text-sm">(Lang Chain + Lang Graph)</p>
                    </div>
                    <div className="text-right">
                      <a 
                        href="https://huggingface.co/spaces/saikat1327/AnalytIQ_Smart_AgenticAI"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        View Demo
                      </a>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Built an Agentic AI app that performs RAG-based reasoning with Guardrails and Human-in-the-Loop (HITL) oversight for explainable analytics.</li>
                    <li>Enabled autonomous data insights and task self-correction, improving decision-support accuracy by 40%.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">AI Career Assistant - Interactive Digital Twin</h3>
                      <p className="text-blue-600 text-sm">(Lang Chain + OpenAI SDK)</p>
                    </div>
                    <div className="text-right">
                      <a 
                        href="https://huggingface.co/spaces/saikat1327/saikat_career_conversation_ai_agent"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Try Assistant
                      </a>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Built an AI-powered career twin using Lang Chain and OpenAI SDK, enabling real-time conversations about my projects, achievements, and analytics expertise.</li>
                    <li>Designed to showcase personalized retrieval (RAG), context memory, and natural dialogue orchestration, creating an immersive portfolio experience for recruiters and collaborators.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">Skills & Technical Proficiency</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Agentic AI & GenAI</h4>
                  <p className="text-gray-700 text-sm">Multi-Agent Systems, Lang Chain, Lang Graph, Retrieval-Augmented Generation (RAG), Prompt Engineering, Vector Databases (Pinecone, FAISS), Generative AI (LLMs like GPT-4, Claude, Gemini)</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Analytics & Programming</h4>
                  <p className="text-gray-700 text-sm">SQL (MySQL, PostgreSQL, SQL Server, BigQuery), Python (Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Statsmodels, Prophet, XGBoost)</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Data Visualization</h4>
                  <p className="text-gray-700 text-sm">Tableau, Power BI, Excel (pivot tables, macros, VBA)</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Certifications</h4>
                  <p className="text-gray-700 text-sm">Google Data Analytics, SnowFlake, Python, HubSpot, AWS Cloud Practitioner (ongoing), Lean Six Sigma Green Belt</p>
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
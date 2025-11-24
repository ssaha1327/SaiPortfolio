import React from 'react';
import { Brain, Zap, Settings } from 'lucide-react';

const AgenticAISection = () => {
  return (
    <section id="agentic-ai" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Brain className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Agentic AI Systems — Live Interactive Projects
            </h2>
            <Zap className="w-8 h-8 text-yellow-500 ml-3" />
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Explore my cutting-edge AI systems built with LangChain, LangGraph, and OpenAI SDK. 
            These are fully functional applications you can interact with right here on the page.
          </p>
        </div>

        {/* AI Applications */}
        <div className="space-y-16">
          {/* AnalytIQ Application */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="p-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <div className="flex items-center mb-4">
                <Settings className="w-6 h-6 mr-3" />
                <h3 className="text-2xl font-bold">AnalytIQ — Self-Correcting AI Assistant</h3>
              </div>
              <p className="text-blue-100 leading-relaxed">
                AnalytIQ — A self-correcting analytics agent built with LangChain + LangGraph, featuring RAG, guardrails, and human-in-the-loop oversight. Designed to autonomously reason, retrieve, validate, and self-correct with over 40% improvement in decision-support accuracy.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-100 rounded-full text-sm font-medium">
                  LangChain
                </span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-100 rounded-full text-sm font-medium">
                  LangGraph
                </span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-100 rounded-full text-sm font-medium">
                  RAG
                </span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-100 rounded-full text-sm font-medium">
                  Self-Correction
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="relative bg-gray-50 rounded-lg overflow-hidden">
                <iframe 
                  src="https://huggingface.co/spaces/saikat1327/AnalytIQ_Smart_AgenticAI" 
                  width="100%" 
                  height="820px" 
                  style={{border: 'none', borderRadius: '12px'}}
                  title="AnalytIQ - Self-Correcting AI Assistant"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* AI Career Assistant Application */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="p-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
              <div className="flex items-center mb-4">
                <Brain className="w-6 h-6 mr-3" />
                <h3 className="text-2xl font-bold">AI Career Assistant — Interactive Digital Twin</h3>
              </div>
              <p className="text-emerald-100 leading-relaxed">
                AI Career Assistant — My interactive digital twin built using LangChain + OpenAI SDK. It provides real-time conversations about my background, projects, achievements, and analytics expertise using personalized RAG and context memory.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-100 rounded-full text-sm font-medium">
                  LangChain
                </span>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-100 rounded-full text-sm font-medium">
                  OpenAI SDK
                </span>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-100 rounded-full text-sm font-medium">
                  RAG
                </span>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-100 rounded-full text-sm font-medium">
                  Context Memory
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="relative bg-gray-50 rounded-lg overflow-hidden">
                <iframe 
                  src="https://saikat1327-saikat-career-conversation-ai-agent.hf.space" 
                  width="100%" 
                  height="820px" 
                  style={{border: 'none', borderRadius: '12px', marginTop: '40px'}}
                  title="AI Career Assistant - Interactive Digital Twin"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Call-to-Action */}
        <div className="text-center mt-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Experience AI-Powered Analytics
            </h3>
            <p className="text-gray-600 mb-6">
              These applications demonstrate real-world implementations of agentic AI systems with 
              self-correction capabilities, RAG-based reasoning, and human-in-the-loop oversight.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center text-blue-600">
                <Settings className="w-5 h-5 mr-2" />
                <span className="font-medium">Self-Correcting Logic</span>
              </div>
              <div className="flex items-center text-emerald-600">
                <Brain className="w-5 h-5 mr-2" />
                <span className="font-medium">RAG-Based Reasoning</span>
              </div>
              <div className="flex items-center text-purple-600">
                <Zap className="w-5 h-5 mr-2" />
                <span className="font-medium">Real-Time Interaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgenticAISection;
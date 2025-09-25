import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import ProjectsPage from "./components/ProjectsPage";
import ProjectDetailPage from "./components/ProjectDetailPage";
import BlogPage from "./components/BlogPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PersistentCTA from "./components/PersistentCTA";

function App() {
  return (
    <div className="App min-h-screen bg-gray-50">
      <BrowserRouter>
        <Header />
        <main className="min-h-screen pb-24"> {/* Add padding for persistent CTA */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
          </Routes>
        </main>
        <Footer />
        <PersistentCTA />
      </BrowserRouter>
    </div>
  );
}

export default App;
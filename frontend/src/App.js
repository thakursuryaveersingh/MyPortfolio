import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import components
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

// Import mock data
import { 
  personalInfo, 
  skills, 
  projects, 
  experience, 
  leadership, 
  achievements, 
  education, 
  testimonials, 
  futureGoals 
} from "./data/mock";

const Portfolio = () => {
  return (
    <div className="min-h-screen">
      <Header personalInfo={personalInfo} />
      
      <main>
        <div id="hero">
          <Hero personalInfo={personalInfo} />
        </div>
        
        <About 
          personalInfo={personalInfo} 
          achievements={achievements} 
          futureGoals={futureGoals} 
        />
        
        <Projects projects={projects} />
        
        <Skills skills={skills} />
        
        <Experience 
          experience={experience} 
          education={education} 
        />
        
        <Leadership 
          leadership={leadership} 
          testimonials={testimonials} 
        />
        
        <Contact personalInfo={personalInfo} />
      </main>
      
      <Footer personalInfo={personalInfo} />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

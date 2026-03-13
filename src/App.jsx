import { useState } from 'react'
// 1. ADD THESE IMPORTS
import { BrowserRouter, Routes, Route } from 'react-router-dom'; 

import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import About from './components/About'
import Home from './components/Home'

function App() {
  return (
    <BrowserRouter>
      <div className="bg-slate-950 min-h-screen">
        <Navbar />  
        
        <Routes>
          {/* Main Home Page containing Hero and Projects */}
          <Route path="/" element={
            <>
              <Home />
              <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
                <ProjectCard title="E-commerce App" desc="A full-stack shop." tags={['React', 'Node']} />
                <ProjectCard title="AI Dashboard" desc="Data visualization." tags={['Tailwind', 'Python']} />
              </div>
              <Hero />
            </>
          } />

          {/* Specific Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/hero" element={<Hero />} />
          <Route path="/projects" element={
             <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
  <ProjectCard 
    title="E-commerce Platform" 
    desc="A full-stack shop with Stripe integration." 
    tags={['React', 'Node.js', 'MongoDB']} 
  />
  <ProjectCard 
    title="Crypto Tracker" 
    desc="Real-time dashboard for market trends." 
    tags={['Tailwind', 'Python', 'API']} 
  />
  <ProjectCard 
    title="Fitness Buddy" 
    desc="Native mobile app for workout tracking." 
    tags={['Kotlin', 'Android Studio', 'Firebase']} 
  /> 
  <ProjectCard 
    title="AI Image Gen" 
    desc="Interface for generating art via DALL-E." 
    tags={['Next.js', 'OpenAI', 'TypeScript']} 
  />
  <ProjectCard 
    title="Smart Home Hub" 
    desc="IoT controller for automated appliances." 
    tags={['React Native', 'AWS', 'Python']} 
  />
  <ProjectCard 
    title="Dev Portfolio" 
    desc="3D animated showcase of creative work." 
    tags={['Three.js', 'Framer Motion', 'Tailwind']} 
  />
  <ProjectCard 
    title="Recipe Finder" 
    desc="Search 500k+ meals with nutrition data." 
    tags={['React', 'Redux', 'Sass']} 
  />
</div>

            
          } />
        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App

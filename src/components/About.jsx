const About = () => {
  const skills = ["JavaScript (ES6+)", "React.js", "Tailwind CSS", "Node.js", "TypeScript", "Git & GitHub"];

  return (
    <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            <span className="text-cyan-400 font-mono text-2xl mr-2">01.</span> 
            About Me
          </h2>
          <div className="h-[1px] bg-slate-700 flex-grow max-w-md"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text */}
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
            <p>
              Hello! I'm a developer who enjoys creating things that live on the internet. 
              My interest in web development started back in 2020 when I decided to try 
              editing custom website themes — turns out hacking together a toggle button 
              taught me a lot about HTML & CSS!
            </p>
            <p>
              Fast-forward to today, and I’ve had the privilege of building software for 
              startups and personal clients. My main focus these days is building 
              accessible, inclusive products and digital experiences.
            </p>
            <p>Here are a few technologies I’ve been working with recently:</p>
            
            {/* Skill Tags */}
            <ul className="grid grid-cols-2 gap-3 mt-4">
              {skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-sm font-mono text-slate-300">
                  <span className="text-cyan-400 text-xs">▹</span> {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Decorative Profile Card */}
          <div className="relative group mx-auto">
            {/* Decorative Background Frame */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative w-72 h-72 md:w-80 md:h-80 bg-slate-800 rounded-lg overflow-hidden border border-white/10">
              {/* Replace the src with your actual photo */}
              <img 
                src="data:image/jpeg;base64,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" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-cyan-500/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

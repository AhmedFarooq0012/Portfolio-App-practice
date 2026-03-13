import React from 'react';

const Home = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden">
      
      {/* 1. Animated Background Gradients (The "Awesome" part) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* 2. Text Content */}
        <div className="text-left">
          <p className="text-cyan-400 font-mono text-lg mb-4 tracking-widest uppercase">
            Creative Developer
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Designing the <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Future of Web
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            I'm a Full-stack Engineer dedicated to building high-performance 
            web applications with pixel-perfect user interfaces and 
            seamless digital experiences.
          </p>

          {/* 3. Action Buttons */}
          <div className="flex flex-wrap gap-5">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold rounded-full transition-all transform hover:-translate-y-1 shadow-lg shadow-cyan-500/25"
            >
              Explore My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-slate-700 hover:border-cyan-400 text-white font-medium rounded-full transition-all"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* 4. Visual Element (Abstract Code Card) */}
        <div className="hidden lg:block">
          <div className="relative p-1 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-2xl backdrop-blur-3xl border border-white/10">
            <div className="bg-slate-900/90 p-8 rounded-xl shadow-2xl">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <pre className="text-sm font-mono leading-relaxed">
                <code className="text-purple-400">const</code> <code className="text-cyan-300">Developer</code> = {'{'} <br />
                &nbsp;&nbsp;name: <code className="text-yellow-200">'Alex'</code>,<br />
                &nbsp;&nbsp;skills: [<code className="text-yellow-200">'React'</code>, <code className="text-yellow-200">'Tailwind'</code>],<br />
                &nbsp;&nbsp;hardWorker: <code className="text-orange-400">true</code>,<br />
                &nbsp;&nbsp;quickLearner: <code className="text-orange-400">true</code><br />
                {'}'};
              </pre>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;

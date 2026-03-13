const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-slate-900 text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-cyan-400 font-mono mb-4">Hi, my name is</h2>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Ahmed Dev. <br />
          <span className="text-slate-400">I build digital experiences.</span>
        </h1>
        <p className="max-w-lg mx-auto text-slate-400 text-lg mb-10">
          I'm a software engineer specializing in building modern web applications 
          using React and Tailwind CSS.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all shadow-lg shadow-cyan-500/20">
            View Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

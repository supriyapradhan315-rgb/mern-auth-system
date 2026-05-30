import React from "react";

function Home() {

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10">

        <nav className="flex items-center justify-between px-10 py-6 border-b border-white/10 backdrop-blur-xl">

          <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
            MERN AUTH
          </h1>

          <div className="flex gap-4">

            <button className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all">
              Profile
            </button>

            <button className="px-5 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-all">
              Logout
            </button>

          </div>
        </nav>

        <div className="px-10 py-20">

          <div className="max-w-[800px]">

            <p className="text-cyan-400 font-semibold tracking-widest mb-5">
              FULL STACK AUTHENTICATION SYSTEM
            </p>

            <h1 className="text-7xl font-black leading-tight mb-8">

              Welcome To Your

              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text">
                MERN Dashboard
              </span>

            </h1>

            <p className="text-slate-400 text-xl leading-relaxed mb-10 max-w-[700px]">
              A beautiful full stack authentication system built using
              MongoDB, Express, React and Node.js with modern UI,
              secure login and professional dashboard experience.
            </p>

            <div className="flex gap-5">

              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-105 transition-all duration-300 shadow-2xl shadow-cyan-500/30">
                Explore Dashboard
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/20 transition-all duration-300">
                View Profile
              </button>

            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-20">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl hover:translate-y-[-5px] transition-all duration-300">

              <div className="text-5xl mb-4">
                🔐
              </div>

              <h2 className="text-2xl font-bold mb-3">
                Secure Authentication
              </h2>

              <p className="text-slate-400">
                JWT based secure login and registration system.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl hover:translate-y-[-5px] transition-all duration-300">

              <div className="text-5xl mb-4">
                ⚡
              </div>

              <h2 className="text-2xl font-bold mb-3">
                Fast Performance
              </h2>

              <p className="text-slate-400">
                Optimized MERN stack architecture for smooth experience.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl hover:translate-y-[-5px] transition-all duration-300">

              <div className="text-5xl mb-4">
                🎨
              </div>

              <h2 className="text-2xl font-bold mb-3">
                Modern UI Design
              </h2>

              <p className="text-slate-400">
                Premium glassmorphism inspired professional interface.
              </p>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
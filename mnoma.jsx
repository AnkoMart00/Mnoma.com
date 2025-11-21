import React, { useState, useEffect } from 'react';
import { Terminal, Gamepad2, Code, Mail, User, ExternalLink, Github, Twitter, ChevronDown, Youtube, Instagram } from 'lucide-react';

// Utility for sound effect simulation (visual feedback only in this version)
const useTypingEffect = (words, speed = 150, pause = 2000) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (index >= words.length) {
        setIndex(0);
        return; 
    }

    const timeout = setTimeout(() => {
      const currentWord = words[index];
      
      if (reverse) {
        setText(currentWord.substring(0, subIndex - 1));
        setSubIndex((prev) => prev - 1);
      } else {
        setText(currentWord.substring(0, subIndex + 1));
        setSubIndex((prev) => prev + 1);
      }

      if (!reverse && subIndex === currentWord.length) {
        setTimeout(() => setReverse(true), pause);
      } else if (reverse && subIndex === 0) {
        setReverse(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, reverse ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, speed, pause]);

  return text;
};

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredCard, setHoveredCard] = useState(null);
  
  // Specific colors based on the provided image
  const colors = {
    bg: '#0a0f1e',      // Deep Navy
    cyan: '#2dd4bf',    // Bright Cyan
    cyanDark: '#0f766e', // Darker Cyan for depth
    orange: '#f97316',  // Bright Orange
    yellow: '#fbbf24',  // Yellow highlight
    white: '#ffffff',
    platformBlue: '#0ea5e9' // The platform color
  };

  const roles = ["FULL STACK DEV", "PIXEL ARTIST", "UI DESIGNER", "GAME DEV"];
  const typingText = useTypingEffect(roles);

  const projects = [
    {
      id: 1,
      title: "RETRO QUEST",
      type: "Web Game",
      desc: "A browser-based RPG built with React and Phaser. Features custom sprite work and procedural generation.",
      stats: { xp: "2000", stack: "React" },
      color: "border-cyan-400"
    },
    {
      id: 2,
      title: "CYBER SHOP",
      type: "E-Commerce",
      desc: "Full stack MERN shop with a cyberpunk aesthetic. Stripe integration and real-time inventory.",
      stats: { xp: "4500", stack: "Node.js" },
      color: "border-purple-500"
    },
    {
      id: 3,
      title: "PIXEL EDITOR",
      type: "Tooling",
      desc: "Browser-based pixel art creation tool. Export to PNG/GIF and local storage saving.",
      stats: { xp: "3200", stack: "Canvas API" },
      color: "border-green-500"
    }
  ];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-cyan-400 selection:text-black overflow-x-hidden" style={{ backgroundColor: colors.bg }}>
      {/* Font Imports */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Share+Tech+Mono&display=swap');
        
        .font-retro { font-family: 'Press Start 2P', cursive; }
        .font-mono-tech { font-family: 'Share+Tech+Mono', monospace; }
        
        .pixel-border {
          box-shadow: 
            -4px 0 0 0 #000,
            4px 0 0 0 #000,
            0 -4px 0 0 #000,
            0 4px 0 0 #000;
        }
        
        .pixel-text-shadow {
          text-shadow: 4px 4px 0px #0f766e;
        }

        .crt-scanline {
          background: linear-gradient(
            to bottom,
            rgba(255,255,255,0),
            rgba(255,255,255,0) 50%,
            rgba(0,0,0,0.1) 50%,
            rgba(0,0,0,0.1)
          );
          background-size: 100% 4px;
        }
        
        .glitch-hover:hover {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }

        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: #0d1b2a; 
        }
        ::-webkit-scrollbar-thumb {
          background: #f97316; 
          border: 2px solid #0d1b2a;
        }
      `}</style>

      {/* Navigation HUD */}
      <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4 pointer-events-none">
        <div className="max-w-6xl mx-auto flex justify-between items-start pointer-events-auto">
          <div 
            onClick={() => scrollTo('home')}
            className="bg-black/80 border-2 border-cyan-400 p-2 cursor-pointer hover:scale-105 transition-transform pixel-border"
          >
            <span className="font-retro text-xs md:text-sm text-cyan-400">MNOMA.SYS</span>
          </div>

          <div className="hidden md:flex gap-4 bg-black/80 border-2 border-orange-500 p-2 pixel-border">
            {['projects', 'about', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`font-retro text-xs px-4 py-2 transition-colors hover:bg-orange-500 hover:text-black ${activeSection === item ? 'text-orange-500 bg-orange-500/10' : 'text-white'}`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Button (Simplified) */}
          <button className="md:hidden bg-orange-500 border-2 border-white text-black p-2 font-bold pixel-border">
             MENU
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-20" 
             style={{ 
               backgroundImage: `linear-gradient(${colors.cyanDark} 1px, transparent 1px), linear-gradient(90deg, ${colors.cyanDark} 1px, transparent 1px)`, 
               backgroundSize: '40px 40px',
               perspective: '500px'
             }}>
        </div>
        
        <div className="z-10 flex flex-col items-center text-center p-4">
          {/* Logo Recreation */}
          <div className="relative mb-8 group cursor-default">
            <div className="absolute -inset-4 bg-orange-500 blur-sm opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <h1 className="font-retro text-6xl md:text-8xl lg:text-9xl text-cyan-400 relative z-10 pixel-text-shadow tracking-tighter select-none"
                style={{ 
                  WebkitTextStroke: '2px black',
                  filter: 'drop-shadow(0 0 15px rgba(45, 212, 191, 0.3))'
                }}>
              MNOMAA
            </h1>
            
            {/* The Platform */}
            <div className="mt-2 w-full h-16 md:h-24 bg-sky-500 relative mx-auto transform perspective-500 rotate-x-12 border-b-8 border-sky-700"
                 style={{
                   boxShadow: '0px 10px 0px rgba(0,0,0,0.5), 0 0 20px rgba(14, 165, 233, 0.5)',
                   maxWidth: '90%',
                   clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0% 100%)'
                 }}>
                 <div className="flex items-center justify-center h-full w-full">
                    <p className="font-mono-tech text-xl md:text-3xl text-black font-bold tracking-widest animate-pulse">
                       {typingText}<span className="animate-ping">_</span>
                    </p>
                 </div>
            </div>
          </div>

          <p className="font-mono-tech text-cyan-200/70 mt-12 max-w-md text-lg">
            Insert Coin to Start
          </p>
          
          <button 
            onClick={() => scrollTo('projects')}
            className="mt-6 animate-bounce text-orange-500 hover:text-cyan-400 transition-colors"
          >
            <ChevronDown size={40} />
          </button>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="min-h-screen py-20 px-4 relative crt-scanline">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <Gamepad2 className="text-orange-500" size={40} />
            <h2 className="font-retro text-3xl md:text-4xl text-white">SELECT LEVEL</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`bg-black border-4 ${project.color} p-2 relative transition-all duration-300 hover:-translate-y-2 group`}
                style={{ boxShadow: hoveredCard === project.id ? '10px 10px 0px rgba(0,0,0,0.5)' : '5px 5px 0px rgba(0,0,0,0.5)' }}
              >
                {/* Cartridge Label */}
                <div className="bg-gray-800 aspect-video mb-4 overflow-hidden relative border-2 border-white/10">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
                     <Terminal className="text-white/20 w-24 h-24" />
                  </div>
                  <div className={`absolute inset-0 bg-opacity-90 flex items-center justify-center transition-opacity duration-300 ${hoveredCard === project.id ? 'opacity-100' : 'opacity-0'}`} style={{backgroundColor: 'rgba(0,0,0,0.8)'}}>
                     <button className="bg-cyan-400 text-black font-retro text-xs px-4 py-2 hover:bg-white">
                       PLAY DEMO
                     </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-2">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-retro text-lg text-cyan-400 leading-tight">{project.title}</h3>
                        <span className="font-mono-tech text-xs text-orange-500 border border-orange-500 px-1 rounded">{project.type}</span>
                    </div>
                    <p className="font-mono-tech text-gray-400 text-sm mb-4 h-16 line-clamp-3">{project.desc}</p>
                    
                    {/* Stats Bar */}
                    <div className="bg-gray-900 p-2 text-xs font-mono-tech text-gray-500 flex justify-between border-t border-gray-800">
                        <span>XP: <span className="text-yellow-400">{project.stats.xp}</span></span>
                        <span>CORE: <span className="text-green-400">{project.stats.stack}</span></span>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 px-4 bg-black/30 border-y-4 border-cyan-900">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <User className="text-cyan-400" size={40} />
            <h2 className="font-retro text-3xl md:text-4xl text-white">PLAYER STATS</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* Avatar Frame */}
            <div className="w-48 h-48 bg-orange-500 p-1 shrink-0 pixel-border relative">
               <div className="w-full h-full bg-black flex items-center justify-center overflow-hidden">
                  {/* Placeholder for User Avatar */}
                  <img src="/api/placeholder/200/200" alt="Player Avatar" className="grayscale hover:grayscale-0 transition-all duration-500" />
               </div>
               <div className="absolute -bottom-6 left-0 w-full text-center">
                  <span className="bg-black text-yellow-400 text-xs font-retro px-2 py-1 border border-yellow-400">LVL 24</span>
               </div>
            </div>

            {/* Text Content */}
            <div className="flex-1 space-y-6">
                <div className="bg-gray-900/80 p-6 border-2 border-cyan-700 rounded-sm relative">
                    <p className="font-mono-tech text-lg text-gray-300 leading-relaxed">
                        <span className="text-cyan-400 font-bold">MNOMA</span> is a digital craftsman specializing in building immersive web experiences. 
                        Passionate about blending retro aesthetics with modern performance.
                        Currently equipping new skills in 3D WebGL and AI integration.
                    </p>
                    {/* Decorative Corner Pieces */}
                    <div className="absolute top-0 left-0 w-2 h-2 bg-cyan-400"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-400"></div>
                    <div className="absolute bottom-0 left-0 w-2 h-2 bg-cyan-400"></div>
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-cyan-400"></div>
                </div>

                {/* Skills Bars */}
                <div className="space-y-3 font-retro text-xs">
                    {[
                        { skill: 'Frontend', val: '90%', color: 'bg-cyan-500' },
                        { skill: 'Backend', val: '75%', color: 'bg-orange-500' },
                        { skill: 'Design', val: '85%', color: 'bg-purple-500' }
                    ].map((s) => (
                        <div key={s.skill} className="flex items-center gap-4">
                            <span className="w-24 text-white text-right">{s.skill}</span>
                            <div className="flex-1 h-4 bg-gray-800 border border-gray-700 relative">
                                <div 
                                    className={`h-full ${s.color} transition-all duration-1000`} 
                                    style={{ width: s.val }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-4 relative">
        <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8 animate-pulse">
                <Mail className="inline-block text-orange-500 mb-4" size={60} />
                <h2 className="font-retro text-3xl text-white">GAME OVER?</h2>
                <p className="font-mono-tech text-cyan-400 mt-2">CONTINUE TO CONNECT</p>
            </div>

            <div className="bg-black border-4 border-white p-8 relative pixel-border">
                <form className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="ENTER NAME" 
                        className="w-full bg-gray-900 border-2 border-gray-700 p-3 text-white font-mono-tech focus:border-cyan-400 focus:outline-none"
                    />
                    <input 
                        type="email" 
                        placeholder="ENTER EMAIL" 
                        className="w-full bg-gray-900 border-2 border-gray-700 p-3 text-white font-mono-tech focus:border-cyan-400 focus:outline-none"
                    />
                    <textarea 
                        rows="4" 
                        placeholder="INSERT MESSAGE..." 
                        className="w-full bg-gray-900 border-2 border-gray-700 p-3 text-white font-mono-tech focus:border-cyan-400 focus:outline-none"
                    ></textarea>
                    
                    <button type="button" className="w-full bg-cyan-600 text-white font-retro py-4 hover:bg-cyan-500 transition-colors border-b-4 border-cyan-800 active:border-b-0 active:mt-1">
                        SEND MESSAGE
                    </button>
                </form>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-8 mt-12">
                {[Github, Twitter, Youtube, ExternalLink, Instagram].map((Icon, i) => (
                    <a key={i} href="#" className="text-gray-500 hover:text-orange-500 transition-colors transform hover:scale-125">
                        <Icon size={32} />
                    </a>
                ))}
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 border-t-4 border-orange-500 text-center">
        <p className="font-mono-tech text-gray-600 text-sm">
            © 2024 MNOMA STUDIOS. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
};

export default App;

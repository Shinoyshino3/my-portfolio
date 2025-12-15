import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Github, Linkedin, Mail, ExternalLink, Code, Trophy, User, Send, ChevronDown,
  Terminal, Cpu, Globe, Brain, Cloud, Smartphone
} from 'lucide-react';

/**
 * ANIMATED BACKGROUND COMPONENT
 * Generates random floating particles
 */
const ParticleBackground = () => {
  // Generate stable random values for particles only once
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,      // Random horizontal position (0-100%)
      size: Math.random() * 4 + 1,    // Random size (1-5px)
      duration: Math.random() * 20 + 10, // Random speed (10-30s)
      delay: Math.random() * 5,       // Random delay
      opacity: Math.random() * 0.5 + 0.1 // Random opacity
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-teal-500"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            bottom: '-10px',
            opacity: p.opacity,
            animation: `floatUp ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}
    </div>
  );
};

// --- EXISTING HOOKS & COMPONENTS ---

const useElementOnScreen = (options) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (containerRef.current) observer.unobserve(containerRef.current);
      }
    }, options);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => { if (containerRef.current) observer.unobserve(containerRef.current); };
  }, [containerRef, options]);
  return [containerRef, isVisible];
};

const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const [ref, isVisible] = useElementOnScreen({ threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
  return (
    <div ref={ref} className={`transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-teal-500 selection:text-white overflow-x-hidden relative">
      
      {/* 1. ANIMATED BACKGROUND LAYER */}
      <ParticleBackground />
      
      {/* 2. NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 cursor-pointer group" onClick={() => scrollTo('home')}>
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">Shinoy.</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <button key={link.id} onClick={() => scrollTo(link.id)} className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${activeSection === link.id ? 'text-teal-400 bg-slate-800' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}>{link.name}</button>
                ))}
              </div>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-400 hover:text-white">
                 <div className="space-y-1.5">
                  <span className={`block w-6 h-0.5 bg-current transform transition duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`block w-6 h-0.5 bg-current transition duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`block w-6 h-0.5 bg-current transform transition duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-900 border-b border-slate-800">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="block w-full text-left px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md">{link.name}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* 3. MAIN CONTENT (Wrapped in relative z-10 to sit above particles) */}
      <div className="relative z-10">

        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
          {/* Large Static Blobs (Still keeping these for depth) */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse -z-10"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-700 -z-10"></div>
          
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center relative">
            <div className="flex-1 text-center md:text-left order-2 md:order-1 mt-8 md:mt-0">
              <AnimatedSection>
                <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-teal-400 uppercase bg-teal-400/10 rounded-full border border-teal-500/20 backdrop-blur-sm">CSE (AI) Student & Developer</div>
                <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Shinoy</span></h1>
                <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">A B.Tech Artificial Intelligence student bridging the gap between Machine Learning concepts and modern Web Development.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button onClick={() => scrollTo('projects')} className="px-8 py-3 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 transition-transform hover:-translate-y-1">View Work <Code size={18} /></button>
                  <button onClick={() => scrollTo('contact')} className="px-8 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 flex items-center justify-center gap-2 transition-transform hover:-translate-y-1">Contact Me <Mail size={18} /></button>
                </div>
                <div className="mt-10 flex items-center justify-center md:justify-start gap-6 text-slate-400">
                  <a href="#" className="hover:text-teal-400 hover:scale-110 transition-all"><Github size={24} /></a>
                  <a href="#" className="hover:text-teal-400 hover:scale-110 transition-all"><Linkedin size={24} /></a>
                  <a href="mailto:shinoyshino23@gmail.com" className="hover:text-teal-400 hover:scale-110 transition-all"><Mail size={24} /></a>
                </div>
              </AnimatedSection>
            </div>
            <div className="flex-1 flex justify-center order-1 md:order-2">
              <AnimatedSection delay={200} className="relative">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-slate-700 animate-spin-slow"></div>
                  <div className="absolute inset-4 rounded-full border-2 border-dashed border-teal-500/30 animate-spin-reverse-slow"></div>
                  <div className="absolute inset-3 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl">
                    <img src="/shinoy.jpg" alt="Shinoy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" onError={(e) => {e.target.src='https://ui-avatars.com/api/?name=Shinoy&background=0d9488&color=fff&size=256'}} />
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500"><ChevronDown size={24} /></div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="flex flex-col items-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2><div className="w-20 h-1 bg-teal-500 rounded-full"></div></div>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <AnimatedSection className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/50 hover:border-teal-500/30 transition-colors backdrop-blur-md">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2"><User className="text-teal-400" /> Who am I?</h3>
                <p className="text-slate-400 leading-relaxed mb-6">I am a Computer Science Engineering student specializing in AI. My journey involves not just coding, but understanding the logic behind intelligent systems.</p>
                <p className="text-slate-400 leading-relaxed">From building <strong>React</strong> applications to exploring <strong>Machine Learning algorithms</strong>, I love solving problems. I also have a keen interest in Cloud Computing and creative AI.</p>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: <Brain size={24} />, title: "AI & ML", desc: "Python, Regression" },
                    { icon: <Terminal size={24} />, title: "Web Dev", desc: "React, JS" },
                    { icon: <Cloud size={24} />, title: "Cloud", desc: "AWS, G-Cloud" },
                    { icon: <Globe size={24} />, title: "Networking", desc: "TCP/IP" },
                    { icon: <Cpu size={24} />, title: "Data Sci", desc: "R Programming" },
                    { icon: <Smartphone size={24} />, title: "Android", desc: "Custom ROMs" },
                  ].map((skill, index) => (
                    <div key={index} className="bg-slate-800/80 p-6 rounded-xl border border-slate-700 hover:bg-slate-700/80 hover:-translate-y-1 transition-all backdrop-blur-md">
                      <div className="text-teal-400 mb-3">{skill.icon}</div>
                      <h4 className="font-bold text-white mb-1">{skill.title}</h4>
                      <p className="text-xs text-slate-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20 bg-slate-950/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="flex flex-col items-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2><div className="w-20 h-1 bg-teal-500 rounded-full"></div></div>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Secure Campus Navigation",
                  desc: "A React-based mini-project helping students navigate campus floors with tutor search and pathfinding logic.",
                  tags: ["React", "Pathfinding", "CSS"],
                  color: "from-teal-500 to-blue-500",
                  path: "/campus-navigation"
                },
                {
                  title: "Boutique Collection Store",
                  desc: "A dedicated shopping website built for a boutique collection, featuring product showcases and modern design.",
                  tags: ["Web Dev", "E-Commerce"],
                  color: "from-purple-500 to-pink-500"
                },
                {
                  title: "Interactive Puzzle Experience",
                  desc: "A multi-page interactive website featuring logic puzzles, password authentication, and hidden content.",
                  tags: ["JS", "Logic"],
                  color: "from-blue-500 to-cyan-500"
                }
              ].map((project, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div 
                    onClick={() => project.path ? navigate(project.path) : null} 
                    className={`group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-teal-500/50 transition-all duration-300 h-full flex flex-col ${project.path ? 'cursor-pointer hover:shadow-teal-500/20 hover:shadow-lg' : ''}`}
                  >
                    <div className={`h-48 w-full bg-gradient-to-br ${project.color} opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                      <Code className="text-white opacity-50 transform group-hover:scale-110 transition-transform duration-500" size={48} />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">{project.title}</h3>
                      <p className="text-slate-400 text-sm mb-4 flex-1">{project.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-6">{project.tags.map((tag, i) => (<span key={i} className="px-2 py-1 text-xs font-medium bg-slate-800 text-teal-400 rounded-md border border-slate-700">{tag}</span>))}</div>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="flex items-center gap-1 text-sm text-slate-300"><Github size={16} /> Code</span>
                        <span className="flex items-center gap-1 text-sm text-teal-400">{project.path ? 'Click to Demo' : 'Details'} <ExternalLink size={16} /></span>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 bg-slate-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="flex flex-col items-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2><div className="w-20 h-1 bg-teal-500 rounded-full"></div></div>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <AnimatedSection className="order-2 md:order-1">
                <form className="space-y-4">
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500 transition-all" placeholder="Your Name" />
                  <input type="email" className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500 transition-all" placeholder="email@example.com" />
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500 transition-all resize-none" placeholder="Hello..."></textarea>
                  <button type="button" className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-bold shadow-lg flex items-center justify-center gap-2">Send Message <Send size={18} /></button>
                </form>
              </AnimatedSection>
              <AnimatedSection delay={200} className="order-1 md:order-2 flex flex-col justify-center space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <div className="space-y-4">
                  <a href="mailto:shinoyshino23@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors"><Mail size={18} /></div><span>shinoyshino23@gmail.com</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors"><Linkedin size={18} /></div><span>linkedin.com/in/shinoy</span>
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 bg-slate-950 border-t border-slate-900 text-center relative z-20">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Shinoy. All rights reserved. <br />Built with React & Tailwind CSS.</p>
        </footer>
      </div>

      {/* GLOBAL STYLES & ANIMATIONS */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateY(-120vh) translateX(20px); opacity: 0; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        .animate-spin-reverse-slow {
          animation: spin-reverse-slow 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
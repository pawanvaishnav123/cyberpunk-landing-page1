import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Brain,
  Network,
  Shield,
  Eye,
  Cpu,
  User,
  ChevronDown,
  Menu,
  X,
  ArrowUp,
  MessageCircle,
  Zap,
  Globe,
  Rocket,
  Send,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Github,
  Linkedin,
  Instagram,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react';

// Particle Component
const Particle = ({ delay, size, left, top }: { delay: number; size: number; left: string; top: string }) => (
  <div
    className="particle"
    style={{
      width: size,
      height: size,
      left,
      top,
      background: `radial-gradient(circle, rgba(0, 245, 255, 0.8), rgba(123, 47, 247, 0.4))`,
      animationDelay: `${delay}s`,
    }}
  />
);

// Floating Blob Component
const FloatingBlob = ({ color, size, top, left, delay }: { color: string; size: string; top: string; left: string; delay: number }) => (
  <div
    className="blob"
    style={{
      width: size,
      height: size,
      top,
      left,
      background: color,
      animationDelay: `${delay}s`,
    }}
  />
);

// Cyber Grid Background
const CyberGrid = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="cyber-grid opacity-30" />
  </div>
);

// Loading Screen Component
const LoadingScreen = ({ isLoading }: { isLoading: boolean }) => (
  <div className={`loading-screen ${!isLoading ? 'hidden' : ''}`}>
    <div className="text-center">
      <div className="relative w-24 h-24 mx-auto mb-8">
        <div className="absolute inset-0 border-4 border-cyber-primary/30 rounded-full" />
        <div className="absolute inset-0 border-4 border-transparent border-t-cyber-primary rounded-full animate-spin" />
        <Brain className="absolute inset-0 m-auto w-10 h-10 text-cyber-primary animate-pulse" />
      </div>
      <h2 className="font-orbitron text-2xl gradient-text">NEURACORE</h2>
      <p className="text-gray-400 mt-2 font-poppins">Initializing Neural Interface...</p>
    </div>
  </div>
);

// Scroll Progress Bar
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = (window.scrollY / totalHeight) * 100;
      setProgress(scrollProgress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50">
      <div
        className="h-full bg-gradient-to-r from-cyber-primary via-cyber-secondary to-cyber-accent"
        style={{ width: `${progress}%`, transition: 'width 0.1s ease-out' }}
      />
    </div>
  );
};

// Mouse Spotlight Effect
const MouseSpotlight = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="spotlight hidden lg:block"
      style={{ left: position.x, top: position.y }}
    />
  );
};

// Custom Cursor Glow
const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="cursor-glow hidden lg:block"
      style={{ left: position.x - 10, top: position.y - 10 }}
    />
  );
};

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Features', 'Timeline', 'Technology', 'Gallery', 'Contact'];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'glass py-2' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <Brain className="w-8 h-8 text-cyber-primary group-hover:animate-pulse transition-all" />
            <span className="font-orbitron text-xl font-bold gradient-text">NEURACORE</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-poppins text-gray-300 hover:text-cyber-primary animated-underline transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 glass-card rounded-lg">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block px-4 py-3 font-poppins text-gray-300 hover:text-cyber-primary hover:bg-white/5 transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    size: Math.random() * 6 + 2,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
  }));

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <CyberGrid />
      <FloatingBlob color="#7B2FF7" size="400px" top="10%" left="10%" delay={0} />
      <FloatingBlob color="#00F5FF" size="300px" top="60%" left="70%" delay={2} />
      <FloatingBlob color="#FF00FF" size="350px" top="30%" left="80%" delay={4} />

      {particles.map((p) => (
        <Particle key={p.id} {...p} />
      ))}

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-8">
            <Zap className="w-4 h-4 text-cyber-primary" />
            <span className="text-sm font-poppins text-gray-300">Next-Generation AI Robotics</span>
          </div>

          <h1 className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black mb-6 hero-title">
            <span className="block text-white">EVOLVE</span>
            <span className="block gradient-text">BEYOND HUMAN</span>
          </h1>

          <p className="font-poppins text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            "The future belongs to intelligent machines and augmented humans."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#features"
              className="btn-magnetic px-8 py-4 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-lg font-orbitron font-semibold text-white hover:shadow-lg hover:shadow-cyber-primary/50 transition-all transform hover:scale-105"
            >
              Explore Future
            </a>
            <a
              href="#contact"
              className="btn-magnetic px-8 py-4 glass neon-border rounded-lg font-orbitron font-semibold text-cyber-primary hover:bg-cyber-primary/10 transition-all transform hover:scale-105"
            >
              Join Revolution
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyber-primary" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-dark to-transparent" />
    </section>
  );
};

// About Section
const AboutSection = () => {
  const cards = [
    {
      title: 'What is a Cyborg?',
      description: 'A cyborg represents the seamless fusion of biological organisms with advanced artificial components, creating enhanced capabilities beyond natural human potential.',
      icon: <User className="w-8 h-8" />,
      gradient: 'from-cyber-primary to-cyan-400',
    },
    {
      title: 'AI Enhancement',
      description: 'Artificial Intelligence augments human cognition, enabling real-time data processing, predictive analysis, and enhanced decision-making capabilities.',
      icon: <Brain className="w-8 h-8" />,
      gradient: 'from-cyber-secondary to-purple-400',
    },
    {
      title: 'Future Possibilities',
      description: 'From neural interfaces to molecular nanobots, the future promises unprecedented human-machine symbiosis, revolutionizing healthcare, communication, and consciousness.',
      icon: <Rocket className="w-8 h-8" />,
      gradient: 'from-cyber-accent to-pink-400',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      <FloatingBlob color="#00F5FF" size="300px" top="50%" left="-10%" delay={1} />
      <FloatingBlob color="#FF00FF" size="250px" top="20%" right="-5%" delay={3} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">THE FUTURE OF</span>
            <span className="gradient-text"> HUMANITY</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            Merging biological intelligence with artificial systems to unlock unprecedented human potential
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 reveal hover-lift"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${card.gradient} mb-6`}>
                <div className="text-white">{card.icon}</div>
              </div>
              <h3 className="font-orbitron text-xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-gray-400 font-poppins leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI Intelligence',
      description: 'Advanced neural networks powering autonomous decision-making and cognitive enhancement.',
      color: 'cyan',
    },
    {
      icon: <Network className="w-8 h-8" />,
      title: 'Neural Link',
      description: 'Direct brain-computer interfaces enabling seamless human-machine communication.',
      color: 'purple',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Cyber Security',
      description: 'Quantum-resistant encryption protecting neural data and consciousness uploads.',
      color: 'pink',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Robotic Vision',
      description: 'Multi-spectral perception systems with enhanced range and real-time analysis.',
      color: 'cyan',
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Quantum Computing',
      description: 'Hyper-parallel processing enabling real-time simulation and prediction.',
      color: 'purple',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Human Enhancement',
      description: 'Bionic implants and genetic modifications for superhuman capabilities.',
      color: 'pink',
    },
  ];

  const colorClasses: Record<string, { bg: string; border: string; shadow: string; text: string }> = {
    cyan: {
      bg: 'bg-cyber-primary/10',
      border: 'hover:border-cyber-primary',
      shadow: 'hover:shadow-cyber-primary/30',
      text: 'text-cyber-primary',
    },
    purple: {
      bg: 'bg-cyber-secondary/10',
      border: 'hover:border-cyber-secondary',
      shadow: 'hover:shadow-cyber-secondary/30',
      text: 'text-cyber-secondary',
    },
    pink: {
      bg: 'bg-cyber-accent/10',
      border: 'hover:border-cyber-accent',
      shadow: 'hover:shadow-cyber-accent/30',
      text: 'text-cyber-accent',
    },
  };

  return (
    <section id="features" className="py-20 lg:py-32 relative overflow-hidden">
      <CyberGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">CORE</span>
            <span className="gradient-text"> FEATURES</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            Cutting-edge technologies defining the next era of human evolution
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];
            return (
              <div
                key={index}
                className={`glass-card rounded-2xl p-8 reveal hover-lift ${colors.border} hover:shadow-2xl ${colors.shadow} group transition-all duration-500`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-4 rounded-xl ${colors.bg} mb-6 group-hover:scale-110 transition-transform`}>
                  <div className={colors.text}>{feature.icon}</div>
                </div>
                <h3 className="font-orbitron text-xl font-bold text-white mb-4 group-hover:gradient-text transition-all">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-poppins leading-relaxed">{feature.description}</p>
                <div className="mt-6 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-transparent via-cyber-primary to-transparent transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Timeline Section
const TimelineSection = () => {
  const timeline = [
    { year: '2020', title: 'Human', description: 'The baseline of human evolution - biological consciousness with natural limitations.' },
    { year: '2025', title: 'AI Assistant', description: 'AI integration begins, assisting with daily tasks and cognitive enhancement.' },
    { year: '2030', title: 'Augmented Human', description: 'Bionic implants and neural interfaces enhance natural human capabilities.' },
    { year: '2040', title: 'Cyborg', description: 'Complete human-machine symbiosis achieving superhuman abilities.' },
    { year: '2050', title: 'Super Intelligence', description: 'Collective consciousness merging biological and artificial minds.' },
  ];

  return (
    <section id="timeline" className="py-20 lg:py-32 relative overflow-hidden">
      <FloatingBlob color="#7B2FF7" size="400px" top="30%" left="80%" delay={2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">EVOLUTION</span>
            <span className="gradient-text"> TIMELINE</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            The journey from human to superintelligence
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyber-primary via-cyber-secondary to-cyber-accent opacity-30" />

          {timeline.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-12 reveal ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                <div className="glass-card rounded-2xl p-6 hover-lift">
                  <span className="text-cyber-primary font-orbitron text-sm">{item.year}</span>
                  <h3 className="font-orbitron text-xl font-bold text-white mt-2">{item.title}</h3>
                  <p className="text-gray-400 font-poppins text-sm mt-2">{item.description}</p>
                </div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-cyber-primary border-4 border-cyber-dark shadow-lg shadow-cyber-primary/50 animate-pulse z-10" />

              <div className="w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Technology Section with Circular Progress
const TechnologySection = () => {
  const technologies = [
    { name: 'Artificial Intelligence', progress: 95, color: '#00F5FF' },
    { name: 'Machine Learning', progress: 90, color: '#7B2FF7' },
    { name: 'Computer Vision', progress: 85, color: '#FF00FF' },
    { name: 'Robotics', progress: 88, color: '#00F5FF' },
    { name: 'Cyber Security', progress: 92, color: '#7B2FF7' },
    { name: 'Neural Interface', progress: 75, color: '#FF00FF' },
  ];

  const ProgressRing = ({ progress, color }: { progress: number; color: string }) => {
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div className="relative w-32 h-32">
        <svg className="w-full h-full progress-ring">
          <circle
            className="text-white/10"
            strokeWidth="4"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="64"
            cy="64"
          />
          <circle
            className="transition-all duration-1000 ease-out"
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke={color}
            fill="transparent"
            r={radius}
            cx="64"
            cy="64"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-orbitron text-xl font-bold text-white">{progress}%</span>
        </div>
      </div>
    );
  };

  return (
    <section id="technology" className="py-20 lg:py-32 relative overflow-hidden">
      <CyberGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">TECHNOLOGY</span>
            <span className="gradient-text"> MASTERY</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            Our expertise across cutting-edge technological domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 reveal hover-lift text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center mb-6">
                <ProgressRing progress={tech.progress} color={tech.color} />
              </div>
              <h3 className="font-orbitron text-lg font-bold text-white">{tech.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Statistics Section
const StatisticsSection = () => {
  const stats = [
    { value: 10, suffix: 'M+', label: 'Neural Connections', icon: <Network className="w-6 h-6" /> },
    { value: 500, suffix: '+', label: 'Research Labs', icon: <Globe className="w-6 h-6" /> },
    { value: 99.9, suffix: '%', label: 'Security', icon: <Shield className="w-6 h-6" /> },
    { value: 24, suffix: '/7', label: 'AI Monitoring', icon: <Eye className="w-6 h-6" /> },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-secondary/20 via-cyber-dark to-cyber-primary/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 text-center reveal hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-3 rounded-xl bg-cyber-primary/10 mb-4">
                <div className="text-cyber-primary">{stat.icon}</div>
              </div>
              <div className="font-orbitron text-4xl font-bold mb-2">
                <CounterAnimation end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-400 font-poppins">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Counter Animation Hook
const CounterAnimation = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const increment = end / (duration / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current * 10) / 10);
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

// Gallery Section
const GallerySection = () => {
  const images = [
    {
      url: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Neural Interface Lab',
      category: 'Research',
    },
    {
      url: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Quantum Computing Core',
      category: 'Technology',
    },
    {
      url: 'https://images.pexels.com/photos/351265/pexels-photo-351265.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'AI Vision System',
      category: 'Robotics',
    },
    {
      url: 'https://images.pexels.com/photos/3913025/pexels-photo-3913025.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Cyber Security Hub',
      category: 'Security',
    },
    {
      url: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Human Enhancement Center',
      category: 'Biotech',
    },
    {
      url: 'https://images.pexels.com/photos/3735766/pexels-photo-3735766.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Neural Network Array',
      category: 'AI',
    },
  ];

  return (
    <section id="gallery" className="py-20 lg:py-32 relative overflow-hidden">
      <FloatingBlob color="#FF00FF" size="350px" top="10%" left="5%" delay={3} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">VISION</span>
            <span className="gradient-text"> GALLERY</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            Glimpses into our cutting-edge research and development facilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="reveal group relative overflow-hidden rounded-2xl glass-card hover-lift neon-border-animated"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-cyber-primary text-sm font-poppins">{image.category}</span>
                <h3 className="font-orbitron text-lg font-bold text-white">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Neuroscientist, MIT',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'NeuraCore has revolutionized our understanding of brain-computer interfaces. The potential for human enhancement is unprecedented.',
    },
    {
      name: 'Alex Mercado',
      role: 'AI Research Lead, Stanford',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'The quantum computing integration accelerates our neural network training by orders of magnitude. Truly groundbreaking.',
    },
    {
      name: 'Dr. Yuki Tanaka',
      role: 'Cybernetics Expert, Tokyo University',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'The seamless integration of biological and artificial systems represents a defining moment in human evolution.',
    },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <CyberGrid />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">PIONEER</span>
            <span className="gradient-text"> VOICES</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            What leading researchers say about our technology
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="glass-card rounded-2xl p-8 text-center hover-lift neon-border-animated">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-cyber-primary object-cover"
                    />
                    <blockquote className="text-gray-300 font-poppins text-lg mb-6 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <div>
                      <div className="font-orbitron text-white font-bold">{testimonial.name}</div>
                      <div className="text-cyber-primary text-sm font-poppins">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 glass rounded-full hover:bg-cyber-primary/20 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-cyber-primary" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index
                      ? 'bg-cyber-primary scale-125'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="p-3 glass rounded-full hover:bg-cyber-primary/20 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-cyber-primary" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is a neural interface?',
      answer: 'A neural interface is a direct communication pathway between an enhanced or wired brain and an external device. It enables seamless transmission of neural signals to computers, allowing for thought-controlled systems and enhanced cognitive abilities.',
    },
    {
      question: 'How safe are cybernetic enhancements?',
      answer: 'Our cybernetic enhancements undergo rigorous safety testing and clinical trials. We employ advanced biocompatible materials and fail-safe mechanisms to ensure the highest safety standards. All procedures are monitored by leading medical professionals.',
    },
    {
      question: 'Will AI replace human consciousness?',
      answer: 'Rather than replacing human consciousness, AI is designed to augment and enhance it. Our goal is symbiotic coexistence where artificial intelligence amplifies human capabilities while preserving individual identity and free will.',
    },
    {
      question: 'What is the timeline for cyborg technology?',
      answer: 'Current projections indicate widespread adoption of basic neural interfaces by 2030, advanced cybernetic systems by 2040, and full human-AI symbiosis capabilities by 2050. Early adoption programs are already underway.',
    },
    {
      question: 'How do you protect neural data privacy?',
      answer: 'Neural data is protected by quantum-resistant encryption and decentralized storage systems. We implement zero-knowledge proof verification and advanced access controls. Your thoughts remain yours alone.',
    },
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <FloatingBlob color="#00F5FF" size="300px" top="20%" right="10%" delay={1} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">FREQUENTLY</span>
            <span className="gradient-text"> ASKED</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            Everything you need to know about the future of human evolution
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-card rounded-xl overflow-hidden reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-orbitron text-white font-semibold">{faq.question}</span>
                <div className={`transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-cyber-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-cyber-primary" />
                  )}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-400 font-poppins leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      <CyberGrid />
      <FloatingBlob color="#7B2FF7" size="400px" top="50%" left="5%" delay={2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">INITIATE</span>
            <span className="gradient-text"> CONTACT</span>
          </h2>
          <p className="text-gray-400 font-poppins max-w-2xl mx-auto">
            Join the evolution. Connect with our neural network.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="reveal">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-orbitron text-2xl font-bold text-white mb-6">Send Neural Signal</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex p-4 rounded-full bg-green-500/20 mb-4">
                    <Shield className="w-8 h-8 text-green-400" />
                  </div>
                  <p className="font-orbitron text-green-400">Signal Transmitted Successfully</p>
                  <p className="text-gray-400 font-poppins mt-2">We will respond within 24 hours</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block font-poppins text-sm text-gray-400 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 cyber-input rounded-lg font-poppins text-white"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-poppins text-sm text-gray-400 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 cyber-input rounded-lg font-poppins text-white"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block font-poppins text-sm text-gray-400 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 cyber-input rounded-lg font-poppins text-white"
                      placeholder="What is this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-poppins text-sm text-gray-400 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 cyber-input rounded-lg font-poppins text-white resize-none"
                      placeholder="Transmit your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-magnetic px-8 py-4 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-lg font-orbitron font-semibold text-white hover:shadow-lg hover:shadow-cyber-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Transmit Signal</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="reveal space-y-8" style={{ animationDelay: '0.2s' }}>
            <div className="glass-card rounded-2xl p-6 hover-lift">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyber-primary/10">
                  <MapPin className="w-6 h-6 text-cyber-primary" />
                </div>
                <div>
                  <h4 className="font-orbitron text-white font-semibold">Neural Hub</h4>
                  <p className="text-gray-400 font-poppins">Silicon Valley, California</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 hover-lift">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyber-secondary/10">
                  <Mail className="w-6 h-6 text-cyber-secondary" />
                </div>
                <div>
                  <h4 className="font-orbitron text-white font-semibold">Data Link</h4>
                  <p className="text-gray-400 font-poppins">connect@neuracore.io</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 hover-lift">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyber-accent/10">
                  <Phone className="w-6 h-6 text-cyber-accent" />
                </div>
                <div>
                  <h4 className="font-orbitron text-white font-semibold">Quantum Channel</h4>
                  <p className="text-gray-400 font-poppins">+1 (888) NEURAL-01</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h4 className="font-orbitron text-white font-semibold mb-4">Connect with Neural Network</h4>
              <div className="flex gap-4">
                {[Twitter, Github, Linkedin, Instagram].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="p-3 glass rounded-lg hover:bg-cyber-primary/20 transition-all hover-lift"
                  >
                    <Icon className="w-5 h-5 text-cyber-primary" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Section
const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark to-transparent" />
      <FloatingBlob color="#7B2FF7" size="300px" top="50%" left="50%" delay={0} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-8 h-8 text-cyber-primary" />
              <span className="font-orbitron text-xl font-bold gradient-text">NEURACORE</span>
            </div>
            <p className="text-gray-400 font-poppins text-sm leading-relaxed">
              Pioneering the future of human-machine symbiosis through advanced neural interfaces and AI integration.
            </p>
          </div>

          <div>
            <h4 className="font-orbitron text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About', 'Features', 'Timeline', 'Technology', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 font-poppins text-sm hover:text-cyber-primary transition-colors animated-underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-white font-semibold mb-6">Technologies</h4>
            <ul className="space-y-3">
              {['Neural Interfaces', 'Quantum Computing', 'AI Systems', 'Cybernetics', 'Biotech'].map((tech) => (
                <li key={tech}>
                  <span className="text-gray-400 font-poppins text-sm">{tech}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-400 font-poppins text-sm mb-4">
              Subscribe for updates on human evolution
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="flex-1 px-4 py-2 cyber-input rounded-lg font-poppins text-white text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-cyber-primary rounded-lg font-orbitron text-cyber-dark text-sm hover:bg-cyber-primary/80 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 font-poppins text-sm">
            &copy; 2026 NeuraCore. All rights reserved. Evolving humanity.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-400 font-poppins text-sm hover:text-cyber-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

// Back to Top Button
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-4 glass rounded-full z-50 transition-all duration-300 hover:bg-cyber-primary/20 hover:scale-110 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
      aria-label="Back to top"
    >
      <ArrowUp className="w-6 h-6 text-cyber-primary" />
    </button>
  );
};

// Floating Chatbot Icon
const FloatingChatbot = () => (
  <button
    className="fixed bottom-24 right-8 p-4 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full z-50 shadow-lg shadow-cyber-primary/30 animate-pulse-slow hover:scale-110 transition-transform"
    aria-label="Open chatbot"
  >
    <MessageCircle className="w-6 h-6 text-white" />
  </button>
);

// Scroll Reveal Hook
const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

// Main App Component
function App() {
  const [isLoading, setIsLoading] = useState(true);

  useScrollReveal();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-dark">
      <LoadingScreen isLoading={isLoading} />
      <ScrollProgress />
      <MouseSpotlight />
      <CursorGlow />
      <Navigation />

      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <TimelineSection />
        <TechnologySection />
        <StatisticsSection />
        <GallerySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
      <FloatingChatbot />
    </div>
  );
}

export default App;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, User, Briefcase, Code, BookOpen, Mail, Github, Twitter, 
  Linkedin, Globe, Edit3, Eye, Download, Send, CheckCircle2, RefreshCw, 
  Layers, Palette, Terminal, ArrowRight, ExternalLink, MessageSquare, X, Shield, Cpu, Zap, Target
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  category: string;
}

interface PortfolioData {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  vision: string;
  email: string;
  location: string;
  avatar: string;
  theme: 'minimal' | 'cyberpunk' | 'modern' | 'warm' | 'terminal';
  skills: string[];
  projects: Project[];
  experiences: Experience[];
  blogPosts: BlogPost[];
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

const DEFAULT_MONGU_PROFILE: PortfolioData = {
  name: "Mongu Rostand Nembo",
  title: "Aspiring Software Developer | Entrepreneur | Tech Enthusiast",
  tagline: "Contributing to the development of Africa through accessible, practical and innovative digital solutions.",
  bio: "Mongu Rostand Nembo is a Cameroonian aspiring software developer and entrepreneur with a strong interest in technology, innovation and digital transformation. Passionate about using technology to develop practical solutions that address everyday challenges, particularly in education, sports and business. Through continuous learning, experimentation and personal projects, he is working towards developing digital solutions that connect people, improve access to information and create new opportunities.",
  vision: "To become a technology entrepreneur and contribute to the development of Africa through accessible, practical and innovative digital solutions.",
  email: "nemboaqeel@gmail.com",
  location: "Cameroon",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  theme: "modern",
  skills: [
    "Web Development",
    "Software Engineering",
    "Digital Entrepreneurship",
    "Educational Technology",
    "Sports Technology",
    "Innovation & Digital Solutions",
    "JavaScript",
    "HTML/CSS",
    "React"
  ],
  projects: [
    {
      id: "p1",
      title: "EduConnect Cameroon",
      subtitle: "Bridging educational resources for students",
      description: "A digital platform aimed at improving access to learning materials, study groups, and academic resources for students across Cameroon.",
      tags: ["Educational Technology", "Web Development", "Community"],
      link: "https://example.com"
    },
    {
      id: "p2",
      title: "SportSync Platform",
      subtitle: "Connecting local sports enthusiasts & events",
      description: "An innovative portal connecting local sports teams, tournaments, and fans, fostering grassroots sports development.",
      tags: ["Sports Technology", "Innovation", "Platform"],
      link: "https://example.com"
    },
    {
      id: "p3",
      title: "AfriDigital Solutions Hub",
      subtitle: "Practical business & community tools",
      description: "A collection of web tools designed to help small businesses and entrepreneurs transition to digital workflows.",
      tags: ["Digital Entrepreneurship", "Software Engineering"],
      link: "https://example.com"
    }
  ],
  experiences: [
    {
      id: "e1",
      role: "Aspiring Software Developer & Builder",
      company: "Independent Projects & Continuous Learning",
      period: "2024 — Present",
      description: "Building personal web applications, studying software engineering principles, and exploring digital entrepreneurship."
    },
    {
      id: "e2",
      role: "Technology Enthusiast & Innovator",
      company: "Tech Community Initiatives",
      period: "2023 — Present",
      description: "Exploring how technology can address everyday challenges in education, sports, and business in Africa."
    }
  ],
  blogPosts: [
    {
      id: "b1",
      title: "The Role of Software Engineering in Africa's Digital Transformation",
      date: "December 2026",
      readTime: "4 min read",
      excerpt: "How practical digital solutions in education and business can unlock new opportunities across communities.",
      category: "Innovation"
    },
    {
      id: "b2",
      title: "Learning Through Practice: My Journey as an Aspiring Developer",
      date: "November 2026",
      readTime: "3 min read",
      excerpt: "Embracing challenges, building personal projects, and turning ideas into meaningful solutions.",
      category: "Personal Growth"
    }
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('portfolify_mongu_data');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return DEFAULT_MONGU_PROFILE;
  });

  const [mode, setMode] = useState<'preview' | 'editor'>('preview');
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'vision' | 'experience' | 'blog' | 'contact'>('overview');
  
  // AI Generator state
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiPromptRole, setAiPromptRole] = useState('Software Developer & Entrepreneur');
  const [aiPromptTone, setAiPromptTone] = useState('Inspiring & Professional');
  const [aiLoading, setAiLoading] = useState(false);

  // AI Project modal
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projTopic, setProjTopic] = useState('Tech Solution for Local Communities');
  const [projLoading, setProjLoading] = useState(false);

  // Chat assistant state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', text: string}>>([
    { role: 'assistant', text: `Hello! I'm Mongu Rostand Nembo's AI assistant. Ask me anything about Mongu's vision, projects in EdTech & SportsTech, or software engineering journey!` }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    localStorage.setItem('portfolify_mongu_data', JSON.stringify(portfolio));
  }, [portfolio]);

  // AI Bio Generator handler
  const handleGenerateBio = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/gemini/generate-bio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: portfolio.name,
          role: aiPromptRole,
          skills: portfolio.skills.join(', '),
          tone: aiPromptTone,
          experience: 'Aspiring Cameroonian Tech Entrepreneur'
        })
      });
      const data = await res.json();
      if (data.professional) {
        setPortfolio(prev => ({ ...prev, bio: data.professional }));
        setAiModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to generate AI bio.');
    } finally {
      setAiLoading(false);
    }
  };

  // AI Project Generator handler
  const handleGenerateProject = async () => {
    setProjLoading(true);
    try {
      const res = await fetch('/api/gemini/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: projTopic,
          techStack: 'Web Development, React, Digital Solutions',
          keyword: 'African Innovation & Practical Impact'
        })
      });
      const data = await res.json();
      if (data.title) {
        const newProj: Project = {
          id: 'p_' + Date.now(),
          title: data.title,
          subtitle: data.subtitle,
          description: data.description,
          tags: ['Innovation', 'Software Engineering'],
          link: 'https://example.com'
        };
        setPortfolio(prev => ({ ...prev, projects: [newProj, ...prev.projects] }));
        setProjectModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to generate project.');
    } finally {
      setProjLoading(false);
    }
  };

  // Chat message handler
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          portfolioContext: {
            name: portfolio.name,
            role: portfolio.title,
            bio: portfolio.bio,
            skills: portfolio.skills
          }
        })
      });
      const data = await res.json();
      setChatMessages(prev => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'assistant', text: "Thanks for your message! You can also reach Mongu directly at nemboaqeel@gmail.com." }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Theme styling helpers
  const getThemeClasses = () => {
    switch (portfolio.theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-zinc-950 text-emerald-400 font-mono',
          nav: 'bg-zinc-900/90 border-b border-emerald-500/30 backdrop-blur-md',
          card: 'bg-zinc-900/60 border border-emerald-500/30 rounded-lg p-6 hover:border-emerald-400 transition-colors',
          accent: 'bg-emerald-500 text-zinc-950 font-bold hover:bg-emerald-400',
          textMuted: 'text-zinc-400',
          heading: 'text-emerald-300 font-bold tracking-wider'
        };
      case 'minimal':
        return {
          bg: 'bg-stone-50 text-stone-900 font-sans',
          nav: 'bg-white/80 border-b border-stone-200 backdrop-blur-md',
          card: 'bg-white border border-stone-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow',
          accent: 'bg-stone-900 text-stone-50 hover:bg-stone-800',
          textMuted: 'text-stone-500',
          heading: 'text-stone-900 font-serif'
        };
      case 'terminal':
        return {
          bg: 'bg-black text-green-500 font-mono',
          nav: 'bg-black border-b border-green-800',
          card: 'bg-black border border-green-800 rounded p-6 shadow-none',
          accent: 'bg-green-500 text-black font-bold hover:bg-green-400',
          textMuted: 'text-green-700',
          heading: 'text-green-400 font-mono'
        };
      case 'warm':
        return {
          bg: 'bg-amber-50/50 text-amber-950 font-sans',
          nav: 'bg-amber-100/80 border-b border-amber-200 backdrop-blur-md',
          card: 'bg-white/80 border border-amber-200 rounded-2xl p-6 shadow-sm',
          accent: 'bg-amber-900 text-amber-50 hover:bg-amber-800',
          textMuted: 'text-amber-700/80',
          heading: 'text-amber-950 font-serif'
        };
      case 'modern':
      default:
        return {
          bg: 'bg-slate-950 text-slate-100 font-sans',
          nav: 'bg-slate-900/80 border-b border-slate-800 backdrop-blur-md',
          card: 'bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all shadow-lg',
          accent: 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/25 shadow-lg',
          textMuted: 'text-slate-400',
          heading: 'text-slate-100 font-bold tracking-tight'
        };
    }
  };

  const t = getThemeClasses();

  return (
    <div className={`min-h-screen ${t.bg} transition-colors duration-300 flex flex-col`}>
      {/* Top Navbar Contract */}
      <header className={`sticky top-0 z-50 flex items-center justify-between gap-8 px-6 lg:px-12 py-4 ${t.nav}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
            MR
          </div>
          <span className={`text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${t.heading}`}>
            Mongu Rostand Nembo
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button onClick={() => setActiveTab('overview')} className={`hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${activeTab === 'overview' ? 'opacity-150 font-bold underline underline-offset-8' : 'opacity-70'}`}>
            Overview
          </button>
          <button onClick={() => setActiveTab('projects')} className={`hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${activeTab === 'projects' ? 'opacity-150 font-bold underline underline-offset-8' : 'opacity-70'}`}>
            Projects
          </button>
          <button onClick={() => setActiveTab('vision')} className={`hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${activeTab === 'vision' ? 'opacity-150 font-bold underline underline-offset-8' : 'opacity-70'}`}>
            Vision
          </button>
          <button onClick={() => setActiveTab('experience')} className={`hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${activeTab === 'experience' ? 'opacity-150 font-bold underline underline-offset-8' : 'opacity-70'}`}>
            Experience
          </button>
          <button onClick={() => setActiveTab('blog')} className={`hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${activeTab === 'blog' ? 'opacity-150 font-bold underline underline-offset-8' : 'opacity-70'}`}>
            Writing
          </button>
          <button onClick={() => setActiveTab('contact')} className={`hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${activeTab === 'contact' ? 'opacity-150 font-bold underline underline-offset-8' : 'opacity-70'}`}>
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMode(mode === 'preview' ? 'editor' : 'preview')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all flex items-center gap-2 border ${
              mode === 'editor' 
                ? 'bg-emerald-600 text-white border-emerald-500' 
                : 'border-current/20 hover:bg-current/10'
            }`}
          >
            {mode === 'preview' ? <Edit3 className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{mode === 'preview' ? 'Edit Website' : 'View Live Site'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10">
        
        {/* Editor Mode */}
        {mode === 'editor' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <span>Personal Website Editor & AI Customizer</span>
                </h2>
                <p className={`text-sm mt-1 ${t.textMuted}`}>
                  Customize Mongu's profile, areas of interest, theme style, or generate new content with Gemini AI.
                </p>
              </div>
              <button
                onClick={() => setPortfolio(DEFAULT_MONGU_PROFILE)}
                className="px-3 py-1.5 text-xs rounded-lg border border-current/20 hover:bg-current/10"
              >
                Reset to Original Profile
              </button>
            </div>

            {/* Editor Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Basic Info */}
              <div className={`lg:col-span-1 space-y-6 ${t.card}`}>
                <h3 className="font-semibold text-base">Profile Info</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Full Name</label>
                    <input
                      type="text"
                      value={portfolio.name}
                      onChange={e => setPortfolio({ ...portfolio, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Title / Tagline</label>
                    <input
                      type="text"
                      value={portfolio.title}
                      onChange={e => setPortfolio({ ...portfolio, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Location</label>
                    <input
                      type="text"
                      value={portfolio.location}
                      onChange={e => setPortfolio({ ...portfolio, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Theme Style</label>
                    <select
                      value={portfolio.theme}
                      onChange={e => setPortfolio({ ...portfolio, theme: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none"
                    >
                      <option value="modern" className="bg-slate-900 text-white">Modern Dark Glass</option>
                      <option value="minimal" className="bg-stone-100 text-stone-900">Minimal Editorial</option>
                      <option value="cyberpunk" className="bg-zinc-900 text-emerald-400">Cyberpunk Neon</option>
                      <option value="terminal" className="bg-black text-green-500">Terminal Hacker</option>
                      <option value="warm" className="bg-amber-50 text-amber-950">Warm Terracotta</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-current/10">
                  <button
                    onClick={() => setAiModalOpen(true)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-md"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Enhance Bio with AI</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Bio, Vision & Projects */}
              <div className="lg:col-span-2 space-y-6">
                <div className={t.card}>
                  <h3 className="font-semibold text-base mb-4">Biography</h3>
                  <textarea
                    rows={5}
                    value={portfolio.bio}
                    onChange={e => setPortfolio({ ...portfolio, bio: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className={t.card}>
                  <h3 className="font-semibold text-base mb-4">Vision & Mission</h3>
                  <textarea
                    rows={3}
                    value={portfolio.vision}
                    onChange={e => setPortfolio({ ...portfolio, vision: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className={t.card}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-base">Areas of Interest & Skills</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {portfolio.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center gap-1.5">
                        {skill}
                        <button 
                          onClick={() => setPortfolio({ ...portfolio, skills: portfolio.skills.filter((_, i) => i !== idx) })}
                          className="hover:text-red-400 ml-1"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add interest or skill..."
                      id="newSkillInput"
                      className="flex-1 px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const val = (e.target as HTMLInputElement).value.trim();
                          if (val && !portfolio.skills.includes(val)) {
                            setPortfolio({ ...portfolio, skills: [...portfolio.skills, val] });
                            (e.target as HTMLInputElement).value = '';
                          }
                        }
                      }}
                    />
                    <button
                      onClick={() => {
                        const input = document.getElementById('newSkillInput') as HTMLInputElement;
                        const val = input?.value.trim();
                        if (val && !portfolio.skills.includes(val)) {
                          setPortfolio({ ...portfolio, skills: [...portfolio.skills, val] });
                          input.value = '';
                        }
                      }}
                      className="px-4 py-2 text-xs font-medium rounded-lg bg-current/10 hover:bg-current/20"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Preview / Live Website Mode */}
        {mode === 'preview' && (
          <div className="space-y-16 animate-fadeIn">
            
            {/* Hero Section */}
            <section className="py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Cameroon · Software Developer & Entrepreneur</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{portfolio.name}</span>
                </h1>
                
                <p className={`text-xl font-medium ${t.textMuted}`}>
                  {portfolio.title}
                </p>

                <p className={`text-base leading-relaxed max-w-xl ${t.textMuted}`}>
                  {portfolio.tagline}
                </p>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    onClick={() => setActiveTab('projects')}
                    className={`px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${t.accent}`}
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('vision')}
                    className="px-6 py-3 rounded-xl font-semibold text-sm border border-current/20 hover:bg-current/5 transition-all flex items-center gap-2"
                  >
                    <Target className="w-4 h-4 text-indigo-400" />
                    <span>My Vision</span>
                  </button>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 opacity-30 blur-lg group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-current/25 shadow-2xl bg-gradient-to-tr from-indigo-900 to-slate-900 flex items-center justify-center">
                  <img
                    src={portfolio.avatar}
                    alt={portfolio.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </section>

            {/* Sub Nav Tabs */}
            <div className="flex items-center justify-center gap-2 border-b border-current/10 pb-4 overflow-x-auto">
              {(['overview', 'projects', 'vision', 'experience', 'blog', 'contact'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all whitespace-nowrap ${
                    activeTab === tab 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'opacity-70 hover:opacity-100 hover:bg-current/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Overview Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-16 animate-fadeIn">
                {/* About Me */}
                <div className={t.card}>
                  <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${t.heading}`}>
                    <User className="w-5 h-5 text-indigo-400" />
                    <span>Biography & Background</span>
                  </h3>
                  <p className={`text-base leading-relaxed ${t.textMuted}`}>
                    {portfolio.bio}
                  </p>
                </div>

                {/* Areas of Interest */}
                <div className={t.card}>
                  <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${t.heading}`}>
                    <Code className="w-5 h-5 text-indigo-400" />
                    <span>Areas of Interest & Expertise</span>
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {portfolio.skills.map((skill, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured Projects Highlight */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className={`text-xl font-bold flex items-center gap-2 ${t.heading}`}>
                      <Briefcase className="w-5 h-5 text-indigo-400" />
                      <span>Projects & Innovations</span>
                    </h3>
                    <button
                      onClick={() => setActiveTab('projects')}
                      className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      <span>View all projects</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolio.projects.map((proj) => (
                      <div key={proj.id} className={t.card}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">{proj.title}</h4>
                          {proj.link && (
                            <a href={proj.link} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                        <p className={`text-xs font-medium mb-3 text-indigo-400`}>{proj.subtitle}</p>
                        <p className={`text-sm mb-4 ${t.textMuted}`}>{proj.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.tags.map((tag, idx) => (
                            <span key={idx} className="px-2 py-0.5 text-[11px] rounded bg-current/5 opacity-80">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab Content */}
            {activeTab === 'projects' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className={`text-2xl font-bold ${t.heading}`}>Projects & Initiatives</h3>
                  <button
                    onClick={() => setProjectModalOpen(true)}
                    className="px-4 py-2 text-xs font-medium rounded-lg bg-indigo-600 text-white flex items-center gap-2 hover:bg-indigo-500 shadow-md"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Project with AI</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {portfolio.projects.map((proj) => (
                    <div key={proj.id} className={t.card}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-lg">{proj.title}</h4>
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100" title="Visit">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className={`text-xs font-medium mb-3 text-indigo-400`}>{proj.subtitle}</p>
                      <p className={`text-sm mb-4 ${t.textMuted}`}>{proj.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tags.map((tag, idx) => (
                          <span key={idx} className="px-2.5 py-1 text-xs rounded-md bg-current/5 opacity-80">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Vision Tab Content */}
            {activeTab === 'vision' && (
              <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
                <div className={t.card}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${t.heading}`}>Vision & Mission</h3>
                      <p className={`text-xs ${t.textMuted}`}>Driving Digital Transformation in Africa</p>
                    </div>
                  </div>
                  <p className="text-lg font-medium leading-relaxed italic border-l-2 border-indigo-500 pl-4 my-6">
                    "{portfolio.vision}"
                  </p>
                  <p className={`text-base leading-relaxed ${t.textMuted}`}>
                    Through continuous learning, experimentation and personal projects, Mongu Rostand Nembo is dedicated to developing digital solutions that connect people, improve access to information, and create new opportunities across education, sports, and business.
                  </p>
                </div>
              </div>
            )}

            {/* Experience Tab Content */}
            {activeTab === 'experience' && (
              <div className="space-y-6 max-w-3xl mx-auto animate-fadeIn">
                <h3 className={`text-2xl font-bold mb-6 ${t.heading}`}>Experience & Journey</h3>
                <div className="space-y-6">
                  {portfolio.experiences.map((exp) => (
                    <div key={exp.id} className={t.card}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <h4 className="font-bold text-lg">{exp.role}</h4>
                        <span className={`text-xs px-2.5 py-1 rounded bg-current/5 font-mono ${t.textMuted}`}>{exp.period}</span>
                      </div>
                      <p className="text-sm font-medium text-indigo-400 mb-3">{exp.company}</p>
                      <p className={`text-sm ${t.textMuted}`}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Blog Tab Content */}
            {activeTab === 'blog' && (
              <div className="space-y-6 max-w-3xl mx-auto animate-fadeIn">
                <h3 className={`text-2xl font-bold mb-6 ${t.heading}`}>Articles & Thoughts</h3>
                <div className="space-y-6">
                  {portfolio.blogPosts.map((post) => (
                    <div key={post.id} className={`${t.card} cursor-pointer hover:border-indigo-500/50 transition-colors`}>
                      <div className="flex items-center gap-2 text-xs opacity-75 mb-2">
                        <span>{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h4 className="font-bold text-lg mb-2">{post.title}</h4>
                      <p className={`text-sm ${t.textMuted}`}>{post.excerpt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Tab Content */}
            {activeTab === 'contact' && (
              <div className="max-w-xl mx-auto space-y-6 animate-fadeIn">
                <div className={t.card}>
                  <h3 className={`text-xl font-bold mb-2 text-center ${t.heading}`}>Get in Touch</h3>
                  <p className={`text-sm text-center mb-6 ${t.textMuted}`}>
                    Reach out for collaborations, technology initiatives, or entrepreneurial discussions.
                  </p>

                  <div className="mb-6 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center">
                    <span className="text-xs text-indigo-400 block font-medium uppercase tracking-wider">Direct Email</span>
                    <a href={`mailto:${portfolio.email}`} className="text-sm font-bold hover:underline">
                      {portfolio.email}
                    </a>
                  </div>

                  {contactSent ? (
                    <div className="py-8 text-center space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                      <h4 className="font-bold text-lg">Message Sent!</h4>
                      <p className={`text-sm ${t.textMuted}`}>Thank you for reaching out to Mongu.</p>
                      <button
                        onClick={() => setContactSent(false)}
                        className="mt-4 px-4 py-2 text-xs font-medium rounded-lg bg-current/10 hover:bg-current/20"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      if (!contactForm.name || !contactForm.email || !contactForm.message) return;
                      setContactSent(true);
                      setContactForm({ name: '', email: '', message: '' });
                    }} className="space-y-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                          placeholder="Your Name"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider mb-1 opacity-75">Message</label>
                        <textarea
                          rows={4}
                          required
                          value={contactForm.message}
                          onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-current/5 border border-current/20 text-sm focus:outline-none focus:border-indigo-500"
                          placeholder="Your message for Mongu..."
                        />
                      </div>

                      <button
                        type="submit"
                        className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 ${t.accent}`}
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-current/10 py-8 px-6 text-center text-xs opacity-60">
        <p>© {new Date().getFullYear()} {portfolio.name}. Aspiring Software Developer & Entrepreneur.</p>
      </footer>

      {/* Floating AI Concierge Chat Widget Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-indigo-600 text-white shadow-xl hover:bg-indigo-500 transition-all font-medium text-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask AI about Mongu</span>
          </button>
        ) : (
          <div className="w-80 md:w-96 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col overflow-hidden text-slate-100">
            <div className="p-4 bg-slate-800/80 border-b border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="font-semibold text-sm">Mongu's AI Assistant</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-72 overflow-y-auto space-y-3 text-xs bg-slate-950/50">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-xl ${
                    msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-200 border border-slate-700'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-xl bg-slate-800 text-slate-400 text-xs animate-pulse">
                    AI is thinking...
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 bg-slate-900 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Ask about EdTech, vision..."
                className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
              <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* AI Bio Generator Modal */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Enhance Bio with Gemini AI</span>
              </h3>
              <button onClick={() => setAiModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-1 text-slate-400">Focus / Role</label>
                <input
                  type="text"
                  value={aiPromptRole}
                  onChange={e => setAiPromptRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider mb-1 text-slate-400">Tone</label>
                <select
                  value={aiPromptTone}
                  onChange={e => setAiPromptTone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm focus:outline-none"
                >
                  <option value="Inspiring & Professional">Inspiring & Professional</option>
                  <option value="Visionary & Impact-Driven">Visionary & Impact-Driven</option>
                  <option value="Technical & Modern">Technical & Modern</option>
                </select>
              </div>

              <button
                onClick={handleGenerateBio}
                disabled={aiLoading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                {aiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>{aiLoading ? 'Generating with Gemini...' : 'Enhance Bio'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Project Generator Modal */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Generate Project with AI</span>
              </h3>
              <button onClick={() => setProjectModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-1 text-slate-400">Project Theme / Focus</label>
                <input
                  type="text"
                  value={projTopic}
                  onChange={e => setProjTopic(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500"
                  placeholder="e.g. Sports Analytics Portal, EdTech Quiz Platform"
                />
              </div>

              <button
                onClick={handleGenerateProject}
                disabled={projLoading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                {projLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>{projLoading ? 'Crafting Project with Gemini...' : 'Generate Project'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

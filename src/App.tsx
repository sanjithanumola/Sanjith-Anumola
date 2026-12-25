/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, MapPin, Code2, Rocket, ExternalLink, Mail, 
  Github, Phone, Bot, AtSign, Flame, Copy, Check, X, Search, Sparkles
} from "lucide-react";
import { SoloBotWidget } from "./components/SoloBot/SoloBotWidget";

export default function App() {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sanjith.anumola@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };
  const projects = [
    {
      name: "Smart Notes",
      link: "https://smart-notes-ai-ecru.vercel.app/",
      github: "https://github.com/sanjithanumola/SmartNotes-Ai",
      color: "bg-[#FFD600]",
      description: "An AI-powered note-taking application for smarter productivity.",
      category: "ai"
    },
    {
      name: "Daily Health Guardian",
      link: "https://daily-health-guardian.vercel.app/",
      github: "https://github.com/sanjithanumola/Daily-Health-Guardian",
      color: "bg-[#00C2FF]",
      description: "Your personal companion for tracking and improving daily health habits.",
      category: "apps"
    },
    {
      name: "Tic Tac Toe",
      link: "https://tic-tac-toe-liart-alpha-24.vercel.app/",
      github: "https://github.com/sanjithanumola/TIC-TAC-TOE",
      color: "bg-[#FF3E81]",
      description: "A fun and interactive classic Tic Tac Toe game with a modern touch.",
      category: "games"
    },
    {
      name: "Red Pulse",
      link: "https://red-pulse-news.vercel.app/",
      github: "https://github.com/sanjithanumola/RedPulse-News",
      color: "bg-[#FF5252]",
      description: "A global intelligence and news platform for staying updated with the world.",
      category: "apps"
    },
    {
      name: "Interactive Periodic Table",
      link: "https://periodic-table-blond.vercel.app/",
      github: "https://github.com/sanjithanumola/periodic-table",
      color: "bg-[#BD00FF]",
      description: "An educational and beautifully interactive periodic table showcasing properties of all chemical elements.",
      category: "apps"
    },
    {
      name: "Tuggable Lamp",
      link: "https://lamp-ebon.vercel.app/",
      github: "https://github.com/sanjithanumola/Lamp",
      color: "bg-[#FF9100]",
      description: "A playfully realistic interactive hanging lamp experience utilizing physics-based chain interactions.",
      category: "games"
    },
    {
      name: "House Build Game",
      link: "https://house-build-game.vercel.app/",
      github: "https://github.com/sanjithanumola/house-build-game",
      color: "bg-[#05C46B]",
      description: "A fun, block-building and structural construction game with interactive mechanics.",
      category: "games"
    },
    {
      name: "Lexora AI",
      link: "https://lexora-ai-gray.vercel.app/",
      github: "https://github.com/sanjithanumola/Lexora-AI",
      color: "bg-[#6C5CE7]",
      description: "An intelligent, adaptive, and highly responsive generative AI assistant companion.",
      category: "ai"
    },
    {
      name: "Massive Multiplayer Laser Tag",
      link: "https://massive-multiplayer-laser-tag-omega.vercel.app/",
      github: "https://github.com/sanjithanumola/Massive-Multiplayer-Laser-Tag",
      color: "bg-[#00D8D6]",
      description: "An exhilarating, real-time multiplayer laser tag game built with dynamic physics and competitive mechanics.",
      category: "games"
    },
    {
      name: "Gemini Slingshot",
      link: "https://slingshot-dun-kappa.vercel.app/",
      github: "https://github.com/sanjithanumola/Slingshot",
      color: "bg-[#FF1F8E]",
      description: "An interactive, camera-controlled experience combining real-time hand-tracking computer vision with elastic, physics-based slingshot controls.",
      category: "ai"
    },
    {
      name: "Lyria Rhythm",
      link: "https://rhythm-ruddy.vercel.app/",
      github: "https://github.com/sanjithanumola/Rhythm",
      color: "bg-[#8338EC]",
      description: "A dynamic and beautifully interactive music-making experience featuring captivating rhythm layouts and sound mechanics.",
      category: "games"
    },
    {
      name: "Run Chase!",
      link: "https://cricket-rho-hazel.vercel.app/",
      github: "https://github.com/sanjithanumola/Cricket",
      color: "bg-[#4CAF50]",
      description: "An interactive, retro-styled arcade cricket run-chasing game featuring exciting physics-based hitting mechanics.",
      category: "games"
    },
    {
      name: "Kinetic Canvas",
      link: "https://kinetic-ashy.vercel.app/",
      github: "https://github.com/sanjithanumola/-Kinetic-Shapes",
      color: "bg-[#FF5E57]",
      description: "An interactive visual sandbox exploring dynamic physics, organic particle motion, and kinetic gravity interactions.",
      category: "games"
    },
    {
      name: "X-Ray Vision Portal",
      link: "https://xray2-five.vercel.app/",
      github: "https://github.com/sanjithanumola/xray2",
      color: "bg-[#00E5FF]",
      description: "An interactive visual simulation and medical imaging playground examining custom scanner views and dense material properties.",
      category: "apps"
    },
    {
      name: "Chess Master",
      link: "https://chess-master-dusky.vercel.app/",
      github: "https://github.com/sanjithanumola/Chess-Master",
      color: "bg-[#795548]",
      description: "An elegant, interactive multiplayer and AI-driven chess game featuring pristine board visualizations and responsive move physics.",
      category: "games"
    },
    {
      name: "X-Ray Hand Scanner",
      link: "https://xrayhand-rel4jry7.manus.space/",
      github: "https://github.com/sanjithanumola/xray1",
      color: "bg-[#1DD1A1]",
      description: "An interactive hand anatomy simulator and X-Ray visualization playground with realistic real-time scanner mapping.",
      category: "apps"
    },
    {
      name: "Creative Flow Canvas",
      link: "https://flow-cyan-mu.vercel.app/",
      github: "https://github.com/sanjithanumola/flow",
      color: "bg-[#54A0FF]",
      description: "An immersive visual workspace and interactive diagramming board for planning, wireframing, and tracking dynamic process flows.",
      category: "apps"
    },
    {
      name: "Spin Sphere",
      link: "https://spin-sphere.vercel.app/",
      github: "https://github.com/sanjithanumola/SpinSphere",
      color: "bg-[#E056FD]",
      description: "An interactive, dynamic 3D spinning sphere sandbox exploring kinetic rotation, particle dynamics, and responsive physics.",
      category: "games"
    },
    {
      name: "Gemini Web OS",
      link: "https://gemini-web-os-two.vercel.app/",
      github: "https://github.com/sanjithanumola/Gemini-Web-OS",
      color: "bg-[#FFBE00]",
      description: "An AI-powered web desktop operating system featuring multi-window management, interactive tools, and intelligent Gemini assistant capabilities.",
      category: "apps"
    },
    {
      name: "Mini Craft",
      link: "https://mini-game-liard-three.vercel.app/#",
      github: "https://github.com/sanjithanumola/Mini-Game",
      color: "bg-[#2ED573]",
      description: "An interactive Minecraft-inspired 3D block crafting and exploration world, built and created with AI.",
      category: "games"
    },
    {
      name: "Rock Paper Scissors",
      link: "https://rock-paper-scissors-web-umber.vercel.app/",
      github: "https://github.com/sanjithanumola/rock-paper-scissors",
      color: "bg-[#FF4757]",
      description: "An interactive, beautifully styled Rock Paper Scissors game featuring fast-paced gameplay and responsive score tracking.",
      category: "games"
    },
    {
      name: "PixelLab AI",
      link: "https://pixellab-ten.vercel.app/",
      github: "https://github.com/sanjithanumola/pixellab",
      color: "bg-[#00D2D3]",
      description: "A professional desktop-class browser photo editor featuring non-destructive adjustments, layer management, vector shapes, brush drawing, and AI subject isolation.",
      category: "apps"
    },
    {
      name: "Symbolify",
      link: "https://symbolify-free-symbols-fancy-text-g-dusky.vercel.app/",
      github: "https://github.com/sanjithanumola/symbolify",
      color: "bg-[#A55EEA]",
      description: "A free utility to discover and copy special symbols, aesthetic characters, fancy text, emojis, kaomoji, and decorative text instantly.",
      category: "apps"
    },
    {
      name: "ScienceVerse",
      link: "https://science-verse-six.vercel.app/",
      github: "https://github.com/sanjithanumola/scienceverse",
      color: "bg-[#0BE881]",
      description: "An interactive science universe featuring dynamic physics simulations, 118-element periodic table, 3D solar systems, and interactive experiments.",
      category: "apps"
    },
    {
      name: "QR Studio",
      link: "https://qr-studio-theta-lyart.vercel.app/",
      github: "https://github.com/sanjithanumola/qr-studio",
      color: "bg-[#FFA801]",
      description: "A professional QR code customization studio to design, style, preview, and download custom QR codes with logos, custom corners, and print templates.",
      category: "apps"
    },
    {
      name: "FontForge Studio",
      link: "https://font-forge-studio.vercel.app/",
      github: "https://github.com/sanjithanumola/font-forge-studio",
      color: "bg-[#5F27CD]",
      description: "An advanced text styling and typography editor featuring live effects, multi-layer canvas, and high-resolution export.",
      category: "apps"
    },
    {
      name: "ColorCraft",
      link: "https://color-craft-ashy.vercel.app/",
      github: "https://github.com/sanjithanumola/color-craft",
      color: "bg-[#FF3E81]",
      description: "A professional color palette and gradient studio to generate harmonious palettes, craft custom gradients, verify WCAG contrast, and export production-ready CSS.",
      category: "apps"
    },
    {
      name: "Maze Shift",
      link: "https://maze-shift.vercel.app/",
      github: "https://github.com/sanjithanumola/maze-shift",
      color: "bg-[#00CEC9]",
      description: "An interactive maze creation and puzzle game where players can build, customize, navigate, and solve dynamic shifting labyrinths.",
      category: "games"
    },
    {
      name: "BioScope",
      link: "https://bio-scope-beige.vercel.app/",
      github: "https://github.com/sanjithanumola/bio-scope",
      color: "bg-[#10B981]",
      description: "An interactive bio profiling and showcase platform to explore, visualize, and share rich personal bios, portfolios, and creative highlights.",
      category: "apps"
    },
    {
      name: "Sound Space",
      link: "https://sound-space-six.vercel.app/",
      github: "https://github.com/sanjithanumola/sound-space",
      color: "bg-[#4834D4]",
      description: "An immersive spatial audio visualizer and interactive soundscape studio exploring generative frequencies, ambient audio synthesis, and reactive 3D soundscapes.",
      category: "apps"
    },
    {
      name: "Motion Lab",
      link: "https://motion-lab-sigma-ivory.vercel.app",
      github: "https://github.com/sanjithanumola/motion-lab",
      color: "bg-[#FD79A8]",
      description: "An interactive motion design playground and animation physics laboratory exploring dynamic spring simulations, easing curves, kinetic particles, and fluid interactions.",
      category: "apps"
    },
    {
      name: "Physics Playground",
      link: "https://physics-playground-wine.vercel.app",
      github: "https://github.com/sanjithanumola/physics-playground",
      color: "bg-[#00CEC9]",
      description: "An interactive visual sandbox exploring dynamic physics simulations, gravity mechanics, elastic collisions, and organic particle motion.",
      category: "games"
    },
    {
      name: "Pathshala AI",
      link: "https://pathshala-ai-sooty.vercel.app/",
      github: "https://github.com/sanjithanumola/pathshala-ai",
      color: "bg-[#FF9F43]",
      description: "An AI-powered learning and education platform designed to help students study smarter with interactive tutoring and guided explanations.",
      category: "ai"
    },
    {
      name: "Marble Universe",
      link: "https://marble-universe-plum.vercel.app",
      github: "https://github.com/sanjithanumola/marble-universe",
      color: "bg-[#A29BFE]",
      description: "An interactive 3D marble physics universe exploring rolling dynamics, cosmic tracks, collisions, and playful gravity simulations.",
      category: "games"
    }
  ];

  const { matchedProjects, relatedProjects } = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return { matchedProjects: projects, relatedProjects: [] as typeof projects };
    }

    const synonyms: Record<string, string[]> = {
      music: ["rhythm", "sound", "audio", "soundscape", "lyria"],
      audio: ["music", "rhythm", "sound", "soundscape"],
      sound: ["audio", "music", "rhythm", "soundscape"],
      draw: ["canvas", "paint", "brush", "sketch", "pixel", "design", "flow"],
      design: ["color", "font", "typography", "palette", "gradient", "pixel", "qr", "canvas", "motion"],
      art: ["canvas", "pixel", "color", "symbol", "palette", "brush"],
      science: ["periodic", "chemical", "elements", "physics", "x-ray", "anatomy", "solar"],
      physics: ["motion", "kinetic", "gravity", "elastic", "spring", "chain", "sphere", "collision", "marble"],
      motion: ["physics", "kinetic", "animation", "spring", "particles"],
      game: ["games", "play", "puzzle", "maze", "chess", "cricket", "tic", "minecraft", "laser", "rock", "marble"],
      games: ["game", "play", "puzzle", "maze", "chess", "cricket", "tic", "minecraft", "laser", "rock", "marble"],
      ai: ["gemini", "smart", "intelligent", "assistant", "lexora", "pixel", "pathshala", "tutor"],
      chat: ["ai", "assistant", "lexora", "gemini"],
      health: ["medical", "x-ray", "anatomy", "daily"],
      medical: ["health", "x-ray", "anatomy", "scanner"],
      photo: ["pixel", "editor", "image", "scanner"],
      text: ["font", "typography", "symbol", "notes"],
      code: ["os", "studio", "web", "css"],
      puzzle: ["maze", "chess", "labyrinth", "tic"],
      "3d": ["sphere", "solar", "craft", "soundscape", "block", "marble", "universe"],
      space: ["universe", "solar", "cosmic", "marble", "science"],
      study: ["learning", "education", "school", "tutor", "pathshala", "notes", "periodic"],
      learning: ["study", "education", "school", "tutor", "pathshala", "science", "periodic"],
      education: ["study", "learning", "school", "tutor", "pathshala", "science", "periodic"],
      school: ["study", "learning", "education", "tutor", "pathshala", "notes"],
    };

    const stopWords = new Set([
      "a", "an", "and", "the", "for", "with", "to", "of", "in", "on", "your",
      "interactive", "built", "application", "platform", "experience", "featuring",
      "explore", "exploring", "dynamic", "custom", "web", "apps", "app"
    ]);

    const rawTokens = query.split(/[\s,.-]+/).filter(Boolean);
    const expandedTokens = new Set<string>(rawTokens);
    for (const token of rawTokens) {
      if (token.length < 2) continue;
      for (const [key, list] of Object.entries(synonyms)) {
        if (key === token || (token.length >= 3 && (key.includes(token) || token.includes(key)))) {
          list.forEach((syn) => expandedTokens.add(syn));
        }
      }
    }

    const scored = projects.map((project) => {
      const nameLower = project.name.toLowerCase();
      const descLower = project.description.toLowerCase();
      const catLower = project.category.toLowerCase();
      const combined = `${nameLower} ${descLower} ${catLower}`;

      let directScore = 0;

      if (nameLower === query) directScore += 120;
      else if (nameLower.startsWith(query)) directScore += 90;
      else if (nameLower.includes(query)) directScore += 70;

      if (catLower === query || catLower.includes(query)) directScore += 45;
      if (descLower.includes(query)) directScore += 40;

      for (const token of rawTokens) {
        if (nameLower.includes(token)) directScore += 28;
        if (catLower.includes(token)) directScore += 18;
        if (descLower.includes(token)) directScore += 14;
      }

      if (directScore === 0) {
        for (const syn of expandedTokens) {
          if (combined.includes(syn)) {
            directScore += 8;
          }
        }
      }

      return { project, directScore };
    });

    const matches = scored
      .filter((item) => item.directScore > 0)
      .sort((a, b) => b.directScore - a.directScore)
      .map((item) => item.project);

    const matchedNames = new Set(matches.map((p) => p.name));
    const matchedCategories = new Set(matches.map((p) => p.category));
    const matchedKeywords = new Set<string>();

    matches.forEach((p) => {
      `${p.name} ${p.description}`
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length > 3 && !stopWords.has(w))
        .forEach((w) => matchedKeywords.add(w));
    });

    const related = scored
      .filter((item) => !matchedNames.has(item.project.name))
      .map(({ project }) => {
        let relatedScore = 0;
        if (matchedCategories.has(project.category)) {
          relatedScore += 15;
        }
        const words = `${project.name} ${project.description}`
          .toLowerCase()
          .split(/[^a-z0-9]+/)
          .filter((w) => w.length > 3 && !stopWords.has(w));
        for (const w of words) {
          if (matchedKeywords.has(w)) relatedScore += 10;
        }
        for (const syn of expandedTokens) {
          if (`${project.name} ${project.description} ${project.category}`.toLowerCase().includes(syn)) {
            relatedScore += 6;
          }
        }
        return { project, relatedScore };
      })
      .filter((item) => item.relatedScore > 0)
      .sort((a, b) => b.relatedScore - a.relatedScore)
      .slice(0, 4)
      .map((item) => item.project);

    return { matchedProjects: matches, relatedProjects: related };
  }, [searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#FFF9ED] text-[#1A1A1A] font-sans selection:bg-[#FF3E81] selection:text-white">
      {/* Background Grid Pattern - subtle */}
      <div className="fixed inset-0 z-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#1A1A1A 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Hero & About */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          
          <motion.header 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <h1 className="text-7xl md:text-[7rem] font-black uppercase leading-[0.85] tracking-tighter text-[#FF3E81]">
                SANJITH<br />ANUMOLA
              </h1>
            </div>

            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#00C2FF] leading-tight">
              13-Year-Old Web Developer | <br />
              <span className="text-[#1A1A1A]">Building the Future from Hyderabad</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3 mt-1">
              <div className="inline-flex items-center gap-2 bg-[#FFD600] border-3 border-black px-3.5 py-1.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_0_#000]">
                <span>🚀</span> {projects.length}+ Live Projects Built
              </div>
              <div className="inline-flex items-center gap-2 bg-[#00E5FF] border-3 border-black px-3.5 py-1.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_0_#000]">
                <span>⚡</span> Full-Stack & AI
              </div>
              <div className="inline-flex items-center gap-2 bg-[#05C46B] text-white border-3 border-black px-3.5 py-1.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_0_#000]">
                <span>✨</span> Interactive Mascots & Games
              </div>
            </div>
          </motion.header>

          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
            id="about"
          >
            <div className="bg-white border-4 border-black p-8 rounded-[2rem] shadow-[10px_10px_0_0_#000]">
              <p className="text-2xl md:text-3xl font-medium leading-relaxed italic opacity-90">
                "Hey! I'm <span className="font-black text-[#FF3E81]">Sanjith Anumola</span>, a 13-year-old tech enthusiast based in Hyderabad. I don't just browse the web—I build it. With <span className="font-black text-[#00C2FF] underline decoration-4 decoration-black underline-offset-4">over {projects.length} projects built</span>, I spend my time learning code and turning ambitious ideas into functional, clean web applications."
              </p>
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-8"
          >
            {/* Header with Title & Divider */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="w-4.5 h-4.5 bg-[#FF3E81] rounded-full border-2 border-black"></span>
                <h3 className="text-2xl font-black uppercase tracking-tight">
                  My Creations
                </h3>
                <span className="bg-[#00E676] text-black font-black text-xs uppercase px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0_0_#000]">
                  {projects.length}+ Live Projects Built
                </span>
              </div>
              <div className="h-[4px] flex-grow bg-black rounded-full hidden sm:block"></div>
            </div>

            {/* Project Search Bar */}
            <div className="flex flex-col gap-3">
              <div className="relative flex items-center bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] focus-within:shadow-[2px_2px_0_0_#000] focus-within:translate-x-1 focus-within:translate-y-1 transition-all">
                <Search className="w-5 h-5 ml-4 text-black shrink-0 stroke-[2.75]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects (e.g. AI, games, physics, design, chess)..."
                  aria-label="Search projects"
                  className="w-full bg-transparent px-3.5 py-3.5 text-sm md:text-base font-bold text-[#1A1A1A] placeholder:text-gray-400 focus:outline-none"
                />
                {isSearching && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="mr-3 w-8 h-8 rounded-xl bg-[#FFD600] hover:bg-[#FF3E81] hover:text-white border-2 border-black flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4 stroke-[3]" />
                  </button>
                )}
              </div>

              {isSearching && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <p className="text-xs font-black uppercase tracking-wider text-black/75">
                    Found {matchedProjects.length} {matchedProjects.length === 1 ? "match" : "matches"}
                    {relatedProjects.length > 0 && ` + ${relatedProjects.length} related`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-black uppercase tracking-wider text-[#FF3E81] hover:underline cursor-pointer"
                  >
                    Show all {projects.length} projects
                  </button>
                </div>
              )}
            </div>

            {/* Project Grid */}
            {matchedProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchedProjects.map((project, idx) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={isSearching ? { opacity: 1, y: 0 } : undefined}
                    whileInView={!isSearching ? { opacity: 1, y: 0 } : undefined}
                    viewport={!isSearching ? { once: true } : undefined}
                    transition={{ delay: isSearching ? 0 : Math.min(idx * 0.04, 0.35), duration: 0.25 }}
                    className={`group relative overflow-hidden border-4 border-black p-6 rounded-[2rem] shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all flex flex-col justify-between min-h-[200px] ${project.color}`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                      <Rocket className="w-16 h-16 -rotate-12" />
                    </div>

                    <div className="relative z-10 flex flex-col gap-1.5">
                      <h4 className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-1">
                        {project.name}
                      </h4>
                      <p className="font-bold opacity-85 text-xs leading-relaxed max-w-sm">
                        {project.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-white text-black px-3.5 py-2 border-3 border-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0_0_#000]"
                      >
                        Visit <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white border-4 border-black p-8 rounded-[2rem] shadow-[6px_6px_0_0_#000] text-center flex flex-col items-center gap-3">
                <p className="text-lg font-black uppercase tracking-tight">
                  No direct matches for &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-xs font-bold text-gray-600 max-w-md">
                  Try searching by project name, category (AI, games, apps), or keywords like physics, music, design, or puzzle.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-1 bg-[#FFD600] text-black px-4 py-2 border-3 border-black rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_0_#000] hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )}

            {/* Related Projects Section when searching */}
            {isSearching && relatedProjects.length > 0 && (
              <div className="flex flex-col gap-5 mt-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 bg-[#FFD600] text-black font-black text-xs uppercase px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0_0_#000]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Related Projects
                  </span>
                  <div className="h-[3px] flex-grow bg-black/20 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedProjects.map((project) => (
                    <motion.div
                      key={`related-${project.name}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`group relative overflow-hidden border-4 border-black p-6 rounded-[2rem] shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all flex flex-col justify-between min-h-[200px] ${project.color}`}
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                        <Rocket className="w-16 h-16 -rotate-12" />
                      </div>

                      <div className="relative z-10 flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight">
                            {project.name}
                          </h4>
                          <span className="shrink-0 bg-white/90 text-black text-[9px] font-black uppercase px-2 py-0.5 rounded-md border-2 border-black">
                            Related
                          </span>
                        </div>
                        <p className="font-bold opacity-85 text-xs leading-relaxed max-w-sm">
                          {project.description}
                        </p>
                      </div>

                      <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 bg-white text-black px-3.5 py-2 border-3 border-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0_0_#000]"
                        >
                          Visit <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Coming Soon Projects */}
            <div className="flex flex-col gap-6 mt-12 bg-[#FFD600]/10 border-4 border-dashed border-black p-6 md:p-8 rounded-[2.5rem]">
              <div className="flex items-center gap-4">
                <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2 text-[#FF8A00]">
                  <span className="w-3.5 h-3.5 bg-[#FF8A00] rounded-full animate-ping"></span>
                  Coming Soon 🛠️
                </h3>
                <div className="h-[2px] flex-grow bg-black/20"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group relative overflow-hidden bg-white border-4 border-black p-6 rounded-[2rem] shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Code2 className="w-16 h-16" />
                  </div>
                  <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-black uppercase bg-[#FFD600] px-2 py-0.5 border border-black rounded-md">Prototype</span>
                      </div>
                      <h4 className="text-lg md:text-xl font-black uppercase leading-none tracking-tight mb-2">
                        Interactive Car Showcase
                      </h4>
                      <p className="font-bold text-gray-600 text-xs leading-relaxed">
                        A futuristic interactive vehicle experience examining custom controls, dynamic styling, and immersive WebGL physics-based mechanics.
                      </p>
                    </div>
                    
                    <div className="flex items-center">
                      <a
                        href="https://car-seven-peach.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-1.5 bg-black hover:bg-[#FFD600] hover:text-black text-white font-black py-2.5 px-3 border-3 border-black rounded-xl text-xs uppercase tracking-wider transition-all"
                      >
                        <span>Preview <ExternalLink className="w-3.5 h-3.5" /></span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="group relative overflow-hidden bg-white border-4 border-black p-6 rounded-[2rem] shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Bot className="w-16 h-16" />
                  </div>
                  <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-black uppercase bg-[#6C5CE7] text-white px-2 py-0.5 border border-black rounded-md">AI Helper</span>
                      </div>
                      <h4 className="text-lg md:text-xl font-black uppercase leading-none tracking-tight mb-2">
                        Mail Genius AI
                      </h4>
                      <p className="font-bold text-gray-600 text-xs leading-relaxed">
                        An intelligent email assistant helper designed to craft perfect, contextual replies and manage correspondence seamlessly.
                      </p>
                    </div>
                    
                    <div className="flex items-center">
                      <a
                        href="https://mail-gules-six.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-1.5 bg-black hover:bg-[#6C5CE7] hover:text-white text-white font-black py-2.5 px-3 border-3 border-black rounded-xl text-xs uppercase tracking-wider transition-all"
                      >
                        <span>Preview <ExternalLink className="w-3.5 h-3.5" /></span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Right Column: Profile & Connect */}
        <aside className="lg:col-span-4 flex flex-col gap-8">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative group lg:sticky lg:top-12"
          >
            <div className="absolute -inset-2 bg-[#00FF00] border-2 border-black hidden group-hover:block transition-all"></div>
            <div className="relative bg-white border-4 border-black p-6 rounded-[2rem] shadow-[12px_12px_0_0_#000] group-hover:shadow-[4px_4px_0_0_#000] transition-all overflow-hidden">
              <div className="bg-white">
                <div className="flex flex-col gap-4">
                  <div className="bg-[#00E5FF] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_#000]">
                    <h3 className="text-xs uppercase tracking-widest font-black mb-1 text-black/75">Portfolio Milestone</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="text-2xl">🔥</div>
                        <span className="font-black uppercase tracking-tight text-sm sm:text-base">{projects.length}+ Projects Built</span>
                      </div>
                      <span className="bg-black text-[#00E5FF] text-[10px] font-black px-2 py-0.5 rounded-md uppercase">Live</span>
                    </div>
                  </div>

                  <div className="bg-[#FFD600] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_#000]">
                    <h3 className="text-xs uppercase tracking-widest font-black mb-2 text-[#7C3AED]">Current Status</h3>
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🎓</div>
                      <span className="font-bold uppercase tracking-tight text-sm">Independent Developer</span>
                    </div>
                  </div>

                  <div className="bg-[#FF8A00] border-4 border-black p-4 rounded-2xl shadow-[6px_6px_0_0_#000] flex flex-col gap-3 text-white">
                    <h3 className="text-xs uppercase tracking-widest font-black">Connect With Me</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a 
                        href="https://github.com/sanjithanumola" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black hover:rotate-1 transition-transform"
                      >
                        <Github className="w-4 h-4 text-[#181717]" />
                        <span className="font-bold text-xs uppercase">GitHub</span>
                      </a>

                      <a 
                        href="https://www.instagram.com/i._.am._.sanjith" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black hover:-rotate-1 transition-transform"
                      >
                        <Instagram className="w-4 h-4 text-[#FF3E81]" />
                        <span className="font-bold text-xs uppercase truncate">Instagram</span>
                      </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a 
                        href="https://www.threads.com/@i._.am._.sanjith" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black hover:rotate-1 transition-transform"
                      >
                        <AtSign className="w-4 h-4 text-[#000000]" />
                        <span className="font-bold text-xs uppercase">Threads</span>
                      </a>

                      <a 
                        href="https://www.reddit.com/user/its_sanjith/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black hover:-rotate-1 transition-transform"
                      >
                        <Flame className="w-4 h-4 text-[#FF4500]" />
                        <span className="font-bold text-xs uppercase truncate">Reddit</span>
                      </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a 
                        href="tel:+919381259371" 
                        className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black hover:-rotate-1 transition-transform"
                      >
                        <Phone className="w-4 h-4 text-[#00E676]" />
                        <span className="font-bold text-xs uppercase">Call Me</span>
                      </a>

                      <button 
                        onClick={() => {
                          setShowEmailModal(true);
                          handleCopyEmail();
                        }}
                        title="Click to copy email address"
                        className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black hover:rotate-1 transition-transform overflow-hidden text-left cursor-pointer"
                      >
                        <Mail className="w-4 h-4 flex-shrink-0 text-[#7C3AED]" />
                        <span className="font-bold text-xs truncate">Email</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2 bg-white text-black p-2 rounded-xl border-2 border-black">
                      <MapPin className="w-4 h-4 text-[#00C2FF]" />
                      <span className="font-bold text-xs uppercase">Hyderabad, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <footer className="mt-auto pt-12 pb-6 lg:pb-0 border-t-4 border-black">
          </footer>

        </aside>
      </main>

      {/* Email Copy Dialog Modal */}
      <AnimatePresence>
        {showEmailModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEmailModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Dialog Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-md bg-white border-4 border-black p-6 sm:p-7 rounded-[2rem] shadow-[8px_8px_0_0_#000] z-10 flex flex-col gap-5"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7C3AED] border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0_0_#000]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-black leading-none">
                      Email Address
                    </h3>
                  </div>
                </div>

                <button 
                  onClick={() => setShowEmailModal(false)}
                  className="w-8 h-8 rounded-lg bg-gray-100 border-2 border-black hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Dialog"
                >
                  <X className="w-4 h-4 text-black stroke-[3]" />
                </button>
              </div>

              {/* Email Address Display Box */}
              <div className="bg-[#F8F9FA] border-3 border-black p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="overflow-hidden">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Email</span>
                  <span className="font-bold text-sm sm:text-base text-black select-all break-all">
                    sanjith.anumola@gmail.com
                  </span>
                </div>
                <div className="shrink-0">
                  <span className={`text-xs font-black px-2.5 py-1 rounded-lg border-2 border-black transition-colors ${
                    copiedEmail ? "bg-[#00E676] text-black" : "bg-[#FFD600] text-black"
                  }`}>
                    {copiedEmail ? "Copied!" : "Ready"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCopyEmail}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#7C3AED] text-white py-3 px-4 rounded-xl border-3 border-black font-black text-sm uppercase tracking-wider shadow-[3px_3px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 stroke-[2.5]" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Solo Bot - Animated AI Robot Assistant Mascot & Interactive Chat */}
      <SoloBotWidget />

      {/* Marquee Footer (Purely Aesthetic) */}
      <div className="fixed bottom-0 w-full overflow-hidden bg-[#7C3AED] py-3 border-t-4 border-black whitespace-nowrap hidden md:block z-50">
        <div className="flex animate-marquee-slower whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-white font-black text-sm uppercase mx-12">
              SANJITH ANUMOLA ★ {projects.length}+ PROJECTS BUILT ★ HYDERABAD ★ INDIA ★ 13-YEAR-OLD DEV ★ BUILDING THE FUTURE ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

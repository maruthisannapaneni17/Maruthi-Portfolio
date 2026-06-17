import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Project 
} from '../types';
import { 
  Github, 
  ArrowUpRight, 
  Terminal, 
  HelpCircle, 
  CheckCircle, 
  Sliders, 
  Play, 
  RefreshCw, 
  Info,
  ShieldCheck,
  AlertTriangle,
  Smile,
  Meh,
  Frown,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  BookOpen,
  Database,
  Cpu,
  BarChart3,
  Layers,
  Code2
} from 'lucide-react';

const getTechStylesAndIcon = (techName: string) => {
  const norm = techName.toLowerCase();
  if (norm.includes('python')) {
    return {
      classes: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 dark:border-emerald-500/30',
      icon: <Cpu size={11} className="text-emerald-500" />
    };
  }
  if (norm.includes('sql') || norm.includes('database') || norm.includes('mysql')) {
    return {
      classes: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20 dark:border-cyan-500/30',
      icon: <Database size={11} className="text-cyan-500" />
    };
  }
  if (norm.includes('azure') || norm.includes('synapse') || norm.includes('lake') || norm.includes('cloud')) {
    return {
      classes: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 dark:border-blue-500/30',
      icon: <Layers size={11} className="text-blue-500" />
    };
  }
  if (norm.includes('power bi') || norm.includes('matplotlib') || norm.includes('seaborn')) {
    return {
      classes: 'bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/20 dark:border-amber-500/30',
      icon: <BarChart3 size={11} className="text-amber-550 dark:text-amber-400" />
    };
  }
  if (norm.includes('scikit') || norm.includes('learning') || norm.includes('regression') || norm.includes('nlp') || norm.includes('machine learning') || norm.includes('numpy') || norm.includes('pandas')) {
    return {
      classes: 'bg-indigo-500/10 text-indigo-605 dark:text-indigo-400 border-indigo-500/20 dark:border-indigo-500/30',
      icon: <Cpu size={11} className="text-indigo-500" />
    };
  }
  // Fallback
  return {
    classes: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20 dark:border-slate-500/30',
    icon: <Code2 size={11} className="text-slate-500" />
  };
};

interface ProjectCardProps {
  project: Project;
  isDarkMode: boolean;
  key?: string | number;
}

export default function ProjectCard({ project, isDarkMode }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'challenge' | 'interactive'>('overview');
  
  // Case Study expanded details modal state
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  // Lightbox Gallery states
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  // Key navigation for lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNextImg();
      if (e.key === 'ArrowLeft') handlePrevImg();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, currentImgIdx]);

  // Escape key closure for case study modal
  useEffect(() => {
    if (!isCaseStudyOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCaseStudyOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCaseStudyOpen]);

  const handleNextImg = () => {
    setCurrentImgIdx((prev) => (prev + 1) % project.images.length);
  };

  const handlePrevImg = () => {
    setCurrentImgIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
  };
  
  // Interactive Simulator States
  // 1. Retail Sales States
  const [salesCategory, setSalesCategory] = useState('All');
  
  // 2. Sentiment States
  const [tweetText, setTweetText] = useState('This Azure Machine Learning tool is incredibly productive!');
  const [sentimentResult, setSentimentResult] = useState<{
    sentiment: 'Positive' | 'Neutral' | 'Negative';
    confidence: number;
    keywords: string[];
  } | null>({
    sentiment: 'Positive',
    confidence: 94,
    keywords: ['productive', 'azure', 'tool']
  });

  // 3. Student Placement States
  const [studentGpa, setStudentGpa] = useState(7.5);
  const [hasInternship, setHasInternship] = useState(true);
  const [placementProbability, setPlacementProbability] = useState<number | null>(82);

  const calculatePlacementPercent = (gpa: number, intern: boolean) => {
    let base = 20;
    if (gpa >= 8.5) {
      base = 80;
    } else if (gpa >= 7.0) {
      base = 50;
    } else if (gpa >= 6.0) {
      base = 30;
    }
    
    if (intern) {
      base += 25;
    } else {
      base -= 10;
    }
    
    // clamp
    return Math.max(10, Math.min(99, base + Math.floor(Math.random() * 8)));
  };

  const handlePredictPlacement = () => {
    const prob = calculatePlacementPercent(studentGpa, hasInternship);
    setPlacementProbability(prob);
  };

  // Local rule-based Sentiment Classifier Simulator
  const handleAnalyzeSentiment = () => {
    const txt = tweetText.toLowerCase();
    let score = 0;
    const posWords = ['good', 'great', 'awesome', 'excellent', 'amazing', 'productive', 'love', 'insightful', 'happy', 'best', 'fast', 'smooth'];
    const negWords = ['bad', 'slow', 'poor', 'down', 'issue', 'broken', 'bug', 'error', 'fails', 'worst', 'clunky', 'terrible'];
    
    posWords.forEach(w => { if (txt.includes(w)) score += 2; });
    negWords.forEach(w => { if (txt.includes(w)) score -= 2; });

    let classification: 'Positive' | 'Neutral' | 'Negative' = 'Neutral';
    let conf = 50 + Math.floor(Math.random() * 25);

    if (score > 0) {
      classification = 'Positive';
      conf = Math.min(99, 70 + (score * 5) + Math.floor(Math.random() * 5));
    } else if (score < 0) {
      classification = 'Negative';
      conf = Math.min(99, 70 + (Math.abs(score) * 5) + Math.floor(Math.random() * 5));
    }

    const matchedKeywords = [...posWords, ...negWords].filter(w => txt.includes(w));

    setSentimentResult({
      sentiment: classification,
      confidence: conf,
      keywords: matchedKeywords.length > 0 ? matchedKeywords : ['general-context']
    });
  };

  // 4. Student Performance Tracker States & Predictive Calculators
  const [studyHours, setStudyHours] = useState(6);
  const [mockScore, setMockScore] = useState(75);
  const [predictedCgpa, setPredictedCgpa] = useState<number | null>(7.9);

  const calculatePredictedCgpa = (hours: number, mock: number) => {
    // 0 to 12 study hours, 0 to 100 mock score
    const baseCgpa = 5.0 + (mock / 100) * 4.0;
    const hoursBonus = (hours - 5) * 0.15;
    const result = Math.max(5.0, Math.min(10.0, parseFloat((baseCgpa + hoursBonus).toFixed(2))));
    return result;
  };

  const handleEstimateCgpa = () => {
    const cgpa = calculatePredictedCgpa(studyHours, mockScore);
    setPredictedCgpa(cgpa);
  };

  return (
    <motion.div
      id={`project-card-${project.id}`}
      whileHover={{ 
        y: -6, 
        rotateX: 2.5, 
        rotateY: -2.5, 
        scale: 1.015, 
        transition: { type: 'spring', stiffness: 350, damping: 20 } 
      }}
      style={{ perspective: 1000 }}
      className={`rounded-2xl border transition-all duration-300 flex flex-col h-full overflow-hidden ${
        isDarkMode 
          ? 'glass-panel-dark border-slate-800/80 hover:border-slate-700 hover:shadow-slate-950/20 shadow-xl' 
          : 'glass-panel-light border-slate-200 hover:border-slate-300/80 shadow-lg'
      }`}
    >
      {/* Category Indicator Top Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500" />

      {/* Interactive Project Banner Image with hover effects */}
      <div 
        onClick={() => {
          setIsLightboxOpen(true);
          setCurrentImgIdx(0);
        }}
        className="relative h-44 w-full overflow-hidden group cursor-pointer border-b border-slate-700/10 dark:border-slate-800/60"
      >
        <img 
          src={project.images[0].url} 
          alt={`${project.title} Banner`} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-950/50 group-hover:bg-slate-950/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="px-3 py-1.5 bg-black/85 text-white rounded-lg text-xs font-mono font-bold border border-slate-800 flex items-center gap-1.5 shadow-lg select-none">
            <Maximize2 size={13} className="text-blue-500" />
            Explore Blueprints ({project.images.length})
          </div>
        </div>
        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-mono text-slate-300 border border-slate-800 backdrop-blur-sm shadow select-none">
          {project.images.length} views
        </span>
      </div>

      <div className="p-5 md:p-6 flex-1 flex flex-col">
        {/* Title and Badge Headers */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-blue-500 font-bold block mb-1">
              {project.category === 'data-eng' ? 'Data Engineering & Analytics' : 'Machine Learning & AI'}
            </span>
            <h3 className="text-xl md:text-2xl font-bold font-display text-slate-800 dark:text-white leading-tight">
              {project.title}
            </h3>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              {project.subtitle}
            </p>
          </div>

          <div className="flex gap-1.5 flex-wrap">
            {project.tech.map((t) => {
              const info = getTechStylesAndIcon(t);
              return (
                <span 
                  id={`project-badge-${project.id}-${t}`} 
                  key={t} 
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border flex items-center gap-1 transition-all hover:scale-105 active:scale-95 ${info.classes}`}
                >
                  {info.icon}
                  <span>{t}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Multi-Tab Navigation */}
        <div className={`flex border-b text-xs font-medium my-4 ${
          isDarkMode ? 'border-slate-800 bg-slate-950/20' : 'border-slate-200 bg-slate-50'
        } rounded-lg p-0.5`}>
          <button
            id={`tab-overview-${project.id}`}
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 text-center rounded-md transition-all font-mono font-bold ${
              activeTab === 'overview'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Overview
          </button>
          <button
            id={`tab-challenge-${project.id}`}
            onClick={() => setActiveTab('challenge')}
            className={`flex-1 py-2 text-center rounded-md transition-all font-mono font-bold ${
              activeTab === 'challenge'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Case Study
          </button>
          <button
            id={`tab-interactive-${project.id}`}
            onClick={() => setActiveTab('interactive')}
            className={`flex-1 py-2 text-center rounded-md transition-all font-mono font-bold flex items-center justify-center gap-1.5 uppercase tracking-wide bg-gradient-to-r ${
              activeTab === 'interactive'
                ? 'from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-900/50'
            }`}
          >
            <Play size={11} className={activeTab === 'interactive' ? 'animate-pulse' : ''} /> Sandbox
          </button>
        </div>

        {/* Tab Contents Frame */}
        <div className="flex-1 min-h-[220px]">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                id={`overview-${project.id}`}
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Highlights Bullet List */}
                <ul className="space-y-2.5">
                  {project.features.map((feat, fIdx) => (
                    <li id={`feat-${project.id}-${fIdx}`} key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <span className="mt-1 flex-shrink-0 text-emerald-500">
                        <CheckCircle size={14} className="fill-emerald-500/10" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Measurable outcomes section */}
                <div className={`mt-4 p-3.5 rounded-xl border border-dashed text-xs leading-relaxed ${
                  isDarkMode 
                    ? 'bg-emerald-950/10 border-emerald-800/40 text-emerald-300/90' 
                    : 'bg-emerald-50/50 border-emerald-200 text-emerald-800'
                }`}>
                  <span className="font-bold flex items-center gap-1 font-display tracking-wide uppercase text-[10px] text-emerald-500 dark:text-emerald-400 mb-0.5">
                    Measurable Analytical Outcome
                  </span>
                  {project.outcome}
                </div>
              </motion.div>
            )}

            {activeTab === 'challenge' && (
              <motion.div
                id={`challenge-${project.id}`}
                key="challenge"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4 text-xs sm:text-sm leading-relaxed"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold font-mono tracking-wide uppercase text-red-400 flex items-center gap-1.5">
                    <HelpCircle size={12} /> The Challenge
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 italic pl-1 border-l border-red-500/40">
                    "{project.challenge}"
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-bold font-mono tracking-wide uppercase text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck size={12} /> The Solution
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 pl-1 border-l border-emerald-500/40">
                    {project.solution}
                  </p>
                </div>

                <button
                  id={`view-full-case-study-tab-btn-${project.id}`}
                  onClick={() => setIsCaseStudyOpen(true)}
                  className="mt-3 w-full py-2 px-3 focus:outline-none rounded-xl border border-blue-500/25 hover:border-blue-500/40 bg-blue-500/5 hover:bg-blue-500/10 text-blue-500 dark:text-cyan-400 font-mono text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <BookOpen size={13} />
                  View Full Case Study
                </button>
              </motion.div>
            )}

            {activeTab === 'interactive' && (
              <motion.div
                id={`interactive-${project.id}`}
                key="interactive"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* 1. Retail Sales Interactive Simulator */}
                {project.id === 'retail-sales' && (
                  <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase text-blue-500">
                        Interactive Dashboard Filters
                      </span>
                      <span className="text-[10px] italic">Live Star Schema Simulation</span>
                    </div>

                    <div className="grid grid-cols-4 gap-1 p-0.5 bg-slate-100 dark:bg-slate-900 rounded-lg border dark:border-slate-800">
                      {['All', 'Electronics', 'Apparel', 'Home'].map((cat) => (
                        <button
                          id={`sales-btn-${cat}`}
                          key={cat}
                          onClick={() => setSalesCategory(cat)}
                          className={`py-1.5 text-center text-[10px] md:text-xs rounded font-medium transition-all ${
                            salesCategory === cat
                              ? 'bg-blue-500 text-white shadow-sm'
                              : 'hover:text-slate-800 dark:hover:text-slate-100 text-slate-500'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Simulated visual analytics box */}
                    <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-850 font-mono space-y-2">
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold border-b border-slate-800 pb-1">
                        <span>DIMENSION_CATEGORY</span>
                        <span>SIM_GROSS_REVENUE</span>
                      </div>

                      {project.mockData.categories
                        .filter((c: any) => salesCategory === 'All' || c.name.startsWith(salesCategory) || (salesCategory === 'Home' && c.name === 'Home Goods'))
                        .map((c: any, index: number) => {
                          const revenueVal = salesCategory === 'All' ? c.percentage * 1000 : c.percentage * 3000;
                          return (
                            <div id={`sim-sales-bar-${index}`} key={c.name} className="space-y-1">
                              <div className="flex justify-between text-[11px]">
                                <span className="text-slate-300">{c.name}</span>
                                <span className="text-emerald-400">${revenueVal.toLocaleString()}</span>
                              </div>
                              <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-blue-500 rounded-full" 
                                  style={{ width: `${c.percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}

                      <div className="text-[9px] text-blue-400 leading-relaxed italic pt-1 flex items-center gap-1">
                        <Info size={10} /> Live Power BI metrics populated through Azure Synapse pooling logs.
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Sentiment Classifier Simulator */}
                {project.id === 'twitter-sentiment' && (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-blue-500 flex justify-between">
                        <span>NLP Live Text Preprocessor</span>
                        <span className="text-slate-400 dark:text-slate-500">Raw Input String</span>
                      </label>
                      <div className="flex gap-1.5">
                        <input
                          id="sentiment-input"
                          type="text"
                          value={tweetText}
                          onChange={(e) => setTweetText(e.target.value)}
                          placeholder="Type an experimental feedback tweet..."
                          className="flex-1 text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-850 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <button
                          id="sentiment-btn-analyze"
                          onClick={handleAnalyzeSentiment}
                          className="px-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-mono flex items-center justify-center gap-1"
                        >
                          Verify
                        </button>
                      </div>
                    </div>

                    {sentimentResult && (
                      <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800 text-xs font-mono space-y-2">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                          <span className="text-[10px] text-slate-400 font-bold uppercase">Classification Outcome</span>
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sentimentResult.sentiment === 'Positive' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            sentimentResult.sentiment === 'Negative' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                            'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {sentimentResult.sentiment === 'Positive' && <Smile size={10} />}
                            {sentimentResult.sentiment === 'Neutral' && <Meh size={10} />}
                            {sentimentResult.sentiment === 'Negative' && <Frown size={10} />}
                            {sentimentResult.sentiment}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-[10px]">
                          <div>
                            <span className="text-slate-400 block mb-0.5">Confidence Score</span>
                            <span className="text-slate-100 font-bold text-xs">{sentimentResult.confidence}% Precision</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block mb-0.5">Identified Tokenized Keys</span>
                            <span className="text-blue-400 font-bold max-w-full truncate block">
                              {sentimentResult.keywords.join(', ')}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Student Placement Simulator */}
                {project.id === 'student-predictor' && (
                  <div className="space-y-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                    <span className="text-[10px] font-bold uppercase text-blue-500 inline-block">
                      Classifier Vector Variable Constraints
                    </span>

                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span>Academic CGPA:</span>
                          <span className="text-blue-500 font-bold">{studentGpa.toFixed(1)} / 10.0</span>
                        </div>
                        <input
                          id="gpa-input-range"
                          type="range"
                          min="5.0"
                          max="10.0"
                          step="0.1"
                          value={studentGpa}
                          onChange={(e) => setStudentGpa(parseFloat(e.target.value))}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-[11px]">Completed Industry Internship:</span>
                        <button
                          id="internship-toggle"
                          onClick={() => setHasInternship(!hasInternship)}
                          className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${
                            hasInternship
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-transparent'
                          }`}
                        >
                          {hasInternship ? 'YES (Active Weight)' : 'NO / None'}
                        </button>
                      </div>

                      <button
                        id="predict-placement-btn"
                        onClick={handlePredictPlacement}
                        className="w-full py-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-lg font-mono text-[11px] transition-all flex items-center justify-center gap-1"
                      >
                        <RefreshCw size={11} /> Recalculate Placement Probability
                      </button>

                      {placementProbability !== null && (
                        <div className="p-2.5 bg-slate-950/40 rounded-lg border border-slate-850 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 uppercase font-bold">Placement Probability</span>
                          <span className={`text-sm font-bold font-display ${
                            placementProbability >= 80 ? 'text-emerald-400' :
                            placementProbability >= 50 ? 'text-amber-400' : 'text-red-400'
                          }`}>
                            {placementProbability}% Probability
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 4. Student Performance Tracker Simulator */}
                {project.id === 'student-tracker' && (
                  <div className="space-y-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                    <span className="text-[10px] font-bold uppercase text-blue-500 inline-block">
                      Regression Trajectory Simulator
                    </span>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span>Weekly Study Hours:</span>
                          <span className="text-blue-500 font-bold">{studyHours} Hours / Week</span>
                        </div>
                        <input
                          id="study-hours-input"
                          type="range"
                          min="0"
                          max="12"
                          step="1"
                          value={studyHours}
                          onChange={(e) => setStudyHours(parseInt(e.target.value))}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span>Mock Exam Score:</span>
                          <span className="text-blue-500 font-bold">{mockScore}% Grade</span>
                        </div>
                        <input
                          id="mock-score-input"
                          type="range"
                          min="30"
                          max="100"
                          step="1"
                          value={mockScore}
                          onChange={(e) => setMockScore(parseInt(e.target.value))}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                      </div>

                      <button
                        id="predict-tracker-btn"
                        onClick={handleEstimateCgpa}
                        className="w-full py-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-lg font-mono text-[11px] transition-all flex items-center justify-center gap-1"
                      >
                        <RefreshCw size={11} /> Generate CGPA Projection
                      </button>

                      {predictedCgpa !== null && (
                        <div className="p-2.5 bg-slate-950/40 rounded-lg border border-slate-850 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-slate-400 uppercase font-bold">Predicted Outcome</span>
                            <span className="text-xs text-blue-400 font-bold">{predictedCgpa.toFixed(2)} CGPA</span>
                          </div>
                          <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-300"
                              style={{ width: `${(predictedCgpa / 10) * 100}%` }}
                            />
                          </div>
                          <p className="text-[9px] text-slate-400 leading-normal italic">
                            * Note: Based on linear multi-variable regression mapping {studyHours} hours and {mockScore}% exam strength correlation vectors.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Recruiter Quick Stats Summary Bar */}
        <div className={`mt-4 p-3 rounded-xl border flex items-center justify-between text-[11px] font-mono shadow-sm ${
          isDarkMode 
            ? 'bg-slate-950/40 border-slate-900/80 text-slate-300' 
            : 'bg-slate-50/70 border-slate-200/80 text-slate-600'
        }`}>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-0.5">Language</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{project.primaryLanguage}</span>
          </div>
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-850" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-0.5">Framework</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{project.framework}</span>
          </div>
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-850" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-0.5">Difficulty</span>
            <span className={`font-bold ${
              project.difficultyLevel === 'Advanced' ? 'text-rose-600 dark:text-rose-400' : 'text-blue-600 dark:text-cyan-400'
            }`}>
              {project.difficultyLevel}
            </span>
          </div>
        </div>

        {/* Project Technology Details & Repository CTA */}
        <div className="mt-5 pt-4 border-t border-slate-700/20 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 dark:text-slate-500">
            <Terminal size={12} />
            Output verified
          </div>

          <div className="flex items-center gap-1.5 md:gap-2">
            <a
              id={`project-github-link-${project.id}`}
              href="https://github.com/maruthisannapaneni"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg border transition-all ${
                isDarkMode 
                  ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-300 hover:text-white' 
                  : 'border-slate-200 bg-slate-55 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
              title="View Repository"
            >
              <Github size={14} />
            </a>
            <button
              id={`project-case-study-btn-${project.id}`}
              onClick={() => setIsCaseStudyOpen(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold font-mono rounded-lg border transition-all cursor-pointer ${
                isDarkMode
                  ? 'border-slate-800 bg-slate-900/40 hover:bg-slate-800 text-cyan-400 hover:text-cyan-300'
                  : 'border-slate-250 bg-white hover:bg-slate-50 text-blue-600 hover:text-blue-700'
              }`}
            >
              <BookOpen size={13} />
              <span>Case Study</span>
            </button>
            <button
              id={`project-preview-btn-${project.id}`}
              onClick={() => {
                // Instantly open the simulation sandbox tab
                setActiveTab('interactive');
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold font-mono rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-all shadow-sm shadow-blue-500/10 text-nowrap cursor-pointer hover:scale-102"
            >
              <span>Interact Live</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Immersive Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 md:p-6 bg-black/95 select-none backdrop-blur-md"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Close trigger on top right */}
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title="Close system view (Esc)"
            >
              <X size={20} />
            </button>

            {/* Gallery Navigation Left */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImg();
              }}
              className="absolute left-4 md:left-8 p-3 rounded-full bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white transition-colors cursor-pointer border border-slate-800/40"
              title="Previous blueprint"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Main Image Viewport Area */}
            <div 
              className="max-w-5xl w-full max-h-[70vh] flex items-center justify-center relative rounded-xl overflow-hidden shadow-2xl border border-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img 
                key={currentImgIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={project.images[currentImgIdx].url} 
                alt={project.images[currentImgIdx].caption} 
                className="max-w-full max-h-[70vh] object-contain text-white"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Title, Caption and Status Bar */}
            <div 
              className="max-w-3xl w-full text-center mt-6 space-y-2 pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="inline-block px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-[10px] tracking-widest uppercase">
                {project.title} — Blueprint {currentImgIdx + 1} of {project.images.length}
              </span>
              <p className="text-sm md:text-base text-slate-300 font-medium">
                {project.images[currentImgIdx].caption}
              </p>
              
              {/* Pagination Dots */}
              <div className="flex justify-center gap-1.5 pt-2">
                {project.images.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setCurrentImgIdx(dotIdx)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      currentImgIdx === dotIdx ? 'bg-blue-500 w-5' : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Gallery Navigation Right */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImg();
              }}
              className="absolute right-4 md:right-8 p-3 rounded-full bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white transition-colors cursor-pointer border border-slate-800/40"
              title="Next blueprint"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Case Study Modal */}
      <AnimatePresence>
        {isCaseStudyOpen && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCaseStudyOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
              className={`relative w-full max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border flex flex-col shadow-2xl z-10 ${
                isDarkMode 
                  ? 'bg-slate-950 border-slate-800 text-slate-100' 
                  : 'bg-white border-slate-205 text-slate-800'
              }`}
            >
              {/* Category Gradient strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500" />

              {/* Close Button */}
              <button
                onClick={() => setIsCaseStudyOpen(false)}
                className={`absolute top-4 right-4 p-2 rounded-full border transition-all z-[20] cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white'
                    : 'border-slate-200 bg-slate-55 hover:bg-slate-100 text-slate-500 hover:text-slate-800'
                }`}
                title="Close case study (Esc)"
              >
                <X size={16} />
              </button>

              {/* Header section (Non-scrollable, elegant) */}
              <div className={`p-6 border-b ${isDarkMode ? 'border-slate-900 bg-slate-950/50' : 'border-slate-100 bg-slate-50/50'}`}>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-blue-500 font-bold">
                    {project.category === 'data-eng' ? 'Data Engineering & Analytics' : 'Machine Learning & AI'}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-205/40 dark:border-slate-800">
                    CASE_REF_{project.id.toUpperCase()}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-800 dark:text-white leading-tight">
                  {project.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                  {project.subtitle}
                </p>
              </div>

              {/* Scrollable Content Pane */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
                {/* 2-Column Responsive Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  
                  {/* Left Column: Visual/Gallery Representation */}
                  <div className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden border border-slate-700/15 dark:border-slate-800/80 group">
                      <img
                        src={project.images[0].url}
                        alt={`${project.title} detailed analysis`}
                        className="w-full h-auto aspect-video object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-slate-900/40 flex items-end p-3">
                        <span className="text-[10px] font-mono bg-black/75 backdrop-blur-sm border border-slate-800 text-slate-300 px-2.5 py-1 rounded">
                          {project.images[0].caption}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl p-4 border space-y-2.5 font-mono text-[11px] bg-slate-950/20 border-slate-700/10 dark:border-slate-850/60">
                      <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                        <Terminal size={11} /> Project Technical Schema
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => {
                          const info = getTechStylesAndIcon(t);
                          return (
                            <span 
                              key={t} 
                              className={`px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border flex items-center gap-1.5 text-xs font-mono font-medium ${info.classes}`}
                            >
                              {info.icon}
                              <span>{t}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Features list in Modal */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] block font-mono font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                        Key Architecture Elements
                      </span>
                      <ul className="space-y-2">
                        {project.features.map((feat, fIdx) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                            <span className="mt-0.5 flex-shrink-0 text-emerald-500">
                              <CheckCircle size={13} className="fill-emerald-500/10" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Deep-dive Analytical Details */}
                  <div className="space-y-6">
                    {/* The Challenge Block */}
                    <div className={`p-4 rounded-xl border-l-4 space-y-2 ${
                      isDarkMode 
                        ? 'bg-red-500/5 border-red-500/50 text-slate-300' 
                        : 'bg-red-50/40 border-red-500/60 text-slate-700'
                    }`}>
                      <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-red-500 dark:text-red-400 flex items-center gap-1.5">
                        <HelpCircle size={13} /> The Challenge
                      </span>
                      <p className="text-xs sm:text-sm leading-relaxed font-sans italic">
                        "{project.challenge}"
                      </p>
                    </div>

                    {/* The Solution Block */}
                    <div className={`p-4 rounded-xl border-l-4 space-y-2 ${
                      isDarkMode 
                        ? 'bg-blue-500/5 border-blue-500/50 text-slate-300' 
                        : 'bg-blue-50/40 border-blue-500/60 text-slate-700'
                    }`}>
                      <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-blue-500 dark:text-blue-400 flex items-center gap-1.5">
                        <ShieldCheck size={13} /> Engineered Solution & Process
                      </span>
                      <p className="text-xs sm:text-sm leading-relaxed font-sans">
                        {project.solution}
                      </p>
                    </div>

                    {/* The Outcome Block */}
                    <div className={`p-5 rounded-xl border-l-4 space-y-2 ${
                      isDarkMode 
                        ? 'bg-emerald-500/5 border-emerald-500/50 text-slate-300' 
                        : 'bg-emerald-50/40 border-emerald-500/60 text-slate-700'
                    }`}>
                      <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-emerald-500 dark:text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle size={13} className="text-emerald-500" /> Quantified Strategic Outcome
                      </span>
                      <p className="text-xs sm:text-sm font-medium leading-relaxed font-sans text-emerald-700 dark:text-emerald-300">
                        {project.outcome}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Action Footer (Sticky/Fixed) */}
              <div className={`p-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                isDarkMode ? 'border-slate-900 bg-slate-950/80' : 'border-slate-100 bg-slate-50/80'
              }`}>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                  <Terminal size={11} className="text-blue-500" />
                  ANALYSIS_NODE_ONLINE
                </div>

                <div className="flex gap-2.5">
                  <a
                    href="https://github.com/maruthisannapaneni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold font-mono rounded-xl border transition-all ${
                      isDarkMode 
                        ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-300 hover:text-white' 
                        : 'border-slate-205 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Github size={13} />
                    GitHub Source
                  </a>
                  
                  <button
                    onClick={() => {
                      setIsCaseStudyOpen(false);
                      setActiveTab('interactive');
                    }}
                    className="flex items-center gap-1 px-3.5 py-2 text-xs font-bold font-mono rounded-xl bg-blue-500 hover:bg-blue-600 text-white transition-all shadow-sm shadow-blue-500/10 cursor-pointer"
                  >
                    <Play size={11} /> Open Sandbox Studio
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

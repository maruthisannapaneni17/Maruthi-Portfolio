import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useDragControls } from 'motion/react';
import { X, Send, Sparkles, Terminal } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'pluto' | 'user';
  text: string;
  timestamp: string;
}

interface PlutoAssistantProps {
  isDarkMode: boolean;
}

// Custom Premium Cute Dog Avatar representation of Pluto, the Portfolio Companion Dog
function BitmojiSymbol({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background Circle with deep space cosmic mesh styling */}
      <circle cx="50" cy="50" r="48" fill="url(#dogBgpGradient)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      
      <defs>
        <linearGradient id="dogBgpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="dogFur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="dogSnout" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF7ED" />
          <stop offset="100%" stopColor="#FFEDD5" />
        </linearGradient>
        <linearGradient id="dogEars" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
      </defs>
      
      {/* Floppy Ear Left - beautifully curved behind/on side of head */}
      <path d="M22,34 C12,34 10,64 18,72 C24,78 30,68 28,50 Z" fill="url(#dogEars)" />
      
      {/* Floppy Ear Right - beautifully curved behind/on side of head */}
      <path d="M78,34 C88,34 90,64 82,72 C76,78 70,68 72,50 Z" fill="url(#dogEars)" />
      
      {/* Puppy Face Head */}
      <rect x="26" y="32" width="48" height="42" rx="21" fill="url(#dogFur)" />
      
      {/* Highlight/Patch over one eye (for extra cute puppy look) */}
      <circle cx="38" cy="46" r="10" fill="#EA580C" opacity="0.4" />
      
      {/* Warm rosy blushing cheeks */}
      <circle cx="34" cy="58" r="4" fill="#F43F5E" opacity="0.4" />
      <circle cx="66" cy="58" r="4" fill="#F43F5E" opacity="0.4" />
      
      {/* Adorable shiny black eyes */}
      <circle cx="38" cy="46" r="4" fill="#1E293B" />
      <circle cx="62" cy="46" r="4" fill="#1E293B" />
      
      {/* Eye shine highlights (cute anime style) */}
      <circle cx="36.5" cy="44.5" r="1.3" fill="#FFFFFF" />
      <circle cx="39.5" cy="47.5" r="0.6" fill="#FFFFFF" />
      <circle cx="60.5" cy="44.5" r="1.3" fill="#FFFFFF" />
      <circle cx="63.5" cy="47.5" r="0.6" fill="#FFFFFF" />

      {/* Cute small eyebrows */}
      <path d="M34,39 Q38,36 42,39" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M58,39 Q62,36 66,39" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Rounded muzzle (snout) */}
      <ellipse cx="50" cy="58" rx="11" ry="8" fill="url(#dogSnout)" />
      
      {/* Dark tender dog nose */}
      <path d="M46,55 C46,52 54,52 54,55 C54,58 50,60 50,60 C50,60 46,58 46,55 Z" fill="#0F172A" />
      
      {/* Gentle puppy smile lines */}
      <path d="M46,60 C46,62 50,64 50,60 C50,64 54,62 54,60" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      
      {/* Tiny happy pink tongue peaking out */}
      <path d="M48,61 C48,65 52,65 52,61 Z" fill="#F43F5E" />
      
      {/* Smart Tech Collar (with celestial Pluto vibes) */}
      <path d="M31,71 L69,71 C66,75 34,75 31,71 Z" fill="#EF4444" />
      
      {/* Collar Tag (Shiny Blue Space Star/Planet Medal) */}
      <circle cx="50" cy="76" r="4.5" fill="#0EA5E9" stroke="#FBBF24" strokeWidth="1" />
      {/* Sparkle detailing on collar star */}
      <circle cx="50" cy="76" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

export default function PlutoAssistant({ isDarkMode }: PlutoAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const dragControls = useDragControls();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting',
      sender: 'pluto',
      text: "Hi there! I'm Pluto, your companion AI assistant and portfolio guide. 💫 Ask me anything about Maruthi's AI & Data Science projects, academic track, or technical skills!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const quickPrompts = [
    { label: "Who is Maruthi?", query: "About Maruthi Sannapaneni" },
    { label: "Why Pluto?", query: "Why are you named Pluto?" },
    { label: "Academic Profile GPA", query: "What is his university and GPA?" },
    { label: "Portfolio Projects", query: "Explain his portfolio projects" },
    { label: "Core Tech Stack", query: "What programming languages and tools does he use?" },
    { label: "Direct Action / Contact", query: "How to hire or contact Maruthi?" }
  ];

  const getPlutoResponse = (input: string): string => {
    const query = input.toLowerCase();
    
    if (query.includes('pluto') || query.includes('name') || query.includes('why')) {
      return "I am named Pluto—named after the resilient and iconic outer orb of our solar system! Just like Pluto, Maruthi believes in looking past surface metrics to uncover deep, long-range correlations hidden within complex data manifolds. Plus, I think it's a great companion name! 🛰️";
    }
    if (query.includes('gpa') || query.includes('university') || query.includes('education') || query.includes('academic') || query.includes('track') || query.includes('score')) {
      return "Maruthi is pursuing a B.Tech in Artificial Intelligence & Data Science at Dhanalakshmi Srinivasan University. He maintains a solid 7.6 / 10.0 GPA, centering his studies around statistical machine learning, applied predictive models, and clean dashboard intelligence.";
    }
    if (query.includes('maruthi') || query.includes('who is') || query.includes('about') || query.includes('nominee')) {
      return "Maruthi Sannapaneni is an aspiring Data Scientist, Data Analyst & student. He specializes in cleaning messy tabular databases, performing exploratory data analysis (EDA), and building scalable machine learning models with Python, Pandas, Scikit-Learn, SQL, and Power BI.";
    }
    if (query.includes('project') || query.includes('portfolio') || query.includes('interactive') || query.includes('code') || query.includes('work')) {
      return "Maruthi has engineered premium analytical systems, including:\n\n1. 📊 **Student Performance regressors**: Predicts end-semester CGPA based on active study hours and mock scores.\n2. 📄 **ETL Log Stream pipeline**: Simulated high-throughput messaging logger.\n3. 🐦 **Twitter Sentiment Classifier**: Supervised classification modeling on social text feeds.\n\nYou can click 'Open Sandbox Studio' or 'Interact Live' next to the project cards to test them out right now!";
    }
    if (query.includes('contact') || query.includes('email') || query.includes('reach') || query.includes('social') || query.includes('hire') || query.includes('phone')) {
      return "You can get in touch with Maruthi directly via email at **maruthisannapaneni@gmail.com**! Or you can commit a message inside the secure Contact form at the bottom of the page. He is based in Andhra Pradesh / Chennai, and is open to immediate internships and roles.";
    }
    if (query.includes('skill') || query.includes('tool') || query.includes('technologies') || query.includes('python') || query.includes('stack')) {
      return "His primary technical stack includes: **Python (Scikit-Learn, Pandas, NumPy)**, **SQL (MySQL, relational models)**, **Azure Cloud Services**, **Git**, and **Power BI / Tableau** for executive data dashboards. He also works with full-stack setups using classic HTML, Tailwind CSS, and React.";
    }
    if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('hola')) {
      return "Greetings! I'm Pluto 🐶. How can I assist you with analyzing Maruthi's professional metrics or background today?";
    }
    
    return "That sounds like a fascinating analytical dimension! While my heuristic matrices are limited, I can guarantee that Maruthi is highly skilled in regression mapping, automated pipelines, and clean EDA visualizations. Ask me about his 'GPA', 'Core Tech Stack', or 'Portfolio Projects'!";
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate Pluto's processing lag for maximum conversational depth
    setTimeout(() => {
      const plutoReply = getPlutoResponse(textToSend);
      const plutoMsg: ChatMessage = {
        id: `plt-${Date.now()}`,
        sender: 'pluto',
        text: plutoReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, plutoMsg]);
      setIsTyping(false);
    }, 650);
  };

  return (
    <motion.div 
      id="pluto-assistant" 
      drag
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.08}
      dragConstraints={{
        left: typeof window !== 'undefined' ? -window.innerWidth + 350 : -1000,
        right: 20,
        top: typeof window !== 'undefined' ? -window.innerHeight + 450 : -800,
        bottom: 20
      }}
      className="fixed bottom-6 right-6 z-50 font-sans"
    >
      <AnimatePresence>
        {/* Toggleable Assistant Main Shell */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className={`w-[320px] sm:w-[380px] h-[480px] rounded-2xl border flex flex-col shadow-2xl overflow-hidden mb-4 ${
              isDarkMode 
                ? 'bg-[#0b0f19] border-slate-800 text-slate-100 shadow-slate-950/40' 
                : 'bg-white border-slate-205 text-slate-800 shadow-slate-300/30'
            }`}
          >
            {/* Header branding strip - serves as secondary drag trigger too */}
            <div 
              onPointerDown={(e) => dragControls.start(e)}
              className="h-1.5 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 cursor-move" 
              style={{ touchAction: 'none' }}
              title="Drag here to reposition panel"
            />
            
            {/* Header details bar */}
            <div 
              onPointerDown={(e) => {
                // Drag start but ignore triggers on interactive child buttons or input elements
                const target = e.target as HTMLElement;
                if (!target.closest('button')) {
                  dragControls.start(e);
                }
              }}
              style={{ touchAction: 'none', cursor: 'grab' }}
              className={`p-4 border-b flex items-center justify-between select-none ${
                isDarkMode ? 'border-slate-850 bg-slate-950/50' : 'border-slate-100 bg-slate-50'
              }`}
              title="Drag anywhere here to relocate Pluto Assistant"
            >
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center overflow-hidden">
                    <BitmojiSymbol className="w-10 h-10" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-[#0b0f19] rounded-full animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-mono tracking-wide uppercase text-blue-500 flex items-center gap-1.5">
                    Pluto
                    <Sparkles size={11} className="text-cyan-400 animate-pulse" />
                  </h4>
                  <span className="text-[9px] font-mono text-slate-400 block uppercase">
                    Portfolio Companion AI Node
                  </span>
                </div>
              </div>
              
              <button
                onClick={() => setIsOpen(false)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  isDarkMode 
                    ? 'border-slate-800 bg-slate-900/40 hover:bg-slate-800 text-slate-400 hover:text-white' 
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-850'
                }`}
                title="Close chat pane"
              >
                <X size={14} />
              </button>
            </div>

            {/* Chat Messages Body Log */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-opacity-30 flex flex-col">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  <div
                    className={`px-3 py-2 rounded-2xl text-xs leading-relaxed font-sans whitespace-pre-wrap shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-650 text-white rounded-tr-none'
                        : isDarkMode
                          ? 'bg-slate-900/60 border border-slate-850 text-slate-200 rounded-tl-none'
                          : 'bg-slate-100 border border-slate-200/50 text-slate-800 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[8px] font-mono text-slate-500 mt-1 uppercase">
                    {msg.sender === 'user' ? 'Guest' : 'Pluto'} • {msg.timestamp}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="self-start items-start flex flex-col max-w-[80%]">
                  <div className={`px-3.5 py-2.5 rounded-2xl text-xs rounded-tl-none flex items-center gap-1.5 ${
                    isDarkMode ? 'bg-slate-900/50 border border-slate-850 text-slate-400' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Prompt suggestions chip panel */}
            <div className={`p-2.5 border-t ${
              isDarkMode ? 'border-slate-900 bg-slate-950/20' : 'border-slate-100 bg-slate-50/50'
            }`}>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin select-none">
                {quickPrompts.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => handleSendMessage(p.query)}
                    className={`py-1 px-2.5 rounded-full font-mono text-[10px] whitespace-nowrap transition-all border cursor-pointer ${
                      isDarkMode
                        ? 'border-slate-800 hover:border-slate-700 bg-slate-900/40 text-slate-400 hover:text-cyan-400'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600 hover:text-blue-500'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input message form controls */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className={`p-3 border-t flex items-center gap-1.5 bg-opacity-70 ${
                isDarkMode ? 'border-slate-850 bg-slate-950' : 'border-slate-100 bg-white'
              }`}
            >
              <div className="absolute left-4 pointer-events-none opacity-40">
                <Terminal size={11} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Query Pluto (e.g. core skills)..."
                className={`flex-1 text-xs px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-slate-900/60 border border-slate-800 text-white placeholder-slate-500' 
                    : 'bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-40 disabled:hover:bg-blue-500 transition-all flex items-center justify-center shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                <Send size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circle Floating Toggle Orb Button */}
      <motion.button
        id="pluto-toggle-button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        onPointerDown={(e) => dragControls.start(e)}
        style={{ touchAction: 'none', cursor: 'grab' }}
        className="w-13 h-13 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white flex items-center justify-center shadow-xl shadow-blue-500/25 relative cursor-pointer overflow-hidden p-0"
        aria-label="Toggle Pluto Companion Helper Chatbot"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4 z-10">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 text-[8px] font-bold font-mono text-white items-center justify-center border border-white dark:border-[#060913]">
            1
          </span>
        </span>
        <BitmojiSymbol className="w-13 h-13 rounded-full" />
      </motion.button>
    </motion.div>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { SkillCategory as SkillCategoryType } from '../types';
import { 
  Terminal, 
  Database, 
  LineChart, 
  Cpu, 
  HelpCircle,
  Code
} from 'lucide-react';

interface SkillCategoryProps {
  category: SkillCategoryType;
  isDarkMode: boolean;
  categoryIndex: number;
  showProficiency: boolean;
  key?: string | number;
}

export default function SkillCategory({ category, isDarkMode, categoryIndex, showProficiency }: SkillCategoryProps) {
  // Get icon by category header
  const getCategoryIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('programming') || t.includes('web')) return Code;
    if (t.includes('database')) return Database;
    if (t.includes('visualization') || t.includes('analytics')) return LineChart;
    return Terminal;
  };

  const IconComponent = getCategoryIcon(category.title);

  return (
    <motion.div
      id={`skill-cat-card-${categoryIndex}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
      className={`p-5 rounded-2xl border transition-all hover:scale-[1.01] ${
        isDarkMode 
          ? 'glass-panel-dark border-slate-800/80 hover:border-slate-700/80 hover:shadow-slate-900/50 shadow-md' 
          : 'glass-panel-light border-slate-200 hover:border-slate-350 shadow-sm'
      }`}
    >
      <div className="flex items-center gap-2.5 mb-5 border-b border-dashed border-slate-700/20 pb-3">
        <div className={`p-2 rounded-xl ${
          isDarkMode ? 'bg-blue-500/10 text-brand-blue border border-blue-500/20' : 'bg-blue-50 text-blue-600 border border-blue-200'
        }`}>
          <IconComponent size={18} />
        </div>
        <h3 className="font-bold text-base md:text-lg font-display text-slate-800 dark:text-slate-100">
          {category.title}
        </h3>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          {showProficiency ? (
            <motion.div
              key="proficiency-list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              {category.skills.map((skill, sIdx) => (
                <div id={`skill-item-${categoryIndex}-${sIdx}`} key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs sm:text-sm font-mono font-medium">
                    <span className="text-slate-700 dark:text-slate-300 font-sans tracking-wide">
                      {skill.name}
                    </span>
                    <span className="text-blue-500 font-bold font-mono">
                      {skill.level}%
                    </span>
                  </div>

                  <div className={`h-1.5 w-full rounded-full ${
                    isDarkMode ? 'bg-slate-900' : 'bg-slate-200'
                  } overflow-hidden`}>
                    <motion.div
                      id={`skill-bar-fill-${categoryIndex}-${sIdx}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: sIdx * 0.04, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 font-bold"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="compact-pills"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap gap-2"
            >
              {category.skills.map((skill, sIdx) => (
                <motion.div
                  key={skill.name}
                  id={`skill-pill-${categoryIndex}-${sIdx}`}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border flex items-center justify-between gap-2.5 transition-all w-full md:w-auto flex-1 min-w-[120px] ${
                    isDarkMode 
                      ? 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-850/60 hover:text-white hover:border-slate-700 shadow-sm' 
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <span className="font-sans font-medium tracking-wide truncate">{skill.name}</span>
                  <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded-md ${
                    isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {skill.level}%
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

import { motion } from 'motion/react';
import { 
  EDUCATION_DATA, 
  CERTIFICATIONS_DATA, 
  ACHIEVEMENTS_DATA 
} from '../types';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  Trophy, 
  ExternalLink, 
  TrendingUp, 
  Network, 
  FileCheck, 
  Bot,
  Zap
} from 'lucide-react';

interface ComponentProps {
  isDarkMode: boolean;
}

export function EducationSection({ isDarkMode }: ComponentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {EDUCATION_DATA.map((edu, index) => (
        <motion.div
          id={`edu-item-${index}`}
          key={edu.degree}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
          className={`p-5 rounded-xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${
            isDarkMode 
              ? 'glass-panel-dark border-slate-800 hover:border-slate-700/80' 
              : 'glass-panel-light border-slate-200 hover:shadow-md'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className={`p-2 rounded-lg text-xs leading-none font-bold ${
                isDarkMode ? 'bg-blue-500/10 text-brand-blue' : 'bg-blue-50 text-blue-600'
              }`}>
                <GraduationCap size={15} />
              </span>
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400">
                {edu.period}
              </span>
            </div>

            <h3 className="font-bold text-sm sm:text-base font-display text-slate-800 dark:text-slate-100 line-clamp-2">
              {edu.degree}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-blue-500 mt-1">
              {edu.institution}
            </p>
          </div>

          <div className="border-t border-dashed border-slate-700/10 dark:border-slate-800/40 mt-4 pt-3 flex items-center justify-between gap-1.5 flex-wrap">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <MapPin size={11} className="text-cyan-500" />
              {edu.location}
            </span>

            <span className={`px-2.5 py-0.5 font-mono font-bold rounded text-xs leading-none ${
              edu.gpa ? 'bg-emerald-500/10 text-emerald-500' : 'bg-sky-500/10 text-sky-500'
            }`}>
              {edu.gpa ? edu.gpa : `Marks: ${edu.percentage}`}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function CertificationsSection({ isDarkMode }: ComponentProps) {
  // Map standard visual styling based on issuer logos
  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'oracle': 
        return { 
          bg: 'bg-orange-500/10 border-orange-500/20 text-orange-500', 
          icon: Award, 
          glow: 'box-glow-orange' 
        };
      case 'powerbi': 
        return { 
          bg: 'bg-amber-500/10 border-amber-500/20 text-amber-500', 
          icon: TrendingUp, 
          glow: 'box-glow-blue' 
        };
      case 'hackerrank': 
        return { 
          bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500', 
          icon: FileCheck, 
          glow: 'box-glow-emerald' 
        };
      case 'automation': 
        return { 
          bg: 'bg-orange-600/10 border-orange-600/20 text-orange-400', 
          icon: Bot, 
          glow: 'box-glow-red' 
        };
      default: 
        return { 
          bg: 'bg-violet-500/10 border-violet-500/20 text-violet-500', 
          icon: Network, 
          glow: 'box-glow-violet' 
        };
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {CERTIFICATIONS_DATA.map((cert, index) => {
        const { bg, icon: IconComponent } = getBadgeColor(cert.logoType);
        return (
          <motion.div
            id={`cert-item-${index}`}
            key={cert.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className={`p-4 rounded-xl border flex flex-col justify-between transition-all hover:scale-[1.03] duration-300 ${
              isDarkMode 
                ? 'glass-panel-dark border-slate-800 hover:border-slate-700/80' 
                : 'glass-panel-light border-slate-200 hover:border-slate-300 hover:shadow-md'
            }`}
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className={`p-2 rounded-lg border text-xs font-semibold ${bg}`}>
                  <IconComponent size={14} />
                </span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border dark:border-slate-850 text-slate-400">
                  {cert.year}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-xs sm:text-sm font-display text-slate-800 dark:text-slate-100 leading-tight">
                  {cert.name}
                </h4>
                <p className="text-[10px] text-blue-500 font-mono mt-1">
                  {cert.issuer}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-2 border-t border-dashed border-slate-700/10 dark:border-slate-800/20 flex justify-end">
              <span className="text-[10px] font-mono text-slate-400 hover:text-blue-500 cursor-pointer flex items-center gap-1">
                Credential <ExternalLink size={10} className="text-slate-400" />
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function AchievementsSection({ isDarkMode }: ComponentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {ACHIEVEMENTS_DATA.map((ach, index) => (
        <motion.div
          id={`ach-item-${index}`}
          key={ach.title}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className={`p-5 rounded-2xl border flex gap-4 transition-all hover:scale-[1.01] ${
            isDarkMode 
              ? 'glass-panel-dark border-slate-800 hover:border-slate-700' 
              : 'glass-panel-light border-slate-200 hover:shadow-md'
          }`}
        >
          <div className="flex-shrink-0">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
              ach.iconType === 'hackathon' 
                ? 'bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-sm shadow-rose-500/10' 
                : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-sm shadow-emerald-500/10'
            }`}>
              {ach.iconType === 'hackathon' ? <Trophy size={18} /> : <Zap size={18} />}
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="font-bold text-sm sm:text-base font-display text-slate-800 dark:text-slate-100">
                {ach.title}
              </h3>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/10 text-brand-blue border border-blue-500/10">
                {ach.year}
              </span>
            </div>
            
            <p className="text-xs font-semibold text-blue-500 dark:text-cyan-400 font-mono">
              {ach.organization}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1.5">
              {ach.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

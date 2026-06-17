import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../types';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

export default function ExperienceTimeline({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className="relative border-l-2 border-dashed border-slate-700/20 dark:border-slate-800 ml-3.5 sm:ml-6 space-y-8 py-4">
      {EXPERIENCE_DATA.map((exp, index) => (
        <motion.div
          id={`exp-timeline-item-${index}`}
          key={exp.role + exp.company}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
          className="relative pl-7 sm:pl-10"
        >
          {/* Animated node dot */}
          <span className="absolute -left-[11px] sm:-left-[13px] top-1.5 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-900 ring-4 ring-blue-500/10 border-2 border-blue-500 z-10">
            <Briefcase size={10} className="text-blue-500" />
          </span>

          {/* Experience card detail */}
          <div className={`p-5 rounded-2xl border transition-all hover:scale-[1.01] ${
            isDarkMode 
              ? 'glass-panel-dark border-slate-800/80 hover:border-slate-700/60 shadow-lg' 
              : 'glass-panel-light border-slate-200 hover:shadow-md'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-dashed border-slate-700/10 pb-3 mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold font-display text-slate-800 dark:text-slate-100">
                  {exp.role}
                </h3>
                <span className="text-xs sm:text-sm font-semibold text-blue-500 font-mono">
                  {exp.company}
                </span>
              </div>

              {/* Badges for locations & periods */}
              <div className="flex flex-wrap gap-2 text-[10px] sm:text-xs">
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 border ${
                  isDarkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'
                }`}>
                  <Calendar size={11} className="text-blue-500" />
                  {exp.period}
                </span>

                {exp.location && (
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 border ${
                    isDarkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'
                  }`}>
                    <MapPin size={11} className="text-cyan-500" />
                    {exp.location}
                  </span>
                )}
              </div>
            </div>

            {/* Highlights listing */}
            <ul className="space-y-2.5">
              {exp.highlights.map((highlight, hIdx) => (
                <li id={`highlight-${index}-${hIdx}`} key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="mt-1 flex-shrink-0 text-emerald-500">
                    <CheckCircle size={13} className="fill-emerald-500/5 font-bold" />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

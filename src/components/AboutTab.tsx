import React from 'react';
import { motion } from 'motion/react';
import { TimelineItem } from '../types';
import { Briefcase, Calendar, Award } from 'lucide-react';

interface AboutTabProps {
  longBio: string;
  strengths: string[];
  timeline: TimelineItem[];
}

export default function AboutTab({ longBio, strengths, timeline }: AboutTabProps) {
  // Stagger animation helpers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
      id="about-tab-container"
    >
      {/* Bio Paragraph */}
      <motion.div variants={itemVariants} className="space-y-4" id="bio-section">
        <h3 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888] font-bold" id="bio-title">
          <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
          Story & Vision
        </h3>
        <p className="text-[#cccccc] leading-relaxed text-sm whitespace-pre-wrap font-sans" id="bio-text">
          {longBio}
        </p>
      </motion.div>

      {/* Core Strengths */}
      <motion.div variants={itemVariants} className="space-y-4" id="strengths-section">
        <h3 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888] font-bold" id="strengths-title">
          <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
          Core Strengths
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="strengths-grid">
          {strengths.map((str, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2, scale: 1.01 }}
              className="flex items-start gap-3.5 p-4 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 rounded-xl transition-all"
              id={`strength-card-${idx}`}
            >
              <div className="p-1 px-2.5 rounded-lg border border-white/10 bg-white/5 text-white font-semibold font-mono text-[10px]" id={`strength-number-${idx}`}>
                0{idx + 1}
              </div>
              <p className="font-semibold text-[#dddddd] text-xs font-sans mt-0.5" id={`strength-text-${idx}`}>{str}</p>
            </motion.div>
          ))}
          {strengths.length === 0 && (
            <p className="text-[#64748b] col-span-2 text-center py-6 border border-dashed border-white/10 rounded-xl" id="no-strengths-message">
              등록된 핵심 강점이 없습니다. 편집 모드에서 추가해 보세요.
            </p>
          )}
        </div>
      </motion.div>

      {/* Experience / Timeline */}
      <motion.div variants={itemVariants} className="space-y-4" id="timeline-section">
        <h3 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888] font-bold" id="timeline-title">
          <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
          Milestone Timeline
        </h3>
        <div className="relative pl-6 border-l border-white/10 space-y-8 ml-2" id="timeline-tree">
          {timeline.map((item, index) => (
            <div key={item.id} className="relative" id={`timeline-item-${item.id}`}>
              {/* Timeline dot */}
              <div 
                className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border border-white/30 bg-[#050505] flex items-center justify-center transition-transform hover:scale-125"
                id={`timeline-dot-${item.id}`}
              >
                <div className="w-1 h-1 rounded-full bg-white opacity-80"></div>
              </div>

              <div className="space-y-2" id={`timeline-content-${item.id}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1" id={`timeline-header-${item.id}`}>
                  <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-[#888888] text-[10px] font-semibold font-mono uppercase tracking-wider" id={`timeline-year-${item.id}`}>
                    {item.year}
                  </span>
                  <h4 className="text-base font-light font-serif italic text-white" id={`timeline-title-text-${item.id}`}>
                    {item.title}
                  </h4>
                </div>
                <p className="text-[#888888] text-xs whitespace-pre-wrap font-sans pl-1" id={`timeline-desc-${item.id}`}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
          {timeline.length === 0 && (
            <p className="text-[#64748b] text-center py-8 border border-dashed border-white/10 rounded-xl -ml-6" id="no-timeline-message">
              등록된 마일스톤 이력이 없습니다. 편집 모드에서 추가해 보세요.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

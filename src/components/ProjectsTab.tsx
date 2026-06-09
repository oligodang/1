import React from 'react';
import { motion } from 'motion/react';
import { ProjectItem } from '../types';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';

interface ProjectsTabProps {
  projects: ProjectItem[];
}

export default function ProjectsTab({ projects }: ProjectsTabProps) {
  // Elegant, sophisticated, dark matte and charcoal background gradients for project covers
  const gradients = [
    'from-[#111111] to-[#1a1a1a]',
    'from-[#181818] to-[#252525]',
    'from-[#0d0d0d] to-[#111111]',
    'from-[#151515] to-[#2a2a2a]',
    'from-[#202020] to-[#121212]'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
      id="projects-tab-grid"
    >
      {projects.map((proj, idx) => {
        const grad = gradients[idx % gradients.length];
        return (
          <motion.div
            key={proj.id}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="group flex flex-col bg-[#050505] border border-white/10 rounded-xl overflow-hidden hover:border-white/20 hover:bg-[#0c0c0c] transition-all flex-1"
            id={`project-card-${proj.id}`}
          >
            {/* Visual Cover Banner with clean typographic indicators */}
            <div className={`h-40 bg-gradient-to-tr ${grad} relative overflow-hidden flex items-center justify-center p-6 text-white`} id={`project-cover-${proj.id}`}>
              {/* Absolutes */}
              <div className="absolute inset-0 bg-black/30 opacity-70 group-hover:opacity-50 transition-opacity"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent)] pointer-events-none"></div>
              
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#000000aa] border border-white/10 text-white font-mono text-[9px] font-semibold uppercase tracking-widest" id={`project-year-${proj.id}`}>
                {proj.year}
              </span>

              {proj.link && (
                <a
                  href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/10 text-white transition-all hover:scale-105"
                  id={`project-link-icon-${proj.id}`}
                  title="새 창에서 확인"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {/* Central Abstract Logo / Icon */}
              <div className="z-10 text-center space-y-1.5" id={`project-meta-${proj.id}`}>
                <div className="inline-flex p-2.5 rounded-xl bg-white/5 border border-white/10 shadow-inner group-hover:scale-110 transition-transform" id={`project-icon-wrapper-${proj.id}`}>
                  <Layers className="w-5 h-5 text-white/50" />
                </div>
                <div className="text-[9px] font-mono tracking-widest text-[#888888] uppercase" id={`project-slug-${proj.id}`}>
                  {proj.tech[0] || 'Web Project'}
                </div>
              </div>
            </div>

            {/* Project Content details */}
            <div className="p-6 flex-1 flex flex-col justify-between" id={`project-body-${proj.id}`}>
              <div className="space-y-3" id={`project-details-${proj.id}`}>
                <h4 className="text-base font-light font-serif italic text-white tracking-wide transition-colors" id={`project-title-${proj.id}`}>
                  {proj.title}
                </h4>
                <p className="text-[#888888] text-xs leading-relaxed whitespace-pre-wrap font-sans" id={`project-desc-${proj.id}`}>
                  {proj.description}
                </p>
              </div>

              {/* Tech Stack Pills */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5" id={`project-techs-${proj.id}`}>
                {proj.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-sm bg-white/5 text-[#888888] font-mono text-[9px] border border-white/10 uppercase tracking-wider"
                    id={`project-tech-pill-${proj.id}-${tIdx}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}

      {projects.length === 0 && (
        <div className="text-center col-span-2 py-16 border border-dashed border-white/10 rounded-2xl" id="projects-empty-state">
          <Sparkles className="w-6 h-6 mx-auto text-zinc-600 mb-2" />
          <p className="text-zinc-500 font-sans text-xs" id="projects-empty-message">
            등록된 프로젝트가 없습니다. 편집 모드에서 프로젝트를 추가해 보세요!
          </p>
        </div>
      )}
    </motion.div>
  );
}

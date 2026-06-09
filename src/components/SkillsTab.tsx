import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillItem } from '../types';
import { Code2, Palette, Cpu, Compass } from 'lucide-react';

interface SkillsTabProps {
  skills: SkillItem[];
}

type CategoryFilter = 'All' | 'Frontend' | 'Backend' | 'Design' | 'Others';

export default function SkillsTab({ skills }: SkillsTabProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const categories: { label: string; value: CategoryFilter; icon: React.ReactNode }[] = [
    { label: '전체', value: 'All', icon: <Compass className="w-4 h-4" /> },
    { label: '프론트엔드', value: 'Frontend', icon: <Code2 className="w-4 h-4" /> },
    { label: '백엔드', value: 'Backend', icon: <Cpu className="w-4 h-4" /> },
    { label: '디자인 스택', value: 'Design', icon: <Palette className="w-4 h-4" /> },
    { label: '기타/협업', value: 'Others', icon: <Compass className="w-4 h-4" /> },
  ];

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'Frontend':
        return { bg: 'bg-white/5 border border-white/10 text-[#eeeeee]', bar: 'from-white/10 to-white' };
      case 'Backend':
        return { bg: 'bg-white/5 border border-white/10 text-[#aaaaaa]', bar: 'from-white/10 to-white/60' };
      case 'Design':
        return { bg: 'bg-white/5 border border-white/10 text-[#dddddd]', bar: 'from-white/10 to-white/80' };
      default:
        return { bg: 'bg-white/5 border border-white/10 text-zinc-400', bar: 'from-white/10 to-zinc-400' };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <div className="space-y-8" id="skills-tab-main">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-white/10" id="category-filter-row">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all uppercase tracking-wider cursor-pointer ${
              activeCategory === cat.value
                ? 'bg-white/10 border border-white/20 text-white shadow-sm'
                : 'text-[#888888] hover:text-[#eeeeee] hover:bg-white/5'
            }`}
            id={`filter-btn-${cat.value}`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeCategory} // Force re-render animation when cat changes
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
        id="skills-list-grid"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const theme = getCategoryTheme(skill.category);
            return (
              <motion.div
                key={skill.id}
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } }}
                layout
                className="p-5 bg-white/[0.02] border border-white/10 rounded-xl hover:bg-white/[0.04] hover:border-white/20 transition-all flex flex-col justify-between"
                id={`skill-card-${skill.id}`}
              >
                <div className="flex justify-between items-center mb-3.5" id={`skill-head-${skill.id}`}>
                  <div className="flex items-center gap-2.5" id={`skill-title-block-${skill.id}`}>
                    <span className="font-semibold text-white font-sans text-sm" id={`skill-title-${skill.id}`}>
                      {skill.name}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-semibold font-mono tracking-wider uppercase ${theme.bg}`} id={`skill-badge-${skill.id}`}>
                      {skill.category}
                    </span>
                  </div>
                  <span className="font-mono font-medium text-[#888888] text-xs" id={`skill-percentage-${skill.id}`}>
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden" id={`skill-bar-container-${skill.id}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
                    id={`skill-bar-fill-${skill.id}`}
                  ></motion.div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredSkills.length === 0 && (
          <p className="text-zinc-500 text-center py-10 col-span-2 border border-dashed border-white/10 rounded-xl" id="no-skills-message">
            선택된 카테고리에 등록된 스킬이 없습니다. 편집 모드에서 스킬 카테고리를 설정하고 등록해 보세요!
          </p>
        )}
      </motion.div>
    </div>
  );
}

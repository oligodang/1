import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProfileData, SkillItem, ProjectItem, TimelineItem } from '../types';
import { X, Save, Plus, Trash2, Sliders, Layers, User2, History, RotateCcw, Copy, Download, Upload } from 'lucide-react';

interface EditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: ProfileData;
  onSave: (updatedData: ProfileData) => void;
  onReset: () => void;
}

type EditSubTab = 'profile' | 'skills' | 'projects' | 'timeline' | 'backup';

export default function EditDialog({ isOpen, onClose, data, onSave, onReset }: EditDialogProps) {
  const [activeSubTab, setActiveSubTab] = useState<EditSubTab>('profile');
  
  // State clone of the ProfileData
  const [editedData, setEditedData] = useState<ProfileData>({ ...data });
  const [backupJsonText, setBackupJsonText] = useState('');
  const [jsonMessage, setJsonMessage] = useState({ text: '', isError: false });

  // Sync state when dialog opens
  React.useEffect(() => {
    if (isOpen) {
      setEditedData(JSON.parse(JSON.stringify(data))); // deep clone
      setBackupJsonText(JSON.stringify(data, null, 2));
      setJsonMessage({ text: '', isError: false });
    }
  }, [isOpen, data]);

  if (!isOpen) return null;

  const handleFieldChange = (field: keyof ProfileData, value: any) => {
    setEditedData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAll = () => {
    onSave(editedData);
    onClose();
  };

  // Strengths CSV handler
  const handleStrengthsChange = (valStr: string) => {
    const arr = valStr.split(',').map(s => s.trim()).filter(Boolean);
    handleFieldChange('strengths', arr);
  };

  // Timeline handlers
  const handleAddTimeline = () => {
    const newItem: TimelineItem = {
      id: 'item_' + Date.now(),
      year: new Date().getFullYear().toString(),
      title: '새로운 마일스톤',
      description: '설명을 추가해 주세요.'
    };
    handleFieldChange('timeline', [newItem, ...editedData.timeline]);
  };

  const handleEditTimeline = (id: string, field: keyof TimelineItem, val: string) => {
    const updated = editedData.timeline.map(t => t.id === id ? { ...t, [field]: val } : t);
    handleFieldChange('timeline', updated);
  };

  const handleDeleteTimeline = (id: string) => {
    const updated = editedData.timeline.filter(t => t.id !== id);
    handleFieldChange('timeline', updated);
  };

  // Skill handlers
  const handleAddSkill = () => {
    const newItem: SkillItem = {
      id: 'skill_' + Date.now(),
      name: '새로운 기술',
      level: 80,
      category: 'Frontend'
    };
    handleFieldChange('skills', [...editedData.skills, newItem]);
  };

  const handleEditSkill = (id: string, field: keyof SkillItem, val: any) => {
    const updated = editedData.skills.map(s => s.id === id ? { ...s, [field]: val } : s);
    handleFieldChange('skills', updated);
  };

  const handleDeleteSkill = (id: string) => {
    const updated = editedData.skills.filter(s => s.id !== id);
    handleFieldChange('skills', updated);
  };

  // Project handlers
  const handleAddProject = () => {
    const newItem: ProjectItem = {
      id: 'proj_' + Date.now(),
      title: '새 프로젝트',
      description: '여기에 프로젝트 상세 설명을 자세히 입력하세요.',
      tech: ['React', 'TypeScript'],
      year: new Date().getFullYear().toString(),
      link: ''
    };
    handleFieldChange('projects', [...editedData.projects, newItem]);
  };

  const handleEditProject = (id: string, field: keyof ProjectItem, val: any) => {
    const updated = editedData.projects.map(p => {
      if (p.id === id) {
        if (field === 'tech') {
          return { ...p, tech: val.split(',').map((s: string) => s.trim()).filter(Boolean) };
        }
        return { ...p, [field]: val };
      }
      return p;
    });
    handleFieldChange('projects', updated);
  };

  const handleDeleteProject = (id: string) => {
    const updated = editedData.projects.filter(p => p.id !== id);
    handleFieldChange('projects', updated);
  };

  // Backup Import handler
  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(backupJsonText);
      const requiredFields: (keyof ProfileData)[] = ['name', 'role', 'bio', 'longBio', 'avatarUrl', 'skills', 'projects', 'timeline'];
      
      const missing = requiredFields.filter(f => !(f in parsed));
      if (missing.length > 0) {
        throw new Error(`필수 필드(${missing.join(', ')})가 누락되었습니다.`);
      }

      setEditedData(parsed);
      setJsonMessage({ text: '설정에 오류가 없습니다! 위의 저장을 클릭하여 최종 반영해 주세요.', isError: false });
    } catch (err: any) {
      setJsonMessage({ text: `오류: ${err?.message || '올바르지 않은 JSON 데이터입니다.'}`, isError: true });
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(backupJsonText);
    setJsonMessage({ text: '클립보드에 설정이 성공적으로 복사되었습니다.', isError: false });
  };

  const subTabs = [
    { value: 'profile', label: '인적 사항/소개', icon: <User2 className="w-4 h-4" /> },
    { value: 'skills', label: '기술 스택', icon: <Sliders className="w-4 h-4" /> },
    { value: 'projects', label: '프로젝트 모음', icon: <Layers className="w-4 h-4" /> },
    { value: 'timeline', label: '연혁/마일스톤', icon: <History className="w-4 h-4" /> },
    { value: 'backup', label: '데이터 백업/복원', icon: <Download className="w-4 h-4" /> }
  ];

  return (
    <div className="fixed inset-0 bg-[#000000aa] backdrop-blur-md z-[200] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 10 }}
        className="bg-[#0a0a0a] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden text-[#E5E5E5]"
        id="edit-dialog"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between" id="dialog-header">
          <div>
            <h2 className="text-lg font-light font-serif italic text-white tracking-wide" id="dialog-title">커스텀 편집 모드 Settings Workspace</h2>
            <p className="text-[#888888] text-[11px] font-sans mt-0.5" id="dialog-desc">자신만의 실제 이력과 스킬로 포트폴리오를 구성하고 백업할 수 있습니다.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-white/10 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            id="close-dialog-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Nested Workspace */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden" id="dialog-workspace">
          {/* Sub Navigation Sidebar */}
          <div className="md:w-56 p-4 bg-transparent border-b md:border-b-0 md:border-r border-white/10 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible shrink-0" id="dialog-sidebar">
            {subTabs.map(st => (
              <button
                key={st.value}
                onClick={() => setActiveSubTab(st.value as EditSubTab)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-left text-xs font-mono uppercase tracking-wider font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeSubTab === st.value
                    ? 'bg-white/10 border border-white/10 text-white shadow-sm'
                    : 'text-[#888888] hover:text-[#eeeeee] hover:bg-white/5'
                }`}
                id={`sub-tab-btn-${st.value}`}
              >
                {st.icon}
                {st.label}
              </button>
            ))}
          </div>

          {/* Sub Content Workspace (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6" id="dialog-workspace-content">
            
            {/* SUB-TAB: Profile / General Bio info */}
            {activeSubTab === 'profile' && (
              <div className="space-y-4" id="sub-profile-editor">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="profile-general-grid">
                  <div id="edit-field-name">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">성명 및 영어 표기</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                    />
                  </div>
                  <div id="edit-field-role">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">현재 역할 / 타이틀</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.role}
                      onChange={(e) => handleFieldChange('role', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="profile-coordinates-grid">
                  <div id="edit-field-location">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">거주 지역/소속</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.location}
                      onChange={(e) => handleFieldChange('location', e.target.value)}
                    />
                  </div>
                  <div id="edit-field-email">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">이메일 주소</label>
                    <input
                      type="email"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                    />
                  </div>
                  <div id="edit-field-avatar">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">프로필 이미지 URL (공백 가능)</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.avatarUrl}
                      onChange={(e) => handleFieldChange('avatarUrl', e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="profile-socials-grid">
                  <div id="edit-field-github">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">GitHub 링크</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.github}
                      onChange={(e) => handleFieldChange('github', e.target.value)}
                      placeholder="github.com/..."
                    />
                  </div>
                  <div id="edit-field-linkedin">
                    <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">LinkedIn 링크</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                      value={editedData.linkedin}
                      onChange={(e) => handleFieldChange('linkedin', e.target.value)}
                      placeholder="linkedin.com/..."
                    />
                  </div>
                </div>

                <div id="edit-field-bio">
                  <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">대표 한줄 코멘트 / 메인 헤드라인</label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                    value={editedData.bio}
                    onChange={(e) => handleFieldChange('bio', e.target.value)}
                  />
                </div>

                <div id="edit-field-longbio">
                  <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">상세 스토리 비전 (상세 정보 탭 노출)</label>
                  <textarea
                    rows={4}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 resize-none font-sans"
                    value={editedData.longBio}
                    onChange={(e) => handleFieldChange('longBio', e.target.value)}
                  ></textarea>
                </div>

                <div id="edit-field-strengths">
                  <label className="block text-[9px] font-mono font-bold text-[#888888] uppercase tracking-widest mb-1">핵심 특장점 (쉼표(,)로 구분하여 입력)</label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-white/30 font-sans"
                    value={editedData.strengths.join(', ')}
                    onChange={(e) => handleStrengthsChange(e.target.value)}
                    placeholder="세심한 마감, 원활한 소통, 빠른 습득력"
                  />
                </div>
              </div>
            )}

            {/* SUB-TAB: Technical Skills */}
            {activeSubTab === 'skills' && (
              <div className="space-y-4" id="sub-skills-editor">
                <div className="flex items-center justify-between pb-2 border-b border-white/5" id="skills-editor-header">
                  <h4 className="text-[11px] font-mono font-bold text-[#888888] uppercase tracking-wider">보유 기술 목록 관리 ({editedData.skills.length})</h4>
                  <button
                    onClick={handleAddSkill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-white/95 text-black text-xs font-mono uppercase tracking-wider font-bold cursor-pointer"
                    id="add-skill-btn"
                  >
                    <Plus className="w-3.5 h-3.5 text-black" />
                    추가 Add
                  </button>
                </div>

                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1" id="skills-editor-pool">
                  {editedData.skills.map((skill, index) => (
                    <div key={skill.id} className="p-3.5 bg-white/[0.01] border border-white/10 rounded-xl flex flex-wrap sm:flex-nowrap items-center gap-3" id={`editor-skill-item-${skill.id}`}>
                      {/* Name input */}
                      <input
                        type="text"
                        className="px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs w-full sm:w-1/3 text-white focus:outline-none"
                        value={skill.name}
                        onChange={(e) => handleEditSkill(skill.id, 'name', e.target.value)}
                        placeholder="스킬명"
                      />

                      {/* Category select */}
                      <select
                        className="px-2.5 py-1.5 bg-black border border-white/10 rounded-md text-xs text-slate-300 focus:outline-none"
                        value={skill.category}
                        onChange={(e) => handleEditSkill(skill.id, 'category', e.target.value)}
                      >
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="Design">Design</option>
                        <option value="Others">Others</option>
                      </select>

                      {/* Proficiency slider */}
                      <div className="flex-1 flex items-center gap-3" id={`skill-proficiency-slider-${skill.id}`}>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          step="5"
                          className="flex-1 h-1 bg-white/10 rounded appearance-none cursor-pointer accent-white"
                          value={skill.level}
                          onChange={(e) => handleEditSkill(skill.id, 'level', parseInt(e.target.value))}
                        />
                        <span className="font-mono text-xs font-medium w-8 text-[#888888]">{skill.level}%</span>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteSkill(skill.id)}
                        className="p-1.5 text-[#888888] hover:text-white rounded hover:bg-white/5 transition-colors cursor-pointer"
                        id={`delete-skill-btn-${skill.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {editedData.skills.length === 0 && (
                    <p className="text-center text-zinc-500 text-xs py-10 border border-dashed border-white/10 rounded-xl">기술 스택이 모두 해제되어 비어 있습니다.</p>
                  )}
                </div>
              </div>
            )}

            {/* SUB-TAB: Projects grids */}
            {activeSubTab === 'projects' && (
              <div className="space-y-4" id="sub-projects-editor">
                <div className="flex items-center justify-between pb-2 border-b border-white/5" id="projects-editor-header">
                  <h4 className="text-[11px] font-mono font-bold text-[#888888] uppercase tracking-wider">대표 프로젝트 목록 관리 ({editedData.projects.length})</h4>
                  <button
                    onClick={handleAddProject}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-white/95 text-black text-xs font-mono uppercase tracking-wider font-bold cursor-pointer"
                    id="add-project-btn"
                  >
                    <Plus className="w-3.5 h-3.5 text-black" />
                    추가 Add
                  </button>
                </div>

                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1" id="projects-editor-pool">
                  {editedData.projects.map((proj, idx) => (
                    <div key={proj.id} className="p-4 bg-white/[0.01] border border-white/10 rounded-xl relative space-y-3 animate-fade-in" id={`editor-project-item-${proj.id}`}>
                      
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="absolute top-4 right-4 p-1.5 text-[#888888] hover:text-white rounded hover:bg-white/5 transition-colors cursor-pointer"
                        id={`delete-project-btn-${proj.id}`}
                        title="프로젝트 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id={`project-grid-row-1-${proj.id}`}>
                        <div className="sm:col-span-2">
                          <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">프로젝트 타이틀</label>
                          <input
                            type="text"
                            className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none"
                            value={proj.title}
                            onChange={(e) => handleEditProject(proj.id, 'title', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">배포 연도</label>
                          <input
                            type="text"
                            className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none"
                            value={proj.year}
                            onChange={(e) => handleEditProject(proj.id, 'year', e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id={`project-grid-row-2-${proj.id}`}>
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">메인 기술 스택 (쉼표 구분)</label>
                          <input
                            type="text"
                            className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none"
                            value={proj.tech.join(', ')}
                            onChange={(e) => handleEditProject(proj.id, 'tech', e.target.value)}
                            placeholder="React, TypeScript, Tailwind"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">참고 링크 (GitHub/URL)</label>
                          <input
                            type="text"
                            className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none"
                            value={proj.link || ''}
                            onChange={(e) => handleEditProject(proj.id, 'link', e.target.value)}
                            placeholder="github.com/..."
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">프로젝트 핵심 소개 구문</label>
                        <textarea
                          rows={2}
                          className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none resize-none font-sans"
                          value={proj.description}
                          onChange={(e) => handleEditProject(proj.id, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}

                  {editedData.projects.length === 0 && (
                    <p className="text-center text-zinc-500 text-xs py-10 border border-dashed border-white/10 rounded-xl">등록된 프로젝트가 없습니다.</p>
                  )}
                </div>
              </div>
            )}

            {/* SUB-TAB: Experience Timeline */}
            {activeSubTab === 'timeline' && (
              <div className="space-y-4" id="sub-timeline-editor">
                <div className="flex items-center justify-between pb-2 border-b border-white/5" id="timeline-editor-header">
                  <h4 className="text-[11px] font-mono font-bold text-[#888888] uppercase tracking-wider">연혁/마일스톤 목록 관리 ({editedData.timeline.length})</h4>
                  <button
                    onClick={handleAddTimeline}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-white/95 text-black text-xs font-mono uppercase tracking-wider font-bold cursor-pointer"
                    id="add-timeline-btn"
                  >
                    <Plus className="w-3.5 h-3.5 text-black" />
                    추가 Add
                  </button>
                </div>

                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1" id="timeline-editor-pool">
                  {editedData.timeline.map((item, index) => (
                    <div key={item.id} className="p-4 bg-white/[0.01] border border-white/10 rounded-xl space-y-2.5 relative" id={`editor-timeline-item-${item.id}`}>
                      
                      <button
                        onClick={() => handleDeleteTimeline(item.id)}
                        className="absolute top-4 right-4 p-1.5 text-[#888888] hover:text-white rounded hover:bg-white/5 transition-colors cursor-pointer"
                        id={`delete-timeline-btn-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id={`timeline-edit-row-${item.id}`}>
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">활동 연도</label>
                          <input
                            type="text"
                            className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none font-sans font-medium"
                            value={item.year}
                            onChange={(e) => handleEditTimeline(item.id, 'year', e.target.value)}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">경력명 / 프로젝트 과제명</label>
                          <input
                            type="text"
                            className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none"
                            value={item.title}
                            onChange={(e) => handleEditTimeline(item.id, 'title', e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-0.5">상세 업무 및 내용 요약</label>
                        <input
                          type="text"
                          className="w-full px-2.5 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-white focus:outline-none"
                          value={item.description}
                          onChange={(e) => handleEditTimeline(item.id, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}

                  {editedData.timeline.length === 0 && (
                    <p className="text-center text-zinc-500 text-xs py-10 border border-dashed border-white/10 rounded-xl">등록된 연력 활동 마일스톤이 없습니다.</p>
                  )}
                </div>
              </div>
            )}

            {/* SUB-TAB: Data Config Backup JSON */}
            {activeSubTab === 'backup' && (
              <div className="space-y-4" id="sub-backup-editor">
                <div className="space-y-2 animate-fade-in" id="backup-instructions">
                  <h4 className="text-[11px] font-mono font-bold text-[#888888] uppercase tracking-wider">이력 정보 JSON 백업 및 불러오기</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    현재 설정하신 이름, 경력, 프로젝트, 기술 요소를 전부 아래 텍스트박스의 JSON 데이터 형태로 축적해 두었습니다. 다른 웹브라우저에서 똑같이 노출시키고 싶거나 설정 데이터를 백업해 두려면 이 코드를 복사해서 간직해 두세요! 반대로 가지고 계신 설정을 여기에 덮어쓸 수도 있습니다.
                  </p>
                </div>

                <div className="relative" id="backup-textarea-wrapper">
                  <textarea
                    rows={10}
                    id="backup-json-textarea"
                    className="w-full p-4 bg-black/60 text-emerald-400 rounded-xl text-xs font-mono border border-white/10 focus:outline-none"
                    value={backupJsonText}
                    onChange={(e) => setBackupJsonText(e.target.value)}
                  ></textarea>

                  <div className="absolute right-3.5 bottom-3.5 flex items-center gap-2" id="backup-quick-actions">
                    <button
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold text-[10px] transition-colors cursor-pointer"
                      id="copy-json-btn"
                    >
                      <Copy className="w-3 h-3" />
                      JSON 복사
                    </button>
                    <button
                      onClick={handleImportJson}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white text-black font-semibold text-[10px] transition-colors shadow hover:bg-white/90 cursor-pointer"
                      id="import-json-btn"
                    >
                      <Upload className="w-3 h-3 text-black" />
                      구문 분석 & 불러오기
                    </button>
                  </div>
                </div>

                {jsonMessage.text && (
                  <p className={`text-xs p-3 rounded-lg border font-mono ${jsonMessage.isError ? 'bg-rose-955/20 border-rose-900/30 text-rose-400' : 'bg-[#52ff46]/10 border-[#52ff46]/20 text-[#52ff46]'}`} id="json-analysis-message">
                    {jsonMessage.text}
                  </p>
                )}
              </div>
            )}

          </div>
        </div>

        {/* Modal Controls Footer */}
        <div className="p-5 border-t border-white/10 bg-[#070707] flex flex-wrap items-center justify-between gap-3" id="dialog-footer">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/10 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
            id="reset-initial-btn"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            기본값으로 초기화 Reset
          </button>

          <div className="flex gap-2.5" id="footer-actions">
            <button
              onClick={onClose}
              className="px-4.5 py-2 border border-white/10 rounded-lg text-zinc-400 hover:bg-white/5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
              id="cancel-dialog-btn"
            >
              취소 Cancel
            </button>
            <button
              onClick={handleSaveAll}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-white text-black hover:bg-white/90 text-xs font-mono uppercase tracking-wider font-bold transition-colors cursor-pointer"
              id="save-all-btn"
            >
              <Save className="w-3.5 h-3.5 text-black" />
              저장 Save Changes
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

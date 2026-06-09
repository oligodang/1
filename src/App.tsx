/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProfileData, GuestbookMessage } from './types';
import { INITIAL_PROFILE_DATA } from './initialData';
import AboutTab from './components/AboutTab';
import SkillsTab from './components/SkillsTab';
import ProjectsTab from './components/ProjectsTab';
import ContactTab from './components/ContactTab';
import EditDialog from './components/EditDialog';

// Icon imports
import {
  MapPin,
  Mail,
  Github,
  Linkedin,
  Edit3,
  Check,
  User,
  Sliders,
  Layers,
  MessageSquare,
  Sparkles,
  ExternalLink
} from 'lucide-react';

type TabType = 'about' | 'skills' | 'projects' | 'contact';

export default function App() {
  // Main Portfolio Data state
  const [profile, setProfile] = useState<ProfileData>(() => {
    const saved = localStorage.getItem('intro_portfolio_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return INITIAL_PROFILE_DATA;
  });

  // Guestbook comments state
  const [guestbook, setGuestbook] = useState<GuestbookMessage[]>(() => {
    const saved = localStorage.getItem('intro_portfolio_guestbook');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    // Default lovely friendly messages initially
    return [
      {
        id: 'g-default-1',
        name: '개발자 권하늘',
        content: '와! 웹페이지 디자인이 너무 매끄럽고 부드러워요. 탭 동작할 때 흐르는 애니메이션이 인상적입니다! 잘 구경하고 갑니다 🎈',
        createdAt: '2026. 06. 08. 14:32'
      },
      {
        id: 'g-default-2',
        name: '정수아 디자이너',
        content: '김지민 디벨로퍼님, 프로필 카드 핵심 강점에 쓰신 디자인 협업 능력이 진짜 빛나는 레이아웃이네요! 같이 협업하고 싶습니다.',
        createdAt: '2026. 06. 09. 11:10'
      }
    ];
  });

  // Navigation track State
  const [activeTab, setActiveTab] = useState<TabType>('about');
  
  // Custom Edit dialog status
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Status Notification Toast
  const [toastMsg, setToastMsg] = useState('');

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('intro_portfolio_data', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('intro_portfolio_guestbook', JSON.stringify(guestbook));
  }, [guestbook]);

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg('');
    }, 3000);
  };

  // Guestbook handlers
  const handleAddGuestbookMessage = (name: string, content: string) => {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formattedDate = `${now.getFullYear()}. ${pad(now.getMonth() + 1)}. ${pad(now.getDate())}. ${pad(now.getHours())}:${pad(now.getMinutes())}`;

    const newMsg: GuestbookMessage = {
      id: 'g-' + Date.now(),
      name,
      content,
      createdAt: formattedDate
    };

    setGuestbook(prev => [newMsg, ...prev]);
    triggerToast('방명록에 응원의 한 알을 기록했습니다!');
  };

  const handleDeleteGuestbookMessage = (id: string) => {
    setGuestbook(prev => prev.filter(m => m.id !== id));
    triggerToast('방명록 글이 삭제되었습니다.');
  };

  // Save changes from Edit modal
  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    triggerToast('설정이 안전하게 디렉토리에 저장되어 새로고침 후에도 유지됩니다!');
  };

  // Reset to original mock portfolio data
  const handleResetToDefault = () => {
    if (window.confirm('모든 입력 수정 사항을 폐기하고 최초 기본 예제 이력으로 초기화하시겠습니까?')) {
      setProfile(INITIAL_PROFILE_DATA);
      triggerToast('최초 기본 예제로 데이터가 원상복구되었습니다.');
    }
  };

  // Profile icon fallback initials
  const getInitials = (name: string) => {
    if (!name) return 'ME';
    // Match Korean characters or fallback to english letters
    const clean = name.replace(/\([^)]*\)/g, '').trim();
    return clean ? clean.charAt(0) : '민';
  };

  const tabs: { value: TabType; label: string; icon: React.ReactNode }[] = [
    { value: 'about', label: '소개', icon: <User className="w-4 h-4" /> },
    { value: 'skills', label: '기술 스택', icon: <Sliders className="w-4 h-4" /> },
    { value: 'projects', label: '프로젝트', icon: <Layers className="w-4 h-4" /> },
    { value: 'contact', label: '방명록 & 연락처', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] antialiased selection:bg-white/20 selection:text-white flex flex-col justify-between py-6 sm:py-12 relative overflow-hidden" id="about-me-portfolio-root">
      
      {/* Dynamic gradient glowing overlay representing Sophisticated Dark motif */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_10%,rgba(255,255,255,0.03)_0%,transparent_40%)] pointer-events-none" id="radial-overlay"></div>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 relative z-10 flex-1 flex flex-col gap-8 md:gap-10" id="main-portfolio-layout">
        
        {/* Dynamic Navigation Top-Bar */}
        <header className="flex items-center justify-between border-b border-[#ffffff1a] pb-5" id="app-header">
          <div className="flex items-center gap-2" id="header-brand">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
            <h1 className="text-xs font-medium font-mono tracking-[0.25em] text-[#888888] uppercase">
              Portfolio / 2026
            </h1>
          </div>

          <div className="flex items-center gap-2" id="header-buttons">
            <button
              onClick={() => setIsEditDialogOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
              id="top-edit-trigger"
            >
              <Edit3 className="w-3 h-3 text-white" />
              편집 모드 Edit Mode
            </button>
          </div>
        </header>

        {/* Bento Grid Splitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="bento-container">
          
          {/* Column A: Sticky Left-Profile side-card */}
          <section className="lg:col-span-4 lg:sticky lg:top-10 space-y-6" id="sticky-profile-section">
            <div className="bg-[#0a0a0a] border border-[#ffffff1a] rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center space-y-6 relative overflow-hidden" id="profile-main-deck">
              
              {/* Profile Ring & Avatar */}
              <div className="relative group" id="profile-avatar-container">
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/5 rounded-full blur opacity-40 group-hover:opacity-75 transition-opacity" id="avatar-blur-ring"></div>
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="w-28 h-28 rounded-full object-cover border-2 border-white/20 shadow-md relative z-10"
                    id="avatar-image"
                  />
                ) : (
                  <div 
                    className="w-28 h-28 rounded-full border-2 border-white/20 shadow-md relative z-10 bg-gradient-to-tr from-[#151515] to-[#252525] text-[#E5E5E5] text-3xl font-light flex items-center justify-center uppercase font-serif italic tracking-wide"
                    id="avatar-fallback"
                  >
                    {getInitials(profile.name)}
                  </div>
                )}
                
                {/* Micro operational light: Online Indicator */}
                <div className="absolute bottom-1 right-1 w-4.5 h-4.5 rounded-full bg-[#52ff46] border-2 border-[#050505] z-20 flex items-center justify-center" id="avatar-status-badge" title="Available for project commissions">
                  <span className="w-1.5 h-1.5 bg-[#050505] rounded-full"></span>
                </div>
              </div>

              {/* Identity Headers */}
              <div className="space-y-2.5 text-center" id="profile-identity-block">
                <h2 className="text-2xl sm:text-3xl font-light font-serif italic text-white tracking-tight" id="profile-fullname">
                  {profile.name}
                </h2>
                <div className="inline-block" id="profile-role-wrapper">
                  <span className="text-[10px] uppercase tracking-[0.2em] px-3.5 py-1 rounded-full border border-white/10 bg-white/5 text-[#888888] font-mono" id="profile-role">
                    {profile.role}
                  </span>
                </div>
              </div>

              <div className="w-full h-px bg-[#ffffff1a]" id="divider-under-title"></div>

              {/* Dynamic Headline Description */}
              <p className="text-[#999999] text-xs leading-relaxed whitespace-pre-wrap font-sans max-w-[280px]" id="profile-headline-bio">
                {profile.bio}
              </p>

              {/* Social Coordinates Contact lists */}
              <div className="w-full space-y-3.5 pt-2 text-left" id="profile-coordinates-block">
                {profile.location && (
                  <div className="flex items-center gap-3 text-[#999999] text-xs font-sans" id="profile-coord-loc">
                    <MapPin className="w-3.5 h-3.5 text-white/30 shrink-0" />
                    <span className="truncate" id="profile-coord-loc-val">{profile.location}</span>
                  </div>
                )}
                {profile.email && (
                  <div className="flex items-center gap-3 text-[#999999] text-xs font-sans" id="profile-coord-email">
                    <Mail className="w-3.5 h-3.5 text-white/30 shrink-0" />
                    <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors truncate" id="profile-coord-email-val">{profile.email}</a>
                  </div>
                )}
                {profile.github && (
                  <div className="flex items-center gap-3 text-[#999999] text-xs font-sans" id="profile-coord-git">
                    <Github className="w-3.5 h-3.5 text-white/30 shrink-0" />
                    <a 
                      href={profile.github.startsWith('http') ? profile.github : `https://${profile.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors truncate flex items-center gap-1"
                      id="profile-coord-git-val"
                    >
                      GitHub <ExternalLink className="w-3 h-3 text-white/20" />
                    </a>
                  </div>
                )}
                {profile.linkedin && (
                  <div className="flex items-center gap-3 text-[#999999] text-xs font-sans" id="profile-coord-linked">
                    <Linkedin className="w-3.5 h-3.5 text-white/30 shrink-0" />
                    <a 
                      href={profile.linkedin.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors truncate flex items-center gap-1"
                      id="profile-coord-linked-val"
                    >
                      LinkedIn <ExternalLink className="w-3 h-3 text-white/20" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Hint tip for visitors */}
            <div className="bg-[#0a0a0a]/50 border border-white/5 text-[#888888] p-5 rounded-xl text-xs space-y-2 font-sans" id="visitor-hint-box">
              <span className="font-medium inline-flex items-center gap-1 text-[#eee] uppercase tracking-[0.2em] text-[9px]" id="hint-tag">
                Interactive Badge
              </span>
              <p className="leading-relaxed text-[#777777]" id="hint-text">
                이 페이지는 로컬 스토리지를 활용하므로 상단의 <b>‘편집 모드’</b>를 클릭해 텍스트, 경력, 기술 숙련도, 신규 프로젝트를 기입하여 자신만의 시그니처 자소서 페이지로 자유롭게 리브랜딩할 수 있습니다.
              </p>
            </div>
          </section>

          {/* Column B: Interactive Panel Content deck */}
          <section className="lg:col-span-8 space-y-6" id="bento-content-deck">
            
            {/* Sliding Tab Navigation bar */}
            <nav className="p-1 bg-[#0a0a0a] border border-[#ffffff1a] rounded-xl flex flex-wrap gap-1 relative z-10" id="main-navigation-bar">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    onClick={() => setActiveTab(tab.value)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold transition-all relative ${
                      isActive ? 'text-white' : 'text-[#888888] hover:text-[#eeeeee]'
                    }`}
                    id={`nav-tab-${tab.value}`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-tab-underlay"
                        className="absolute inset-0 bg-white/10 border border-white/10 rounded-lg"
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        id="tab-bubble-underlay"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5" id={`nav-tab-label-${tab.value}`}>
                      {tab.icon}
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Active Content viewbox viewport */}
            <div className="bg-[#0a0a0a] border border-[#ffffff1a] rounded-2xl p-6 sm:p-8 minimum-viewport" id="tab-viewport">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  id="tab-content-animator"
                >
                  {activeTab === 'about' && (
                    <AboutTab
                      longBio={profile.longBio}
                      strengths={profile.strengths}
                      timeline={profile.timeline}
                    />
                  )}

                  {activeTab === 'skills' && (
                    <SkillsTab skills={profile.skills} />
                  )}

                  {activeTab === 'projects' && (
                    <ProjectsTab projects={profile.projects} />
                  )}

                  {activeTab === 'contact' && (
                    <ContactTab
                      email={profile.email}
                      github={profile.github}
                      linkedin={profile.linkedin}
                      guestbook={guestbook}
                      onAddGuestbookMessage={handleAddGuestbookMessage}
                      onDeleteGuestbookMessage={handleDeleteGuestbookMessage}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

          </section>

        </div>

      </main>

      {/* Floating interactive operational dialog popup */}
      <AnimatePresence>
        {isEditDialogOpen && (
          <EditDialog
            isOpen={isEditDialogOpen}
            onClose={() => setIsEditDialogOpen(false)}
            data={profile}
            onSave={handleSaveProfile}
            onReset={handleResetToDefault}
          />
        )}
      </AnimatePresence>

      {/* Toast alert popup */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 bg-[#0a0a0a] border border-white/10 text-white rounded-xl shadow-xl flex items-center gap-2.5 z-[300] max-w-sm text-center"
            id="applet-toast-notification"
          >
            <div className="p-1 rounded-full bg-white text-black font-bold shrink-0" id="toast-check-badge">
              <Check className="w-3 h-3" />
            </div>
            <p className="text-xs font-mono font-semibold leading-snug" id="toast-message-text">{toastMsg}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Humble Footer info */}
      <footer className="mt-12 text-center text-[10px] font-mono text-[#888888] space-y-1 relative z-10 border-t border-[#ffffff1a] pt-6" id="applet-footer">
        <p id="footer-cr">© 2026 Interactive Portfolio Applet. Developed with React & Tailwind CSS.</p>
        <p id="footer-note" className="opacity-50">All edits are stored locally in safety.</p>
      </footer>
    </div>
  );
}

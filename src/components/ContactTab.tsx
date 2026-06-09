import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GuestbookMessage } from '../types';
import { Mail, Github, Linkedin, Send, MessageSquare, Trash2, Heart, CheckCircle } from 'lucide-react';

interface ContactTabProps {
  email: string;
  github: string;
  linkedin: string;
  guestbook: GuestbookMessage[];
  onAddGuestbookMessage: (name: string, content: string) => void;
  onDeleteGuestbookMessage: (id: string) => void;
}

export default function ContactTab({
  email,
  github,
  linkedin,
  guestbook,
  onAddGuestbookMessage,
  onDeleteGuestbookMessage
}: ContactTabProps) {
  // Inbox form states
  const [inboxName, setInboxName] = useState('');
  const [inboxEmail, setInboxEmail] = useState('');
  const [inboxMsg, setInboxMsg] = useState('');
  const [inboxSuccess, setInboxSuccess] = useState(false);

  // Guestbook states
  const [guestName, setGuestName] = useState('');
  const [guestContent, setGuestContent] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inboxName || !inboxEmail || !inboxMsg) return;
    
    // Simulate API submission
    setInboxSuccess(true);
    setTimeout(() => {
      setInboxSuccess(false);
      setInboxName('');
      setInboxEmail('');
      setInboxMsg('');
    }, 4000);
  };

  const handleGuestbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestContent.trim()) return;
    onAddGuestbookMessage(guestName.trim(), guestContent.trim());
    setGuestName('');
    setGuestContent('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  // Convert github/linkedin URLs nicely
  const getCleanLabel = (url: string, fallback: string) => {
    if (!url) return fallback;
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      id="contact-tab-grid"
    >
      {/* Inquiry Form Column */}
      <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6" id="inquiry-form-section">
        <div className="space-y-4" id="inquiry-intro">
          <h3 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888] font-bold" id="inquiry-heading">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Send an Inquiry
          </h3>
          <p className="text-[#888888] text-xs font-sans leading-relaxed" id="inquiry-description">
            궁금한 점이 있거나 비즈니스 제안이 있다면 편히 연락주세요. 작성하신 메시지는 가상 전송을 위해 검증됩니다.
          </p>
        </div>

        {/* Action Form */}
        <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5" id="inquiry-form-card">
          <AnimatePresence mode="wait">
            {!inboxSuccess ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleInquirySubmit}
                className="space-y-4"
                id="contact-direct-form"
              >
                <div id="form-group-name">
                  <label className="block text-[9px] font-mono font-medium text-[#888888] uppercase tracking-widest mb-1.5" htmlFor="inbox-name">
                    Name
                  </label>
                  <input
                    type="text"
                    id="inbox-name"
                    required
                    value={inboxName}
                    onChange={(e) => setInboxName(e.target.value)}
                    placeholder="지민 김"
                    className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-lg text-white text-xs placeholder-[#555555] focus:outline-none focus:border-white/30 tracking-wide font-sans transition-colors"
                  />
                </div>

                <div id="form-group-email">
                  <label className="block text-[9px] font-mono font-medium text-[#888888] uppercase tracking-widest mb-1.5" htmlFor="inbox-email">
                    Email
                  </label>
                  <input
                    type="email"
                    id="inbox-email"
                    required
                    value={inboxEmail}
                    onChange={(e) => setInboxEmail(e.target.value)}
                    placeholder="your-name@example.com"
                    className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-lg text-white text-xs placeholder-[#555555] focus:outline-none focus:border-white/30 tracking-wide font-sans transition-colors"
                  />
                </div>

                <div id="form-group-message">
                  <label className="block text-[9px] font-mono font-medium text-[#888888] uppercase tracking-widest mb-1.5" htmlFor="inbox-msg">
                    Message
                  </label>
                  <textarea
                    id="inbox-msg"
                    rows={4}
                    required
                    value={inboxMsg}
                    onChange={(e) => setInboxMsg(e.target.value)}
                    placeholder="전하고 싶은 메시지를 입력해 주세요."
                    className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-lg text-white text-xs placeholder-[#555555] focus:outline-none focus:border-white/30 tracking-wide font-sans transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#111111] hover:bg-[#1f1f1f] border border-white/10 text-white text-xs font-mono uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
                  id="inbox-submit-btn"
                >
                  <Send className="w-3.5 h-3.5 text-white/60" />
                  메시지 보내기 Send
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center text-center py-10"
                id="message-success-card"
              >
                <div className="w-12 h-12 bg-[#52ff46]/10 border border-[#52ff46]/20 rounded-full flex items-center justify-center text-[#52ff46] mb-4" id="success-icon-badge">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1" id="success-title">메시지 전송 완료!</h4>
                <p className="text-[#888888] text-[11px] font-sans max-w-[240px] leading-relaxed" id="success-desc">
                  메시지가 시뮬레이션 환경에 성공적으로 전달되었습니다. 작성해 주셔서 감사합니다!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Guestbook Section Column */}
      <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6" id="guestbook-section">
        <div className="flex items-center justify-between" id="guestbook-header-row">
          <h3 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888] font-bold" id="guestbook-title">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Visitor Guestbook
          </h3>
          <span className="text-[10px] font-mono font-medium bg-white/5 border border-white/10 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider" id="guestbook-count-badge">
            총 {guestbook.length}개
          </span>
        </div>

        {/* Write Guestbook Post */}
        <form onSubmit={handleGuestbookSubmit} className="flex flex-col sm:flex-row gap-2.5 p-4 bg-white/[0.02] border border-white/10 rounded-xl" id="guestbook-post-form">
          <input
            type="text"
            required
            maxLength={15}
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="이름"
            className="px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white text-xs placeholder-[#555555] w-full sm:w-1/4 focus:outline-none focus:border-white/30"
            id="guest-name-input"
          />
          <input
            type="text"
            required
            maxLength={100}
            value={guestContent}
            onChange={(e) => setGuestContent(e.target.value)}
            placeholder="인사말이나 격려를 남겨주세요."
            className="px-3.5 py-2 bg-black/40 border border-white/10 rounded-lg text-white text-xs placeholder-[#555555] flex-1 focus:outline-none focus:border-white/30"
            id="guest-content-input"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-white text-black hover:bg-white/90 transition-colors text-xs font-mono font-semibold uppercase tracking-wider whitespace-nowrap active:scale-95 cursor-pointer"
            id="guest-submit-btn"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            등록
          </button>
        </form>

        {/* Message Feeds */}
        <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1" id="guestbook-feeds">
          <AnimatePresence initial={false}>
            {guestbook.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group p-4 bg-white/[0.01] border border-white/5 rounded-lg hover:bg-white/[0.03] hover:border-white/10 transition-all flex items-start justify-between"
                id={`guestbook-item-${msg.id}`}
              >
                <div className="space-y-1.5 flex-1 pr-4" id={`guestbook-body-${msg.id}`}>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5" id={`guestbook-meta-${msg.id}`}>
                    <span className="font-semibold text-white text-xs flex items-center gap-1 font-sans" id={`guestbook-author-${msg.id}`}>
                      {msg.name}
                      <Heart className="w-2.5 h-2.5 text-white/40 fill-white/20" />
                    </span>
                    <span className="text-[9px] font-mono text-[#666666]" id={`guestbook-time-${msg.id}`}>
                      {msg.createdAt}
                    </span>
                  </div>
                  <p className="text-[#bbbbbb] text-xs whitespace-pre-wrap font-sans break-all leading-relaxed" id={`guestbook-content-${msg.id}`}>
                    {msg.content}
                  </p>
                </div>

                <button
                  onClick={() => onDeleteGuestbookMessage(msg.id)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 text-white/30 hover:text-white rounded-md hover:bg-white/10 transition-all flex items-center justify-center cursor-pointer"
                  id={`guestbook-delete-${msg.id}`}
                  title="삭제"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {guestbook.length === 0 && (
            <div className="text-center py-12 border border-dashed border-white/10 rounded-xl bg-transparent" id="guestbook-empty-state">
              <MessageSquare className="w-5 h-5 mx-auto text-zinc-600 mb-2" />
              <p className="text-zinc-500 text-xs font-sans" id="guestbook-empty-message">
                아직 방명록 글이 없습니다. 응원의 메시지를 가장 먼저 남겨보세요!
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

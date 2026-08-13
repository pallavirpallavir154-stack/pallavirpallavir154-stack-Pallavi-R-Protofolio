import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Instagram, Send, CheckCircle2, MessageSquare, ShieldAlert } from 'lucide-react';
import { SocialLinks } from '../../types';
import { sendMessage } from '../../services/dataService';

interface ContactSectionProps {
  socials: SocialLinks;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ socials }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', honeypot: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [cooldownTime, setCooldownTime] = useState<number | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Helper for basic string sanitization
  const sanitizeStr = (str: string) => str.replace(/<[^>]*>?/gm, '').trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Bot check: Honeypot field must be empty
    if (formData.honeypot) {
      console.warn('Bot detected via honeypot field');
      setSubmitted(true);
      return;
    }

    // Rate limiting check
    const lastSent = localStorage.getItem('pr_last_message_sent');
    if (lastSent && Date.now() - parseInt(lastSent, 10) < 15000) {
      const waitSec = Math.ceil((15000 - (Date.now() - parseInt(lastSent, 10))) / 1000);
      setFormError(`Please wait ${waitSec} seconds before sending another message.`);
      return;
    }

    // Validation
    const cleanName = sanitizeStr(formData.name);
    const cleanEmail = sanitizeStr(formData.email);
    const cleanSubject = sanitizeStr(formData.subject);
    const cleanMessage = sanitizeStr(formData.message);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormError('Name, email, and message body are required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length < 5) {
      setFormError('Message is too short. Please provide a brief note.');
      return;
    }

    setSending(true);

    try {
      await sendMessage({
        senderName: cleanName,
        senderEmail: cleanEmail,
        subject: cleanSubject || 'Direct Contact Form Inquiry',
        message: cleanMessage
      });

      localStorage.setItem('pr_last_message_sent', Date.now().toString());
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 8000);
    } catch (err: any) {
      console.error('Failed to dispatch contact message:', err);
      setFormError(err.message || 'Failed to send message. Please try again or email directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Have an exciting AI project, collaboration proposal, or recruiter inquiry? Let's talk!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Contact Details & Social Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl space-y-6">
              <h3 className="text-2xl font-bold text-white">Contact Information</h3>

              <div className="space-y-4 text-sm">
                
                {/* Email */}
                <a
                  href={`mailto:${socials.email || 'pallavirpallavir154@gmail.com'}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-emerald-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-slate-500 text-xs font-medium">Email Address</span>
                    <span className="text-white font-semibold group-hover:text-emerald-300 transition-colors">
                      {socials.email || 'pallavirpallavir154@gmail.com'}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${socials.phone || '7975287687'}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-emerald-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-slate-500 text-xs font-medium">Phone Number</span>
                    <span className="text-white font-semibold group-hover:text-emerald-300 transition-colors">
                      {socials.phone || '7975287687'}
                    </span>
                  </div>
                </a>

              </div>

              {/* Notice regarding resume */}
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-300 leading-relaxed">
                  <strong className="font-bold">Resume Requests:</strong> Official resume PDF is kept strictly private for security. Please reach out directly to receive a copy!
                </p>
              </div>

              {/* Social Channels Grid */}
              <div className="pt-4 space-y-3 border-t border-slate-800">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Official Channels</span>
                <div className="grid grid-cols-3 gap-2">
                  {socials.github && (
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 transition-all"
                    >
                      <Github className="w-5 h-5 mb-1" />
                      <span className="text-[11px] font-medium">GitHub</span>
                    </a>
                  )}

                  {socials.linkedin && (
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 transition-all"
                    >
                      <Linkedin className="w-5 h-5 mb-1" />
                      <span className="text-[11px] font-medium">LinkedIn</span>
                    </a>
                  )}

                  {socials.instagram && (
                    <a
                      href={socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 transition-all"
                    >
                      <Instagram className="w-5 h-5 mb-1" />
                      <span className="text-[11px] font-medium">Instagram</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column - Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-400" />
                <span>Send Direct Message</span>
              </h3>

              {formError && (
                <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/50 flex items-center gap-3 text-red-200 text-xs">
                  <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-xl font-bold text-white">Message Transmitted!</h4>
                  <p className="text-slate-300 text-sm">
                    Thank you for reaching out. Pallavi will respond to your message shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field - visually hidden */}
                  <div style={{ display: 'none' }} aria-hidden="true">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g., AI Engineering Opportunity / Project Discussion"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

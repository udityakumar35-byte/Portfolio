import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle, ArrowUpRight, Phone } from 'lucide-react';
import { personalInfo } from '../data/personal';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a message or inquiry.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '2fc6e9cf-d134-4e89-93bc-1a1bf19e7a1f',
          subject: `New Portfolio Message from ${formData.name.trim()}`,
          from_name: 'Portfolio Contact Form',
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 6000);
      } else {
        setSubmitStatus('error');
        setSubmitError(data.message || 'Unable to send message right now. Please try again.');
      }
    } catch {
      setSubmitStatus('error');
      setSubmitError('Network error. Please check your connection or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 px-6 sm:px-8 lg:px-12 bg-background border-t border-editorial-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 pb-6 border-b border-editorial-border/60">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
              // 06 — INQUIRIES & COLLABORATION
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              LET'S WORK TOGETHER
            </h2>
          </div>
          <div className="max-w-xs text-xs font-mono text-editorial-dim">
            OPEN FOR INTERNSHIPS, FULL-STACK ROLES & EXCITING IDEAS.
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Inquiries & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
                Have an idea, project or opportunity?
              </h3>
              <p className="text-base sm:text-lg text-editorial-muted leading-relaxed font-sans">
                Let's build something meaningful. I am always keen to discuss Java systems, scalable architectures, frontend UI/UX, or technical problem solving.
              </p>
            </div>

            {/* Direct Contact Links */}
            <div className="space-y-3 pt-2">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="group flex items-center justify-between p-4 rounded-xl bg-surface/50 border border-editorial-border hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-editorial-dim block">
                      Email Directly
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {personalInfo.contact.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-editorial-dim group-hover:text-accent transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl bg-surface/50 border border-editorial-border hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-editorial-dim block">
                      Connect on LinkedIn
                    </span>
                    <span className="text-sm font-semibold text-white block">
                      Uditya Kumar Mishra
                    </span>
                    <span className="text-[11px] font-mono text-editorial-muted block">
                      linkedin.com/in/uditya-kumar-mishra
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-editorial-dim group-hover:text-accent transition-colors" />
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl bg-surface/50 border border-editorial-border hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-editorial-dim block">
                      GitHub Profile
                    </span>
                    <span className="text-sm font-semibold text-white">
                      @udityakumar35-byte
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-editorial-dim group-hover:text-accent transition-colors" />
              </a>

              {/* Phone / WhatsApp */}
              <div className="p-4 rounded-xl bg-surface/30 border border-editorial-border/60 flex items-center gap-3 text-xs font-mono text-editorial-muted">
                <Phone className="w-4 h-4 text-editorial-dim" />
                <span>Phone / Contact: {personalInfo.contact.phone}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-surface/50 border border-editorial-border shadow-xl relative">
              <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold block mb-6">
                Send a Message
              </span>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    Thank you! Your message has been received. I will get back to you as soon as possible.
                  </span>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{submitError}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-editorial-light mb-2">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Elena or Alex"
                    className={`w-full px-4 py-3.5 rounded-xl bg-surface-card border text-sm text-white placeholder-editorial-dim focus:outline-none transition-colors ${
                      errors.name ? 'border-red-500/70 focus:border-red-500' : 'border-editorial-border focus:border-accent'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-editorial-light mb-2">
                    Your Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@company.com"
                    className={`w-full px-4 py-3.5 rounded-xl bg-surface-card border text-sm text-white placeholder-editorial-dim focus:outline-none transition-colors ${
                      errors.email ? 'border-red-500/70 focus:border-red-500' : 'border-editorial-border focus:border-accent'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-editorial-light mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry, project scope, or opportunity..."
                    className={`w-full px-4 py-3.5 rounded-xl bg-surface-card border text-sm text-white placeholder-editorial-dim focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-red-500/70 focus:border-red-500' : 'border-editorial-border focus:border-accent'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white text-background font-semibold text-xs tracking-wider uppercase hover:bg-accent hover:text-white transition-all duration-300 disabled:opacity-60 active:scale-[0.98] shadow-lg shadow-black/20"
                >
                  {isSubmitting ? (
                    <span>Sending Transmission...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

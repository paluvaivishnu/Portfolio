import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/personal';
import { SectionHeading } from '../components/SectionHeading';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../components/SocialIcons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'mailto' | 'error';
    text: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const github = personalInfo.socialLinks.find((s) => s.id === 'github');
  const linkedin = personalInfo.socialLinks.find((s) => s.id === 'linkedin');
  const leetcode = personalInfo.socialLinks.find((s) => s.id === 'leetcode');

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = 'Please enter your name.';
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) next.subject = 'Please add a short subject.';
    if (data.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const formattedMessage = `From: ${values.name.trim()} (${values.email.trim()})\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (personalInfo.contactFormEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(personalInfo.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
        setStatus({
          type: 'success',
          text: 'Your message was sent successfully. Thank you for reaching out!',
        });
        setValues({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: `Could not send via form service. Please email directly at ${personalInfo.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest static-site fallback: open pre-filled email draft via mailto: + offer clipboard copy
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(
      `Hi Vishnu Vardhana Reddy,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n(${values.email.trim()})`
    )}`;

    window.location.href = mailtoUrl;
    setStatus({
      type: 'mailto',
      text: `No backend email server is attached to this static site—your default email client has been opened with a pre-filled draft to ${personalInfo.email}. You can also copy the formatted message below.`,
    });
  };

  return (
    <section id="contact" className="atmosphere-amber cinematic-seam relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="09 // Get In Touch"
          domainTag="INTERNSHIPS · COLLABORATION"
          title="Let's Build Something Intelligent."
          description="I'm always interested in building innovative AI-powered applications, exploring emerging technologies, and collaborating on meaningful engineering projects."
          accent="amber"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="editorial-glass flex flex-col justify-between rounded-2xl border border-white/[0.11] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-4">
              <h3 className="font-editorial text-lg font-medium uppercase tracking-wide text-[#f4efe6]">
                Direct Channels
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                Open to AI Generalist, AI/ML Engineering, LLM Engineering, and Full-Stack
                Software Development internships.
              </p>

              {/* Email */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#070b14] p-3.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {personalInfo.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(personalInfo.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:text-white cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#070b14] p-3.5">
                <a
                  href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-3 text-sm text-slate-200 hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">{personalInfo.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(personalInfo.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:text-white cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#070b14] p-3.5 text-sm text-slate-200">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-[#070b14] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/40"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-[#070b14] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40"
                  >
                    <LinkedInIcon className="h-4 w-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {leetcode && (
                  <a
                    href={leetcode.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-[#070b14] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/40"
                  >
                    <LeetCodeIcon className="h-4 w-4 text-amber-400" />
                    <span>LeetCode</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="editorial-glass rounded-2xl border border-white/[0.11] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#070b14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.name && (
                  <p id="error-name" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Email <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#070b14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.email && (
                  <p id="error-email" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Subject <span className="text-cyan-400">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                placeholder="Internship opportunity / AI engineering collaboration"
                className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#070b14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.subject && (
                <p id="error-subject" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Message <span className="text-cyan-400">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Tell me about the role, project, or engineering challenge..."
                className="mt-2 w-full resize-y rounded-xl border border-white/[0.1] bg-[#070b14] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.message && (
                <p id="error-message" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl border p-4 text-xs leading-relaxed ${
                  status.type === 'error'
                    ? 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                    : status.type === 'success'
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-cyan-400/35 bg-cyan-500/10 text-cyan-100'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div className="space-y-2">
                    <p>{status.text}</p>
                    {status.type === 'mailto' && (
                      <button
                        type="button"
                        onClick={() => copyText(formattedMessage, 'draft')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/35 bg-cyan-500/15 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-100 transition-colors hover:bg-cyan-500/25 cursor-pointer"
                      >
                        {copiedField === 'draft' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-300" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Formatted Message</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                {personalInfo.contactFormEndpoint
                  ? 'Connected to live email endpoint.'
                  : 'Opens your email client directly with a pre-filled draft.'}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#f0b86e] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#05070c] shadow-[0_0_24px_-6px_rgba(240,184,110,0.65)] transition-all hover:bg-[#f6ca8c] disabled:opacity-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

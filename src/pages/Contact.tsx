import React, { useState } from 'react';
import { siteConfig } from '../config/site';
import { Mail, Github, ExternalLink, Copy, Check, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
      subject || 'Research Inquiry: Stellar Alignment'
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-ink-muted mb-2">Correspondence</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            Contact and research collaboration
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            We welcome academic inquiries, empirical evaluations, joint safety investigations, and discussions regarding reward modeling and test-time verifiers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-background-surface border border-border rounded-lg p-6 sm:p-7">
              <p className="text-xs font-mono text-ink-muted mb-2">Primary correspondence</p>
              <h2 className="text-xl font-semibold text-ink-primary mb-2 font-display">
                Email the laboratory
              </h2>
              <p className="text-sm text-ink-secondary mb-5 leading-relaxed">
                For research correspondence, paper discussion, workshop feedback, and collaboration inquiries.
              </p>

              <div className="p-3 rounded-md bg-background border border-border flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="w-4 h-4 text-accent-blue flex-shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-mono text-xs sm:text-sm text-ink-primary hover:text-accent-blue truncate"
                  >
                    {siteConfig.contactEmailDisplay}
                  </a>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-1.5 rounded-md bg-background-surface border border-border hover:border-border-strong text-ink-secondary hover:text-ink-primary transition-colors flex-shrink-0"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-accent-teal" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <p className="text-xs text-ink-muted">
                Replies typically sent within 2–3 business days.
              </p>
            </div>

            <div className="bg-background-surface border border-border rounded-lg p-6 sm:p-7 space-y-3">
              <p className="text-xs font-mono text-ink-muted mb-1">Official platforms</p>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-md bg-background border border-border hover:border-border-strong transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-ink-primary" />
                  <div>
                    <div className="text-sm font-medium text-ink-primary group-hover:text-accent-blue">
                      GitHub repository
                    </div>
                    <div className="text-xs font-mono text-ink-muted">
                      pradeep-016/stellar-sar-lab
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-ink-muted" />
              </a>

              <a
                href={siteConfig.huggingFaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-md bg-background border border-border hover:border-border-strong transition-colors group"
              >
                <div>
                  <div className="text-sm font-medium text-ink-primary group-hover:text-accent-blue">
                    Hugging Face organization
                  </div>
                  <div className="text-xs font-mono text-ink-muted">
                    huggingface.co/Stellar-lab
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-ink-muted" />
              </a>
            </div>
          </div>

          {/* Compose Form */}
          <div className="lg:col-span-7 bg-background-surface border border-border rounded-lg p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-ink-primary font-display mb-2">
              Draft an inquiry
            </h2>
            <p className="text-sm text-ink-secondary mb-6">
              Opens your default mail client pre-addressed to {siteConfig.contactEmailDisplay}.
            </p>

            <form onSubmit={handleMailto} className="space-y-5">
              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-ink-primary mb-1.5">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Collaboration on ARM evaluation"
                  className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-ink-primary mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your research inquiry or feedback..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Open in mail client</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useState } from 'react';
import confetti from 'canvas-confetti';
import { CircleCheck, Mail, MapPin, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    }, 800);
  };

  return (
    <section
      id="contact"
      className="relative bg-cream py-28 border-b border-ink/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="w-6 h-[2px] bg-terracotta" />
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-terracotta">
              CONNECT
            </span>
            <span className="w-6 h-[2px] bg-terracotta" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-ink uppercase tracking-tight">
            START A CONVERSATION
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-cream-soft border border-ink/10 space-y-6">
              <h3 className="text-xl font-extrabold text-ink uppercase">
                Direct Details
              </h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                Open for full-stack engineering roles, software development opportunities, and technical collaboration.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-cream border border-ink/10 hover:border-terracotta transition-colors group"
                >
                  <Mail className="w-5 h-5 text-terracotta" />
                  <div>
                    <div className="text-[10px] font-black text-ink-subtle uppercase">
                      Email
                    </div>
                    <div className="text-xs font-extrabold text-ink group-hover:text-terracotta">
                      {personalInfo.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-cream border border-ink/10 hover:border-terracotta transition-colors group"
                >
                  <Phone className="w-5 h-5 text-terracotta" />
                  <div>
                    <div className="text-[10px] font-black text-ink-subtle uppercase">
                      Phone
                    </div>
                    <div className="text-xs font-extrabold text-ink group-hover:text-terracotta">
                      {personalInfo.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-cream border border-ink/10">
                  <MapPin className="w-5 h-5 text-terracotta" />
                  <div>
                    <div className="text-[10px] font-black text-ink-subtle uppercase">
                      Location
                    </div>
                    <div className="text-xs font-extrabold text-ink">
                      {personalInfo.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-ink/10 flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-full bg-ink text-white text-xs font-bold uppercase hover:bg-terracotta transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-full bg-ink text-white text-xs font-bold uppercase hover:bg-terracotta transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-cream-soft border border-ink/10">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <CircleCheck className="w-12 h-12 text-terracotta mx-auto" />
                  <h3 className="text-2xl font-black text-ink uppercase">
                    Message Received
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Thank you {formData.name}! I will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-black text-ink uppercase mb-4">
                    Send a Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-extrabold text-ink uppercase">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Santhiya R"
                        className="w-full px-4 py-3 rounded-xl bg-cream border border-ink/15 text-xs text-ink focus:outline-none focus:border-terracotta"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-extrabold text-ink uppercase">
                        YOUR EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-cream border border-ink/15 text-xs text-ink focus:outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-ink uppercase">
                      SUBJECT
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Opportunity / Technical Project"
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-ink/15 text-xs text-ink focus:outline-none focus:border-terracotta"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-ink uppercase">
                      MESSAGE *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Hello Santhiya..."
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-ink/15 text-xs text-ink focus:outline-none focus:border-terracotta resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full bg-terracotta hover:bg-terracotta-hover text-white font-extrabold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>SEND MESSAGE</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

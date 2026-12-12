import {CheckCircle2, Mail, MessageSquare} from 'lucide-react';
import {useState} from 'react';
import {APP_CONFIG} from '@/config';
import {isValidEmail, sanitizeText} from '@/utils/formatters';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Course Curriculum');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(name);
    const cleanMsg = sanitizeText(message);

    if (cleanName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanMsg.length < 10) {
      setError('Please include a message of at least 10 characters.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-sm font-semibold text-[#39F05A]">Get in Touch</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Contact Support &amp; Educators
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Have questions about our curriculum tracks, simulator mechanics, or
              institutional deployment? Send us a message below.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6 space-y-4 text-xs">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-[#39F05A]" />
              <div>
                <div className="font-semibold text-white">Educational Support</div>
                <div className="mt-0.5 text-slate-400">{APP_CONFIG.supportEmail}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageSquare className="mt-0.5 h-4 w-4 text-[#16C8F5]" />
              <div>
                <div className="font-semibold text-white">Study Concept Questions</div>
                <div className="mt-0.5 text-slate-400">
                  For instant chart or terminology help, try the interactive AI Learning
                  Assistant anytime.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#39F05A]" />
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                Inquiry Recorded (Demo)
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Thank you, {sanitizeText(name)}. Your message regarding{' '}
                <strong className="text-white">{topic}</strong> has been validated in this
                frontend prototype.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 rounded-lg border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-white/30"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-white">
                Send a Message
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Lee"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-slate-300"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
                >
                  <option>Course Curriculum</option>
                  <option>Trading Simulator Feedback</option>
                  <option>AI Assistant Integration</option>
                  <option>Account &amp; Privacy</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our team help?"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="rounded-lg bg-[#39F05A] px-6 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

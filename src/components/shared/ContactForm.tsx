import { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';

interface ContactFormProps {
  recipientEmail: string;
  variant: 'dark-sapphire' | 'light-cobalt' | 'light-teal' | 'dark-amber';
  onNotify: (message: string) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({
  recipientEmail,
  variant,
  onNotify,
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isDark = variant === 'dark-sapphire' || variant === 'dark-amber';

  const focusClass = (() => {
    switch (variant) {
      case 'dark-sapphire':
        return 'focus:border-blue-400 focus:ring-blue-400/40';
      case 'light-cobalt':
        return 'focus:border-blue-700 focus:ring-blue-700/25';
      case 'light-teal':
        return 'focus:border-teal-700 focus:ring-teal-700/25';
      case 'dark-amber':
        return 'focus:border-amber-400 focus:ring-amber-400/35';
    }
  })();

  const inputClass = isDark
    ? `w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-1 ${focusClass}`
    : `w-full rounded-xl border border-slate-300/80 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-1 ${focusClass}`;

  const labelClass = isDark
    ? 'mb-1.5 block text-xs font-medium text-slate-300'
    : 'mb-1.5 block text-xs font-medium text-slate-700';

  const primaryButtonClass = (() => {
    switch (variant) {
      case 'dark-sapphire':
        return 'bg-blue-500 text-white hover:bg-blue-400';
      case 'light-cobalt':
        return 'bg-blue-700 text-white hover:bg-blue-800';
      case 'light-teal':
        return 'bg-teal-700 text-white hover:bg-teal-800';
      case 'dark-amber':
        return 'bg-amber-400 text-zinc-950 hover:bg-amber-300';
    }
  })();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Message prepared. You can also send it via your email app.');
  };

  const mailtoHref = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
    subject.trim() || `Faculty Inquiry from ${name.trim()}`,
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
  )}`;

  if (submitted) {
    return (
      <div
        className={`flex flex-col items-start justify-center rounded-2xl p-6 sm:p-8 ${
          isDark ? 'glass-dark' : 'glass-light'
        }`}
      >
        <CheckCircle2
          className={`h-8 w-8 ${
            variant === 'dark-amber'
              ? 'text-amber-400'
              : variant === 'light-teal'
              ? 'text-teal-700'
              : isDark
              ? 'text-blue-400'
              : 'text-blue-700'
          }`}
          aria-hidden="true"
        />
        <h3
          className={`mt-4 text-lg font-semibold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Thank you, {name.trim()}
        </h3>
        <p
          className={`mt-2 max-w-md text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Your message has been prepared locally. To send it directly using your
          mail app, use the button below.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${primaryButtonClass}`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open Email Draft
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setSubject('');
              setMessage('');
            }}
            className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isDark
                ? 'border-white/15 text-slate-200 hover:bg-white/5'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Write Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`contact-name-${variant}`} className={labelClass}>
            Your Name
          </label>
          <input
            id={`contact-name-${variant}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`contact-email-${variant}`} className={labelClass}>
            Email Address
          </label>
          <input
            id={`contact-email-${variant}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`contact-subject-${variant}`} className={labelClass}>
          Subject
        </label>
        <input
          id={`contact-subject-${variant}`}
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Course inquiry, research collaboration, or meeting request"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`contact-message-${variant}`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`contact-message-${variant}`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && (
        <p
          role="alert"
          className={`text-xs font-medium ${
            isDark ? 'text-rose-300' : 'text-rose-700'
          }`}
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${primaryButtonClass}`}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Message
        </button>
        <span
          className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
        >
          Reaches {recipientEmail}
        </span>
      </div>
    </form>
  );
}

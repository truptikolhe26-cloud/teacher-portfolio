import { useEffect, useMemo, useState } from 'react';

interface TypingTextProps {
  phrases: string[];
  className?: string;
  cursorClassName?: string;
}

const FALLBACK_PHRASES = ['College Faculty & Educator'];

export function TypingText({
  phrases,
  className = '',
  cursorClassName = '',
}: TypingTextProps) {
  const phraseKey = phrases.join('\u0000');
  const safePhrases = useMemo(
    () => (phrases.length > 0 ? phrases : FALLBACK_PHRASES),
    [phraseKey],
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset typing animation cleanly when switching to a design with different phrases
  useEffect(() => {
    setPhraseIndex(0);
    setDisplayText('');
    setIsDeleting(false);
  }, [phraseKey]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayText(safePhrases[0]);
      return;
    }

    const currentPhrase = safePhrases[phraseIndex % safePhrases.length];
    const typeSpeed = isDeleting ? 34 : 58;
    const holdDelay = 1750;
    const nextDelay = 380;

    let timer: number;

    if (!isDeleting && displayText === currentPhrase) {
      timer = window.setTimeout(() => setIsDeleting(true), holdDelay);
    } else if (isDeleting && displayText === '') {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
      }, nextDelay);
    } else {
      timer = window.setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentPhrase.slice(0, displayText.length - 1)
            : currentPhrase.slice(0, displayText.length + 1),
        );
      }, typeSpeed);
    }

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, safePhrases]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="min-h-[1.25em]">{displayText}</span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block h-[1em] w-[2px] animate-cursor-blink ${cursorClassName}`}
      />
    </span>
  );
}

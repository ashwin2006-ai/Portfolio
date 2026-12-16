import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function TypingEffect({
  words,
  typingSpeed = 65,
  deletingSpeed = 38,
  pauseMs = 1700,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = words[wordIndex % words.length];

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let timer;
    if (!isDeleting && charIndex < currentWord.length) {
      timer = setTimeout(() => setCharIndex((c) => c + 1), typingSpeed);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex((c) => c - 1), deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((w) => (w + 1) % words.length);
      }, 220);
    }

    return () => clearTimeout(timer);
  }, [
    charIndex,
    currentWord,
    deletingSpeed,
    isDeleting,
    pauseMs,
    prefersReducedMotion,
    typingSpeed,
    words.length,
  ]);

  if (prefersReducedMotion) {
    return <span>{words[0]}</span>;
  }

  const displayedText = currentWord.slice(0, charIndex);

  return (
    <span className="inline-flex items-center">
      <span>{displayedText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-cyan-400"
      />
    </span>
  );
}

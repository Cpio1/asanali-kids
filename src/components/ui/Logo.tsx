/** Стилизованный логотип «Асанали»: солнышко-облачко и название. */
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg aria-hidden focusable={false} viewBox="0 0 48 48" className={className}>
      <path d="M24 3c3 0 4 4 6 5s6-1 8 1 0 6 1 8 5 3 5 7-4 4-5 6 1 6-1 8-6 0-8 1-3 5-6 5-4-4-6-5-6 1-8-1 0-6-1-8-5-3-5-6 4-5 5-7-1-6 1-8 6 0 8-1 3-5 6-5z" fill="#FFCE55" />
      <path d="M13 31c-4 0-6-3-6-5.5S9.5 21 13 21c1-4 4.6-6.5 8.6-6.5 5 0 8.4 3.6 8.9 7.6 3.9-.4 7.5 2.4 7.5 5.4s-2.5 3.5-6 3.5z" fill="#AA90ED" />
      <circle cx="19.5" cy="25" r="1.8" fill="#fff" />
      <circle cx="28" cy="25" r="1.8" fill="#fff" />
      <path d="M20.5 28.3c1.9 1.7 5 1.7 6.8 0" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[1.2rem] font-black min-[360px]:text-[1.35rem] leading-none tracking-[-0.01em] ${className}`}>
      <span className="text-plum">Асан</span>
      <span className="text-lavender-deep">али</span>
    </span>
  );
}

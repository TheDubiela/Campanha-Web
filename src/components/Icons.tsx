/** Ícones próprios, em traço, na cor do texto. */
const P: Record<string, React.ReactNode> = {
  bolt: <path d="M13.5 2.5 5 13.5h6l-1.5 8L19 10h-6.500z" />,
  wing: <path d="M3 19c6 1 12-1 14.500-6.500C19 9 21 7 21 4c-4 0-9 .5-12.500 4C5.500 11 5 15 3 19Zm4.500-5.500C11 13.500 14 12 16 9M6 16.500c3 .3 6-.5 8.500-2.500" />,
  laurel: <path d="M12 21C6 20 3.500 15.500 4.500 8M12 21c6-1 8.500-5.500 7.500-13M4.500 8C3 6.500 3 5 4 3c1.500 1.500 1.800 3 .5 5Zm0 5C2.800 12.200 2 11 2 9c1.800.5 2.700 1.800 2.500 4Zm2.300 4.500C4.800 17.500 3.500 16.700 3 15c1.900-.2 3.200.7 3.800 2.500ZM19.500 8C21 6.500 21 5 20 3c-1.500 1.500-1.800 3-.5 5Zm0 5c1.700-.8 2.500-2 2.500-4-1.800.5-2.700 1.800-2.500 4Zm-2.300 4.500c2 0 3.300-.8 3.800-2.500-1.900-.2-3.200.7-3.800 2.500Z" />,
  eye: <><path d="M2.500 12.500C5 8.500 8.300 6.500 12 6.500s7 2 9.500 6c-2.500 4-5.800 5.500-9.500 5.500s-7-1.500-9.500-5.500Z" /><circle cx="12" cy="12.200" r="2.800" /><path d="M4 7.500C6.500 5 9 4 12 4s5.500 1 8 3.500" /></>,
  sword: <path d="M20.500 3.500 9.500 14.500M20.500 3.500l-4.500.8-8.500 8.500 3.700 3.700 8.500-8.500zM5.500 12.500l6 6M8 16l-4.500 4.500" />,
  scroll: <path d="M7 4h11.500v12.500M7 4a2.300 2.300 0 0 0-2.300 2.300V8H9M7 4a2.300 2.300 0 0 1 2.200 2.300v11.400A2.300 2.300 0 0 0 11.500 20h7a2.300 2.300 0 0 0 2.300-2.300v-1.200h-9.300v1.200M12 8.500h4M12 12h4" />,
  star: <path d="m12 3 2.200 6.200L20.500 12l-6.300 2.800L12 21l-2.200-6.200L3.500 12l6.300-2.800z" />,
  amphora: <path d="M9 3h6M10 3v3.500C7 8.500 6.500 10.500 6.500 12.500c0 3.500 2.500 5.500 4 7.500h3c1.500-2 4-4 4-7.500 0-2-.5-4-3.500-6V3M9 20.800h6M10 5C6 4.500 4.500 7 6.800 10M14 5c4-.5 5.500 2 3.200 5M7 13h10" />,
  mask: <path d="M5 4c4.500 1.300 9.500 1.300 14 0v7.500c0 5-3 8-7 9.500-4-1.500-7-4.500-7-9.500zM8.500 9.500c1-.8 2-.8 3 0M12.500 9.500c1-.8 2-.8 3 0M9 14.500c2 1.600 4 1.600 6 0" />,
  quill: <path d="M20.500 3.500C12 4 7 9 6 17l-2 4M6 17c6 0 10-2 11.500-6h-4l5-2.500c1-1.500 1.700-3 2-5" />,
};
export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`ic ${className ?? ''}`} fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {P[name]}
    </svg>
  );
}

/** Escudo redondo de hoplita, com borda de raios, que emoldura a CA. */
export function Hoplon({ children }: { children: React.ReactNode }) {
  return (
    <div className="hoplon">
      <svg viewBox="0 0 120 120" aria-hidden>
        <defs>
          <radialGradient id="bronze" cx="38%" cy="30%" r="80%">
            <stop offset="0" stopColor="#e9c67c" /><stop offset="0.55" stopColor="#b88a35" /><stop offset="1" stopColor="#6f4c17" />
          </radialGradient>
          <radialGradient id="face" cx="40%" cy="32%" r="80%">
            <stop offset="0" stopColor="#b9583a" /><stop offset="1" stopColor="#6d2714" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="58" fill="url(#bronze)" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d="M60 5.500 63.500 13h-7z" fill="#5b3d10" opacity="0.6" transform={`rotate(${i * 15} 60 60)`} />)}
        <circle cx="60" cy="60" r="45" fill="url(#face)" stroke="#f0d391" strokeWidth="1.500" />
        <circle cx="60" cy="60" r="40" fill="none" stroke="#e9c67c" strokeWidth="0.800" strokeDasharray="2 3" opacity="0.7" />
      </svg>
      <div className="hoplon-in">{children}</div>
    </div>
  );
}

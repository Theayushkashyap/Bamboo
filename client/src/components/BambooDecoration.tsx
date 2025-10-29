export default function BambooDecoration({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 100 200"
        className="h-full w-full"
        style={{ animation: 'bamboo-sway 8s ease-in-out infinite' }}
      >
        <defs>
          <linearGradient id="bambooGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        
        <g opacity="0.4">
          <rect x="45" y="0" width="10" height="40" rx="5" fill="url(#bambooGradient)" />
          <rect x="45" y="45" width="10" height="40" rx="5" fill="url(#bambooGradient)" />
          <rect x="45" y="90" width="10" height="40" rx="5" fill="url(#bambooGradient)" />
          <rect x="45" y="135" width="10" height="65" rx="5" fill="url(#bambooGradient)" />
          
          <circle cx="50" cy="42" r="3" fill="hsl(var(--primary))" opacity="0.5" />
          <circle cx="50" cy="87" r="3" fill="hsl(var(--primary))" opacity="0.5" />
          <circle cx="50" cy="132" r="3" fill="hsl(var(--primary))" opacity="0.5" />
          
          <path d="M 55 20 Q 70 15, 75 25" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.3" />
          <path d="M 55 65 Q 70 60, 75 70" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.3" />
          <path d="M 45 110 Q 30 105, 25 115" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.3" />
        </g>
      </svg>
    </div>
  );
}

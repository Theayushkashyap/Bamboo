export default function BambooDecoration({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 100 200"
        className="h-full w-full animate-bamboo-sway"
      >
        <defs>
          <linearGradient id="bambooGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(142 76% 32%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(142 76% 32%)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        <g>
          {/* Main bamboo stalks */}
          <rect x="42" y="0" width="16" height="50" rx="8" fill="url(#bambooGradient)" />
          <rect x="42" y="55" width="16" height="50" rx="8" fill="url(#bambooGradient)" />
          <rect x="42" y="110" width="16" height="50" rx="8" fill="url(#bambooGradient)" />
          <rect x="42" y="165" width="16" height="35" rx="8" fill="url(#bambooGradient)" />
          
          {/* Bamboo nodes/joints */}
          <ellipse cx="50" cy="52" rx="9" ry="4" fill="hsl(142 76% 28%)" opacity="0.7" />
          <ellipse cx="50" cy="107" rx="9" ry="4" fill="hsl(142 76% 28%)" opacity="0.7" />
          <ellipse cx="50" cy="162" rx="9" ry="4" fill="hsl(142 76% 28%)" opacity="0.7" />
          
          {/* Bamboo leaves */}
          <path d="M 58 25 Q 75 20, 80 30 Q 76 35, 60 32 Z" fill="hsl(142 76% 35%)" opacity="0.6" />
          <path d="M 58 80 Q 75 75, 80 85 Q 76 90, 60 87 Z" fill="hsl(142 76% 35%)" opacity="0.6" />
          <path d="M 42 135 Q 25 130, 20 140 Q 24 145, 40 142 Z" fill="hsl(142 76% 35%)" opacity="0.6" />
          <path d="M 58 180 Q 72 175, 76 185 Q 73 188, 60 185 Z" fill="hsl(142 76% 35%)" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

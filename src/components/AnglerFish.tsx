export const AnglerFish = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Glow Effect */}
    <circle cx="70" cy="35" r="15" fill="url(#glowGradient)" opacity="0.6" />
    
    {/* Lure/Light */}
    <path
      d="M55 35 C 55 20, 65 20, 70 35"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="70" cy="35" r="4" fill="#D4AF37" />
    <circle cx="71" cy="34" r="1.5" fill="#FFF" opacity="0.8" />

    {/* Main Body */}
    <path
      d="M25 50 C 35 35, 65 35, 75 50 C 65 65, 35 65, 25 50 Z"
      fill="currentColor"
      opacity="0.8"
    />
    
    {/* Tail */}
    <path
      d="M25 50 C 15 40, 10 45, 10 50 C 10 55, 15 60, 25 50 Z"
      fill="currentColor"
      opacity="0.8"
    />
    
    {/* Top Fin */}
    <path
      d="M40 40 C 45 30, 55 35, 55 38 Z"
      fill="currentColor"
      opacity="0.8"
    />
    
    {/* Bottom Fin */}
    <path
      d="M45 60 C 50 70, 60 65, 55 62 Z"
      fill="currentColor"
      opacity="0.8"
    />
    
    {/* Side Fin */}
    <path
      d="M45 50 C 55 45, 60 55, 45 55 Z"
      fill="#0a1a16"
      opacity="0.3"
    />

    {/* Eye */}
    <circle cx="65" cy="45" r="2.5" fill="#0a1a16" />
    <circle cx="65.5" cy="44.5" r="1" fill="#FFF" />

    {/* Mouth */}
    <path
      d="M75 50 C 70 55, 65 52, 65 52"
      stroke="#0a1a16"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />

    <defs>
      <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#D4AF37" stopOpacity="1" />
        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

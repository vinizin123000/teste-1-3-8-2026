interface LogoProps {
  size?: number
  showWordmark?: boolean
}

export default function NexusLogo({ size = 32, showWordmark = true }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nexus-ring" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
          <linearGradient id="nexus-n" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="url(#nexus-ring)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="230 264"
          strokeDashoffset="-18"
          fill="none"
        />
        <path
          d="M32 68V32L68 68V32"
          stroke="url(#nexus-n)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-extrabold text-white tracking-wide text-[15px]">NEXUS</span>
          <span className="font-display font-semibold text-accent-cyan tracking-[0.2em] text-[9px]">FINANCE</span>
        </div>
      )}
    </div>
  )
}

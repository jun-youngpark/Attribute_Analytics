interface LenspectLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export default function LenspectLogo({ className = "", size = "md", showText = true }: LenspectLogoProps) {
  const sizeMap = {
    sm: { width: 24, height: 24, text: "text-sm" },
    md: { width: 32, height: 32, text: "text-base" },
    lg: { width: 48, height: 48, text: "text-xl" }
  };

  const { width, height, text } = sizeMap[size];

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Lenspect 로고 아이콘 */}
      <div className="relative">
        <svg 
          width={width} 
          height={height} 
          viewBox="0 0 32 32" 
          className="drop-shadow-sm"
        >
          {/* 메인 서클 - L.POINT 색상 */}
          <circle cx="16" cy="16" r="14" fill="#009BFA" stroke="#0080D1" strokeWidth="2"/>
          
          {/* L 글자 */}
          <path d="M 10 8 L 10 22 L 18 22 M 10 20 L 16 20" 
                stroke="white" 
                strokeWidth="2.5" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round"/>
          
          {/* 돋보기 아이콘 (inspect의 의미) */}
          <circle cx="21" cy="11" r="4" fill="none" stroke="white" strokeWidth="2"/>
          <circle cx="21" cy="11" r="2" fill="none" stroke="white" strokeWidth="1.5"/>
          <line x1="24" y1="14" x2="26" y2="16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          
          {/* 반짝임 효과 */}
          <circle cx="12" cy="10" r="1" fill="white" opacity="0.8"/>
          <circle cx="20" cy="20" r="0.8" fill="white" opacity="0.6"/>
        </svg>
      </div>
      
      {showText && (
        <span className={`font-bold lpoint-primary-text ${text}`}>
          Lenspect
        </span>
      )}
    </div>
  );
}
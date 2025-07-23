interface ElfiCharacterProps {
  className?: string;
  message?: string;
  type?: "default" | "success" | "working" | "empty";
  size?: "sm" | "md" | "lg";
}

export default function ElfiCharacter({ 
  className = "", 
  message, 
  type = "default",
  size = "md" 
}: ElfiCharacterProps) {
  const sizeMap = {
    sm: { width: 60, height: 60 },
    md: { width: 80, height: 80 },
    lg: { width: 120, height: 120 }
  };

  const { width, height } = sizeMap[size];

  return (
    <div className={`flex flex-col items-center space-y-3 ${className}`}>
      {/* ELFI 캐릭터 (L.POINT 스타일) */}
      <div className="relative">
        <svg 
          width={width} 
          height={height} 
          viewBox="0 0 80 80" 
          className="drop-shadow-sm"
        >
          {/* 토끼 몸통 - L.POINT 하늘색 */}
          <ellipse cx="40" cy="55" rx="18" ry="14" fill="#87CEEB" stroke="#4A90E2" strokeWidth="2"/>
          
          {/* 토끼 머리 */}
          <circle cx="40" cy="35" r="17" fill="#87CEEB" stroke="#4A90E2" strokeWidth="2"/>
          
          {/* 토끼 귀 */}
          <ellipse cx="32" cy="20" rx="4" ry="11" fill="#87CEEB" stroke="#4A90E2" strokeWidth="2"/>
          <ellipse cx="48" cy="20" rx="4" ry="11" fill="#87CEEB" stroke="#4A90E2" strokeWidth="2"/>
          
          {/* 귀 안쪽 - 더 진한 하늘색 */}
          <ellipse cx="32" cy="22" rx="2" ry="7" fill="#5DADE2"/>
          <ellipse cx="48" cy="22" rx="2" ry="7" fill="#5DADE2"/>
          
          {/* 눈 */}
          <circle cx="35" cy="32" r="2.5" fill="#2E86AB"/>
          <circle cx="45" cy="32" r="2.5" fill="#2E86AB"/>
          
          {/* 눈 하이라이트 */}
          <circle cx="36" cy="31" r="1" fill="white"/>
          <circle cx="46" cy="31" r="1" fill="white"/>
          
          {/* 코 - L.POINT 포인트 색상 */}
          <ellipse cx="40" cy="38" rx="1.5" ry="1.2" fill="#FF6B6B"/>
          
          {/* 입 - 친근한 미소 */}
          <path d="M 36 41 Q 40 43 44 41" stroke="#2E86AB" strokeWidth="2" fill="none" strokeLinecap="round"/>
          
          {/* 팔 */}
          <ellipse cx="25" cy="50" rx="5" ry="8" fill="#87CEEB" stroke="#4A90E2" strokeWidth="2"/>
          <ellipse cx="55" cy="50" rx="5" ry="8" fill="#87CEEB" stroke="#4A90E2" strokeWidth="2"/>
          
          {/* 볼 살짝 홍조 */}
          <circle cx="29" cy="36" r="2" fill="#FFB3D1" opacity="0.6"/>
          <circle cx="51" cy="36" r="2" fill="#FFB3D1" opacity="0.6"/>
          
          {type === "success" && (
            <>
              {/* 성공 표시 - 반짝임 효과 */}
              <circle cx="25" cy="25" r="2" fill="#FFD700" opacity="0.8">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="55" cy="30" r="1.5" fill="#FFD700" opacity="0.6">
                <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="60" cy="45" r="1" fill="#FFD700" opacity="0.7">
                <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.8s" repeatCount="indefinite"/>
              </circle>
            </>
          )}
          
          {type === "working" && (
            <>
              {/* 작업 중 표시 - 돋보기 */}
              <circle cx="58" cy="22" r="6" fill="none" stroke="#4A90E2" strokeWidth="2"/>
              <circle cx="58" cy="22" r="3" fill="none" stroke="#4A90E2" strokeWidth="1.5"/>
              <line x1="62" y1="26" x2="65" y2="29" stroke="#4A90E2" strokeWidth="2" strokeLinecap="round"/>
            </>
          )}
          
          {type === "empty" && (
            <>
              {/* 빈 상태 - 물음표 */}
              <text x="58" y="30" fontSize="12" fill="#4A90E2" fontWeight="bold" textAnchor="middle">?</text>
            </>
          )}
        </svg>
        
        {type === "working" && (
          <div className="absolute -top-2 -right-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-ping"></div>
            <div className="absolute top-0 w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>
      
      {message && (
        <div className="bg-white border border-sky-200 rounded-xl px-4 py-3 shadow-sm relative max-w-xs">
          <p className="text-sm text-slate-700 text-center font-medium leading-relaxed">{message}</p>
          {/* 말풍선 꼬리 */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2">
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-sky-200"></div>
            <div className="w-0 h-0 border-l-3 border-r-3 border-t-3 border-l-transparent border-r-transparent border-t-white absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-px"></div>
          </div>
        </div>
      )}
    </div>
  );
}
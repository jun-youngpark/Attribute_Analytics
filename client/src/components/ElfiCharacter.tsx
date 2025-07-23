interface ElfiCharacterProps {
  className?: string;
  message?: string;
  type?: "default" | "success" | "working";
}

export default function ElfiCharacter({ className = "", message, type = "default" }: ElfiCharacterProps) {
  return (
    <div className={`flex flex-col items-center space-y-3 ${className}`}>
      {/* ELFI 캐릭터 (SVG로 간단하게 표현) */}
      <div className="relative">
        <svg 
          width="80" 
          height="80" 
          viewBox="0 0 80 80" 
          className="drop-shadow-sm"
        >
          {/* 토끼 몸통 */}
          <ellipse cx="40" cy="55" rx="20" ry="15" fill="#E5F3FF" stroke="#3B82F6" strokeWidth="2"/>
          
          {/* 토끼 머리 */}
          <circle cx="40" cy="35" r="18" fill="#E5F3FF" stroke="#3B82F6" strokeWidth="2"/>
          
          {/* 토끼 귀 */}
          <ellipse cx="32" cy="20" rx="4" ry="12" fill="#E5F3FF" stroke="#3B82F6" strokeWidth="2"/>
          <ellipse cx="48" cy="20" rx="4" ry="12" fill="#E5F3FF" stroke="#3B82F6" strokeWidth="2"/>
          
          {/* 귀 안쪽 */}
          <ellipse cx="32" cy="22" rx="2" ry="8" fill="#DBEAFE"/>
          <ellipse cx="48" cy="22" rx="2" ry="8" fill="#DBEAFE"/>
          
          {/* 눈 */}
          <circle cx="35" cy="32" r="2.5" fill="#1E40AF"/>
          <circle cx="45" cy="32" r="2.5" fill="#1E40AF"/>
          
          {/* 눈 하이라이트 */}
          <circle cx="36" cy="31" r="0.8" fill="white"/>
          <circle cx="46" cy="31" r="0.8" fill="white"/>
          
          {/* 코 */}
          <ellipse cx="40" cy="38" rx="1.5" ry="1" fill="#F97316"/>
          
          {/* 입 */}
          <path d="M 40 40 Q 37 42 35 41" stroke="#1E40AF" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M 40 40 Q 43 42 45 41" stroke="#1E40AF" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          
          {/* 팔 */}
          <ellipse cx="25" cy="50" rx="5" ry="8" fill="#E5F3FF" stroke="#3B82F6" strokeWidth="2"/>
          <ellipse cx="55" cy="50" rx="5" ry="8" fill="#E5F3FF" stroke="#3B82F6" strokeWidth="2"/>
          
          {type === "success" && (
            <>
              {/* 성공 표시 - 반짝임 효과 */}
              <circle cx="25" cy="25" r="2" fill="#FBBF24" opacity="0.8">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="55" cy="30" r="1.5" fill="#FBBF24" opacity="0.6">
                <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="60" cy="45" r="1" fill="#FBBF24" opacity="0.7">
                <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.8s" repeatCount="indefinite"/>
              </circle>
            </>
          )}
        </svg>
        
        {type === "working" && (
          <div className="absolute -top-2 -right-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>
      
      {message && (
        <div className="bg-white border border-blue-200 rounded-lg px-4 py-2 shadow-sm relative">
          <p className="text-sm text-slate-700 text-center font-medium">{message}</p>
          {/* 말풍선 꼬리 */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2">
            <div className="border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-200"></div>
            <div className="border-l-7 border-r-7 border-t-7 border-l-transparent border-r-transparent border-t-white absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-px"></div>
          </div>
        </div>
      )}
    </div>
  );
}
import React from 'react';

interface ElfiIconProps {
  className?: string;
  size?: number;
}

export const ElfiError = ({ className = "", size = 24 }: ElfiIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    className={className}
  >
    {/* 에러 상태 ELFI */}
    <circle cx="12" cy="12" r="10" fill="#FFE5E5" stroke="#E53E3E" strokeWidth="1.5"/>
    
    {/* 토끼 귀 */}
    <ellipse cx="9" cy="6" rx="1.5" ry="3" fill="#FFE5E5" stroke="#E53E3E" strokeWidth="1"/>
    <ellipse cx="15" cy="6" rx="1.5" ry="3" fill="#FFE5E5" stroke="#E53E3E" strokeWidth="1"/>
    
    {/* X 모양 눈 */}
    <path d="M 9 9 L 11 11 M 11 9 L 9 11" stroke="#E53E3E" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M 14 9 L 16 11 M 16 9 L 14 11" stroke="#E53E3E" strokeWidth="1.2" strokeLinecap="round"/>
    
    {/* 코 */}
    <ellipse cx="12" cy="12" rx="0.8" ry="0.6" fill="#FF6B6B"/>
    
    {/* 실망한 입 */}
    <path d="M 10 15 Q 12 14 14 15" stroke="#E53E3E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 에러 표시 */}
    <circle cx="18" cy="6" r="3" fill="#E53E3E"/>
    <path d="M 17 5 L 19 7 M 19 5 L 17 7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const ElfiLogin = ({ className = "", size = 24 }: ElfiIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    className={className}
  >
    {/* 로그인 상태 ELFI */}
    <circle cx="12" cy="12" r="10" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1.5"/>
    
    {/* 토끼 귀 */}
    <ellipse cx="9" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    <ellipse cx="15" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    
    {/* 반가운 눈 */}
    <path d="M 8.5 9.5 Q 9.5 8.5 10.5 9.5" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M 13.5 9.5 Q 14.5 8.5 15.5 9.5" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 코 */}
    <ellipse cx="12" cy="12" rx="0.8" ry="0.6" fill="#FF6B6B"/>
    
    {/* 미소 */}
    <path d="M 10 14 Q 12 15.5 14 14" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 로그인 표시 */}
    <circle cx="18" cy="6" r="3" fill="#009BFA"/>
    <path d="M 16.5 6 L 17.5 6 L 17.5 5 L 19.5 6.5 L 17.5 8 L 17.5 7 L 16.5 7 Z" fill="white"/>
  </svg>
);

export const ElfiSettings = ({ className = "", size = 24 }: ElfiIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    className={className}
  >
    {/* 설정 상태 ELFI */}
    <circle cx="12" cy="12" r="10" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1.5"/>
    
    {/* 토끼 귀 */}
    <ellipse cx="9" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    <ellipse cx="15" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    
    {/* 집중하는 눈 */}
    <circle cx="9.5" cy="10" r="1" fill="#009BFA"/>
    <circle cx="14.5" cy="10" r="1" fill="#009BFA"/>
    
    {/* 코 */}
    <ellipse cx="12" cy="12" rx="0.8" ry="0.6" fill="#FF6B6B"/>
    
    {/* 진지한 입 */}
    <line x1="10.5" y1="14" x2="13.5" y2="14" stroke="#009BFA" strokeWidth="1.2" strokeLinecap="round"/>
    
    {/* 설정 기어 */}
    <circle cx="18" cy="6" r="3" fill="#009BFA"/>
    <circle cx="18" cy="6" r="1.5" fill="none" stroke="white" strokeWidth="1"/>
    <circle cx="18" cy="6" r="0.5" fill="white"/>
  </svg>
);

export const ElfiInfo = ({ className = "", size = 24 }: ElfiIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    className={className}
  >
    {/* 정보 상태 ELFI */}
    <circle cx="12" cy="12" r="10" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1.5"/>
    
    {/* 토끼 귀 */}
    <ellipse cx="9" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    <ellipse cx="15" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    
    {/* 친근한 눈 */}
    <circle cx="9.5" cy="10" r="1" fill="#009BFA"/>
    <circle cx="14.5" cy="10" r="1" fill="#009BFA"/>
    <circle cx="9.8" cy="9.7" r="0.3" fill="white"/>
    <circle cx="14.8" cy="9.7" r="0.3" fill="white"/>
    
    {/* 코 */}
    <ellipse cx="12" cy="12" rx="0.8" ry="0.6" fill="#FF6B6B"/>
    
    {/* 살짝 미소 */}
    <path d="M 10.5 14 Q 12 14.8 13.5 14" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 정보 표시 */}
    <circle cx="18" cy="6" r="3" fill="#009BFA"/>
    <circle cx="18" cy="5" r="0.5" fill="white"/>
    <line x1="18" y1="6.2" x2="18" y2="7.8" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

export const ElfiSuccess = ({ className = "", size = 24 }: ElfiIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    className={className}
  >
    {/* 성공 상태 ELFI */}
    <circle cx="12" cy="12" r="10" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1.5"/>
    
    {/* 토끼 귀 */}
    <ellipse cx="9" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    <ellipse cx="15" cy="6" rx="1.5" ry="3" fill="#E3EDFB" stroke="#009BFA" strokeWidth="1"/>
    
    {/* 기쁜 눈 */}
    <path d="M 8.5 9 Q 9.5 8 10.5 9" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M 13.5 9 Q 14.5 8 15.5 9" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 코 */}
    <ellipse cx="12" cy="11.5" rx="0.8" ry="0.6" fill="#FF6B6B"/>
    
    {/* 큰 미소 */}
    <path d="M 9.5 13.5 Q 12 16 14.5 13.5" stroke="#009BFA" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 성공 체크 */}
    <circle cx="18" cy="6" r="3" fill="#38A169"/>
    <path d="M 16.5 6 L 17.5 7 L 19.5 5" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    
    {/* 반짝임 효과 */}
    <circle cx="7" cy="8" r="0.5" fill="#FFD700"/>
    <circle cx="17" cy="16" r="0.5" fill="#FFD700"/>
  </svg>
);

export const ElfiWarning = ({ className = "", size = 24 }: ElfiIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    className={className}
  >
    {/* 경고 상태 ELFI */}
    <circle cx="12" cy="12" r="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5"/>
    
    {/* 토끼 귀 */}
    <ellipse cx="9" cy="6" rx="1.5" ry="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1"/>
    <ellipse cx="15" cy="6" rx="1.5" ry="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1"/>
    
    {/* 주의깊은 눈 */}
    <circle cx="9.5" cy="10" r="1" fill="#F59E0B"/>
    <circle cx="14.5" cy="10" r="1" fill="#F59E0B"/>
    
    {/* 코 */}
    <ellipse cx="12" cy="12" rx="0.8" ry="0.6" fill="#FF6B6B"/>
    
    {/* 주의 표정 */}
    <path d="M 10.5 14.5 Q 12 13.5 13.5 14.5" stroke="#F59E0B" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    
    {/* 경고 표시 */}
    <circle cx="18" cy="6" r="3" fill="#F59E0B"/>
    <line x1="18" y1="4.5" x2="18" y2="6.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
    <circle cx="18" cy="7.5" r="0.5" fill="white"/>
  </svg>
);
// Group code 매핑
export const GROUP_CODE_MAPPING: { [key: string]: string } = {
  EC: "롯데온",
  HM: "하이마트", 
  K7: "코리아세븐",
  MT: "롯데마트",
  SP: "롯데슈퍼"
};

/**
 * Group code를 회사명으로 변환
 * @param groupCode - 변환할 group code
 * @returns 회사명 또는 원본 group code (매핑되지 않은 경우)
 */
export const getCompanyName = (groupCode: string): string => {
  return GROUP_CODE_MAPPING[groupCode] || groupCode;
};
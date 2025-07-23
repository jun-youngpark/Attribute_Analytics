// 샘플 데이터 생성 함수
const generateSampleProducts = () => {
  const groupCodes = ["EC", "GS", "CJ", "LT", "NH", "HD", "BG", "SK"];
  const productNames = [
    "프리미엄 유기농 쌀밥", "신선 야채 샐러드", "간편 도시락 세트", "냉장 간편식", 
    "신선 과일 믹스", "건강 샐러드", "프리미엄 반찬", "냉장 죽", 
    "유기농 채소", "간편 국물 요리", "냉장 김치", "신선 육류",
    "냉장 해산물", "간편 스프", "유기농 과일", "냉장 유제품",
    "간편 면류", "냉장 디저트", "신선 견과류", "프리미엄 음료"
  ];
  const categories = [
    "냉장식품 > 냉장간편식", "냉장식품 > 즉석밥", "냉장식품 > 채소", 
    "냉장식품 > 도시락", "신선식품 > 과일", "냉장식품 > 반찬",
    "냉장식품 > 죽/스프", "신선식품 > 채소", "냉장식품 > 김치",
    "신선식품 > 육류", "신선식품 > 해산물", "냉장식품 > 유제품"
  ];

  const products = [];
  for (let i = 1; i <= 200; i++) {
    const groupCode = groupCodes[Math.floor(Math.random() * groupCodes.length)];
    const productName = productNames[Math.floor(Math.random() * productNames.length)];
    const originalCategory = categories[Math.floor(Math.random() * categories.length)];
    const aiSuggestedCategory = categories[Math.floor(Math.random() * categories.length)];
    
    products.push({
      groupCode,
      productCode: `P${String(i).padStart(5, '0')}`,
      saleCode: `S${String(i).padStart(5, '0')}`,
      productName: `${productName} ${i}`,
      originalCategory: `${originalCategory} > 세부분류${i % 5 + 1}`,
      aiSuggestedCategory: `${aiSuggestedCategory} > AI분류${i % 3 + 1}`,
      status: "unverified"
    });
  }
  return products;
};

export const sampleProducts = generateSampleProducts();

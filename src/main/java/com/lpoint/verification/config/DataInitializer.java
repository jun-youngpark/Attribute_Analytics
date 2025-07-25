package com.lpoint.verification.config;

import com.lpoint.verification.entity.Product;
import com.lpoint.verification.entity.ProductAttribute;
import com.lpoint.verification.repository.ProductRepository;
import com.lpoint.verification.repository.ProductAttributeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductAttributeRepository productAttributeRepository;

    @Override
    public void run(String... args) throws Exception {
        // 데이터가 이미 있으면 초기화하지 않음
        if (productRepository.count() > 0) {
            return;
        }

        initializeSampleData();
    }

    private void initializeSampleData() {
        List<String> groupCodes = Arrays.asList("EC", "GS", "CJ", "LT", "NH", "HD", "BG", "SK");
        List<String> productNames = Arrays.asList(
            "프리미엄 유기농 쌀밥", "신선 야채 샐러드", "간편 도시락 세트", "냉장 간편식",
            "신선 과일 믹스", "건강 샐러드", "프리미엄 반찬", "냉장 죽",
            "유기농 채소", "간편 국물 요리", "냉장 김치", "신선 육류",
            "냉장 해산물", "간편 스프", "유기농 과일", "냉장 유제품",
            "간편 면류", "냉장 디저트", "신선 견과류", "프리미엄 음료"
        );
        List<String> categories = Arrays.asList(
            "냉장식품 > 냉장간편식", "냉장식품 > 즉석밥", "냉장식품 > 채소",
            "냉장식품 > 도시락", "신선식품 > 과일", "냉장식품 > 반찬",
            "냉장식품 > 죽/스프", "신선식품 > 채소", "냉장식품 > 김치",
            "신선식품 > 육류", "신선식품 > 해산물", "냉장식품 > 유제품"
        );

        Random random = new Random();

        // 200개의 샘플 제품 생성
        for (int i = 1; i <= 200; i++) {
            String groupCode = groupCodes.get(random.nextInt(groupCodes.size()));
            String productName = productNames.get(random.nextInt(productNames.size()));
            String originalCategory = categories.get(random.nextInt(categories.size()));
            String aiSuggestedCategory = categories.get(random.nextInt(categories.size()));

            Product product = new Product(
                groupCode,
                String.format("P%05d", i),
                String.format("S%05d", i),
                productName + " " + i,
                originalCategory + " > 세부분류" + (i % 5 + 1),
                aiSuggestedCategory + " > AI분류" + (i % 3 + 1)
            );

            // 일부 제품은 이미 검수 완료 상태로 설정
            if (i <= 50) {
                product.setCategoryStatus(Product.CategoryStatus.APPROVED);
                product.setAttributeStatus(Product.AttributeStatus.COMPLETED);
                product.setFinalCategory(product.getAiSuggestedCategory());
            }

            Product savedProduct = productRepository.save(product);

            // 각 제품에 대해 샘플 속성들 생성
            createSampleAttributesForProduct(savedProduct);
        }

        System.out.println("샘플 데이터 초기화 완료: " + productRepository.count() + "개 제품");
    }

    private void createSampleAttributesForProduct(Product product) {
        List<String[]> attributeData = Arrays.asList(
            new String[]{"브랜드", "CJ제일제당", "CJ", "95"},
            new String[]{"용량", "210g", "200g", "88"},
            new String[]{"원산지", "국내산", "한국", "92"},
            new String[]{"보관방법", "냉장보관", "냉장", "85"},
            new String[]{"유통기한", "제조일로부터 15일", "2주", "90"},
            new String[]{"알레르기", "대두, 밀 함유", "대두", "87"}
        );

        Random random = new Random();
        // 각 제품마다 4-6개의 속성을 랜덤하게 선택
        int numAttributes = 4 + random.nextInt(3);
        
        for (int i = 0; i < numAttributes; i++) {
            String[] attr = attributeData.get(i % attributeData.size());
            
            ProductAttribute attribute = new ProductAttribute(
                product,
                attr[0], // attributeName
                attr[1], // aiRecommendedValue
                attr[2], // dbExistingValue
                Integer.parseInt(attr[3]) // confidence
            );

            // 이미 완료된 제품의 속성들은 선택 완료 상태로 설정
            if (product.getAttributeStatus() == Product.AttributeStatus.COMPLETED) {
                attribute.setSelectedValue(attr[1]); // AI 추천값 선택
                attribute.setStatus(ProductAttribute.AttributeStatus.SELECTED);
            }

            productAttributeRepository.save(attribute);
        }
    }
}
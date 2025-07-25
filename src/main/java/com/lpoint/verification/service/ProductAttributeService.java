package com.lpoint.verification.service;

import com.lpoint.verification.entity.Product;
import com.lpoint.verification.entity.ProductAttribute;
import com.lpoint.verification.repository.ProductAttributeRepository;
import com.lpoint.verification.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ProductAttributeService {
    
    @Autowired
    private ProductAttributeRepository productAttributeRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    // 특정 제품의 모든 속성 조회
    @Transactional(readOnly = true)
    public List<ProductAttribute> getProductAttributes(Long productId) {
        return productAttributeRepository.findByProductId(productId);
    }
    
    // 속성 ID로 조회
    @Transactional(readOnly = true)
    public Optional<ProductAttribute> getAttributeById(Long id) {
        return productAttributeRepository.findById(id);
    }
    
    // 속성 저장/업데이트
    public ProductAttribute saveAttribute(ProductAttribute attribute) {
        return productAttributeRepository.save(attribute);
    }
    
    // 속성 삭제
    public void deleteAttribute(Long id) {
        productAttributeRepository.deleteById(id);
    }
    
    // 속성 선택 처리
    public ProductAttribute selectAttributeValue(Long attributeId, String selectedValue) {
        Optional<ProductAttribute> attributeOpt = productAttributeRepository.findById(attributeId);
        if (attributeOpt.isPresent()) {
            ProductAttribute attribute = attributeOpt.get();
            attribute.setSelectedValue(selectedValue);
            attribute.setStatus(ProductAttribute.AttributeStatus.SELECTED);
            return productAttributeRepository.save(attribute);
        }
        throw new RuntimeException("속성을 찾을 수 없습니다: " + attributeId);
    }
    
    // 제품에 새 속성 추가
    public ProductAttribute addAttributeToProduct(Long productId, String attributeName, 
                                                 String aiRecommendedValue, String dbExistingValue, 
                                                 Integer confidence) {
        Optional<Product> productOpt = productRepository.findById(productId);
        if (productOpt.isPresent()) {
            Product product = productOpt.get();
            ProductAttribute attribute = new ProductAttribute(product, attributeName, 
                                                            aiRecommendedValue, dbExistingValue, confidence);
            return productAttributeRepository.save(attribute);
        }
        throw new RuntimeException("제품을 찾을 수 없습니다: " + productId);
    }
    
    // 특정 제품의 모든 속성 검수 완료 확인
    @Transactional(readOnly = true)
    public boolean isAllAttributesCompleted(Long productId) {
        List<ProductAttribute> attributes = productAttributeRepository.findByProductId(productId);
        return attributes.stream()
                        .allMatch(attr -> attr.getStatus() == ProductAttribute.AttributeStatus.SELECTED);
    }
    
    // 신뢰도 범위별 속성 조회
    @Transactional(readOnly = true)
    public List<ProductAttribute> getAttributesByConfidenceRange(Integer minConfidence, Integer maxConfidence) {
        return productAttributeRepository.findByConfidenceRange(minConfidence, maxConfidence);
    }
}
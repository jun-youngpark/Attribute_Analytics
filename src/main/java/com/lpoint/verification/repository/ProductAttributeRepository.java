package com.lpoint.verification.repository;

import com.lpoint.verification.entity.ProductAttribute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductAttributeRepository extends JpaRepository<ProductAttribute, Long> {
    
    // 특정 제품의 모든 속성 조회
    List<ProductAttribute> findByProductId(Long productId);
    
    // 제품 ID와 속성명으로 조회
    ProductAttribute findByProductIdAndAttributeName(Long productId, String attributeName);
    
    // 상태별 속성 조회
    List<ProductAttribute> findByStatus(ProductAttribute.AttributeStatus status);
    
    // 특정 제품의 상태별 속성 조회
    @Query("SELECT pa FROM ProductAttribute pa WHERE pa.product.id = :productId AND pa.status = :status")
    List<ProductAttribute> findByProductIdAndStatus(@Param("productId") Long productId, 
                                                   @Param("status") ProductAttribute.AttributeStatus status);
    
    // 신뢰도 범위별 조회
    @Query("SELECT pa FROM ProductAttribute pa WHERE pa.confidence >= :minConfidence AND pa.confidence <= :maxConfidence")
    List<ProductAttribute> findByConfidenceRange(@Param("minConfidence") Integer minConfidence, 
                                                @Param("maxConfidence") Integer maxConfidence);
}
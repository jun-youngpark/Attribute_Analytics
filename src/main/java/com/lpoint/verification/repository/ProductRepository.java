package com.lpoint.verification.repository;

import com.lpoint.verification.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // 제품 코드로 조회
    Optional<Product> findByProductCode(String productCode);
    
    // 카테고리 상태별 조회
    List<Product> findByCategoryStatus(Product.CategoryStatus categoryStatus);
    
    // 속성 상태별 조회
    List<Product> findByAttributeStatus(Product.AttributeStatus attributeStatus);
    
    // 그룹 코드별 조회
    Page<Product> findByGroupCode(String groupCode, Pageable pageable);
    
    // 제품명으로 검색 (LIKE)
    @Query("SELECT p FROM Product p WHERE p.productName LIKE %:keyword% OR p.productCode LIKE %:keyword%")
    Page<Product> findByProductNameContainingOrProductCodeContaining(@Param("keyword") String keyword, Pageable pageable);
    
    // 카테고리 검수 대기 제품 조회
    @Query("SELECT p FROM Product p WHERE p.categoryStatus = 'UNVERIFIED' ORDER BY p.createdAt ASC")
    Page<Product> findCategoryReviewPending(Pageable pageable);
    
    // 속성 검수 대기 제품 조회
    @Query("SELECT p FROM Product p WHERE p.attributeStatus IN ('PENDING', 'IN_PROGRESS') ORDER BY p.createdAt ASC")
    Page<Product> findAttributeReviewPending(Pageable pageable);
    
    // 대시보드 통계용 카운트 쿼리들
    @Query("SELECT COUNT(p) FROM Product p WHERE p.categoryStatus = 'UNVERIFIED'")
    long countByCategoryStatusUnverified();
    
    @Query("SELECT COUNT(p) FROM Product p WHERE p.attributeStatus IN ('PENDING', 'IN_PROGRESS')")
    long countByAttributeStatusPending();
    
    @Query("SELECT COUNT(p) FROM Product p WHERE p.categoryStatus = 'APPROVED' AND p.attributeStatus = 'COMPLETED'")
    long countByCompletedReview();
    
    // 그룹사별 진행 현황
    @Query("SELECT p.groupCode, COUNT(p) as total, " +
           "SUM(CASE WHEN p.categoryStatus = 'APPROVED' AND p.attributeStatus = 'COMPLETED' THEN 1 ELSE 0 END) as completed " +
           "FROM Product p GROUP BY p.groupCode")
    List<Object[]> findGroupProgressStats();
    
    // 카테고리별 진행 현황
    @Query("SELECT SUBSTRING(p.originalCategory, 1, LOCATE(' > ', p.originalCategory) - 1) as category, " +
           "COUNT(p) as total, " +
           "SUM(CASE WHEN p.categoryStatus = 'APPROVED' AND p.attributeStatus = 'COMPLETED' THEN 1 ELSE 0 END) as completed " +
           "FROM Product p GROUP BY SUBSTRING(p.originalCategory, 1, LOCATE(' > ', p.originalCategory) - 1)")
    List<Object[]> findCategoryProgressStats();
}
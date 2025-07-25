package com.lpoint.verification.service;

import com.lpoint.verification.entity.Product;
import com.lpoint.verification.entity.ProductAttribute;
import com.lpoint.verification.repository.ProductRepository;
import com.lpoint.verification.repository.ProductAttributeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private ProductAttributeRepository productAttributeRepository;
    
    // 모든 제품 조회 (페이징)
    @Transactional(readOnly = true)
    public Page<Product> getAllProducts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return productRepository.findAll(pageable);
    }
    
    // 제품 ID로 조회
    @Transactional(readOnly = true)
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
    
    // 제품 코드로 조회
    @Transactional(readOnly = true)
    public Optional<Product> getProductByCode(String productCode) {
        return productRepository.findByProductCode(productCode);
    }
    
    // 키워드로 제품 검색
    @Transactional(readOnly = true)
    public Page<Product> searchProducts(String keyword, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return productRepository.findByProductNameContainingOrProductCodeContaining(keyword, pageable);
    }
    
    // 카테고리 검수 대기 제품 조회
    @Transactional(readOnly = true)
    public Page<Product> getCategoryReviewPendingProducts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findCategoryReviewPending(pageable);
    }
    
    // 속성 검수 대기 제품 조회
    @Transactional(readOnly = true)
    public Page<Product> getAttributeReviewPendingProducts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findAttributeReviewPending(pageable);
    }
    
    // 제품 저장/업데이트
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }
    
    // 제품 삭제
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
    
    // 카테고리 검수 완료 처리
    public Product completeCategoryReview(Long productId, String finalCategory) {
        Optional<Product> productOpt = productRepository.findById(productId);
        if (productOpt.isPresent()) {
            Product product = productOpt.get();
            product.setFinalCategory(finalCategory);
            product.setCategoryStatus(Product.CategoryStatus.APPROVED);
            return productRepository.save(product);
        }
        throw new RuntimeException("제품을 찾을 수 없습니다: " + productId);
    }
    
    // 속성 검수 완료 처리
    public Product completeAttributeReview(Long productId) {
        Optional<Product> productOpt = productRepository.findById(productId);
        if (productOpt.isPresent()) {
            Product product = productOpt.get();
            product.setAttributeStatus(Product.AttributeStatus.COMPLETED);
            return productRepository.save(product);
        }
        throw new RuntimeException("제품을 찾을 수 없습니다: " + productId);
    }
    
    // 대시보드 통계 조회
    @Transactional(readOnly = true)
    public DashboardStats getDashboardStats() {
        long totalProducts = productRepository.count();
        long categoryPending = productRepository.countByCategoryStatusUnverified();
        long attributePending = productRepository.countByAttributeStatusPending();
        long completed = productRepository.countByCompletedReview();
        double completionRate = totalProducts > 0 ? (double) completed / totalProducts * 100 : 0.0;
        
        return new DashboardStats(totalProducts, categoryPending, attributePending, completed, completionRate);
    }
    
    // 그룹사별 진행 현황
    @Transactional(readOnly = true)
    public List<Object[]> getGroupProgressStats() {
        return productRepository.findGroupProgressStats();
    }
    
    // 카테고리별 진행 현황
    @Transactional(readOnly = true)
    public List<Object[]> getCategoryProgressStats() {
        return productRepository.findCategoryProgressStats();
    }
    
    // 대시보드 통계 DTO
    public static class DashboardStats {
        private long totalProducts;
        private long categoryPending;
        private long attributePending;
        private long completed;
        private double completionRate;
        
        public DashboardStats(long totalProducts, long categoryPending, 
                             long attributePending, long completed, double completionRate) {
            this.totalProducts = totalProducts;
            this.categoryPending = categoryPending;
            this.attributePending = attributePending;
            this.completed = completed;
            this.completionRate = completionRate;
        }
        
        // Getters
        public long getTotalProducts() { return totalProducts; }
        public long getCategoryPending() { return categoryPending; }
        public long getAttributePending() { return attributePending; }
        public long getCompleted() { return completed; }
        public double getCompletionRate() { return completionRate; }
    }
}
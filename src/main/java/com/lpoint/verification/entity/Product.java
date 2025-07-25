package com.lpoint.verification.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "그룹 코드는 필수입니다")
    @Size(max = 10, message = "그룹 코드는 10자 이하여야 합니다")
    @Column(name = "group_code", nullable = false, length = 10)
    private String groupCode;
    
    @NotBlank(message = "제품 코드는 필수입니다")
    @Size(max = 20, message = "제품 코드는 20자 이하여야 합니다")
    @Column(name = "product_code", nullable = false, unique = true, length = 20)
    private String productCode;
    
    @NotBlank(message = "판매 코드는 필수입니다")
    @Size(max = 20, message = "판매 코드는 20자 이하여야 합니다")
    @Column(name = "sale_code", nullable = false, length = 20)
    private String saleCode;
    
    @NotBlank(message = "제품명은 필수입니다")
    @Size(max = 255, message = "제품명은 255자 이하여야 합니다")
    @Column(name = "product_name", nullable = false)
    private String productName;
    
    @NotBlank(message = "원본 카테고리는 필수입니다")
    @Column(name = "original_category", nullable = false, columnDefinition = "TEXT")
    private String originalCategory;
    
    @NotBlank(message = "AI 추천 카테고리는 필수입니다")
    @Column(name = "ai_suggested_category", nullable = false, columnDefinition = "TEXT")
    private String aiSuggestedCategory;
    
    @Column(name = "final_category", columnDefinition = "TEXT")
    private String finalCategory;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "category_status", nullable = false)
    private CategoryStatus categoryStatus = CategoryStatus.UNVERIFIED;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "attribute_status", nullable = false)
    private AttributeStatus attributeStatus = AttributeStatus.PENDING;
    
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ProductAttribute> attributes = new ArrayList<>();
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // 기본 생성자
    public Product() {}
    
    // 생성자
    public Product(String groupCode, String productCode, String saleCode, 
                   String productName, String originalCategory, String aiSuggestedCategory) {
        this.groupCode = groupCode;
        this.productCode = productCode;
        this.saleCode = saleCode;
        this.productName = productName;
        this.originalCategory = originalCategory;
        this.aiSuggestedCategory = aiSuggestedCategory;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getGroupCode() { return groupCode; }
    public void setGroupCode(String groupCode) { this.groupCode = groupCode; }
    
    public String getProductCode() { return productCode; }
    public void setProductCode(String productCode) { this.productCode = productCode; }
    
    public String getSaleCode() { return saleCode; }
    public void setSaleCode(String saleCode) { this.saleCode = saleCode; }
    
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    
    public String getOriginalCategory() { return originalCategory; }
    public void setOriginalCategory(String originalCategory) { this.originalCategory = originalCategory; }
    
    public String getAiSuggestedCategory() { return aiSuggestedCategory; }
    public void setAiSuggestedCategory(String aiSuggestedCategory) { this.aiSuggestedCategory = aiSuggestedCategory; }
    
    public String getFinalCategory() { return finalCategory; }
    public void setFinalCategory(String finalCategory) { this.finalCategory = finalCategory; }
    
    public CategoryStatus getCategoryStatus() { return categoryStatus; }
    public void setCategoryStatus(CategoryStatus categoryStatus) { this.categoryStatus = categoryStatus; }
    
    public AttributeStatus getAttributeStatus() { return attributeStatus; }
    public void setAttributeStatus(AttributeStatus attributeStatus) { this.attributeStatus = attributeStatus; }
    
    public List<ProductAttribute> getAttributes() { return attributes; }
    public void setAttributes(List<ProductAttribute> attributes) { this.attributes = attributes; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    // 편의 메서드
    public void addAttribute(ProductAttribute attribute) {
        attributes.add(attribute);
        attribute.setProduct(this);
    }
    
    public void removeAttribute(ProductAttribute attribute) {
        attributes.remove(attribute);
        attribute.setProduct(null);
    }
    
    // Enum 정의
    public enum CategoryStatus {
        UNVERIFIED("미검증"),
        VERIFIED("검증완료"),
        APPROVED("승인완료");
        
        private final String description;
        
        CategoryStatus(String description) {
            this.description = description;
        }
        
        public String getDescription() {
            return description;
        }
    }
    
    public enum AttributeStatus {
        PENDING("대기중"),
        IN_PROGRESS("진행중"),
        COMPLETED("완료");
        
        private final String description;
        
        AttributeStatus(String description) {
            this.description = description;
        }
        
        public String getDescription() {
            return description;
        }
    }
}
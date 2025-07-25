package com.lpoint.verification.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "product_attributes")
public class ProductAttribute {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    @NotNull(message = "제품은 필수입니다")
    private Product product;
    
    @NotBlank(message = "속성명은 필수입니다")
    @Column(name = "attribute_name", nullable = false)
    private String attributeName;
    
    @NotBlank(message = "AI 추천값은 필수입니다")
    @Column(name = "ai_recommended_value", nullable = false, columnDefinition = "TEXT")
    private String aiRecommendedValue;
    
    @Column(name = "db_existing_value", columnDefinition = "TEXT")
    private String dbExistingValue;
    
    @Column(name = "selected_value", columnDefinition = "TEXT")
    private String selectedValue;
    
    @Min(value = 0, message = "신뢰도는 0 이상이어야 합니다")
    @Max(value = 100, message = "신뢰도는 100 이하여야 합니다")
    @Column(name = "confidence", nullable = false)
    private Integer confidence = 0;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private AttributeStatus status = AttributeStatus.PENDING;
    
    // 기본 생성자
    public ProductAttribute() {}
    
    // 생성자
    public ProductAttribute(Product product, String attributeName, 
                           String aiRecommendedValue, String dbExistingValue, Integer confidence) {
        this.product = product;
        this.attributeName = attributeName;
        this.aiRecommendedValue = aiRecommendedValue;
        this.dbExistingValue = dbExistingValue;
        this.confidence = confidence;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }
    
    public String getAttributeName() { return attributeName; }
    public void setAttributeName(String attributeName) { this.attributeName = attributeName; }
    
    public String getAiRecommendedValue() { return aiRecommendedValue; }
    public void setAiRecommendedValue(String aiRecommendedValue) { this.aiRecommendedValue = aiRecommendedValue; }
    
    public String getDbExistingValue() { return dbExistingValue; }
    public void setDbExistingValue(String dbExistingValue) { this.dbExistingValue = dbExistingValue; }
    
    public String getSelectedValue() { return selectedValue; }
    public void setSelectedValue(String selectedValue) { this.selectedValue = selectedValue; }
    
    public Integer getConfidence() { return confidence; }
    public void setConfidence(Integer confidence) { this.confidence = confidence; }
    
    public AttributeStatus getStatus() { return status; }
    public void setStatus(AttributeStatus status) { this.status = status; }
    
    // Enum 정의
    public enum AttributeStatus {
        PENDING("대기중"),
        SELECTED("선택완료");
        
        private final String description;
        
        AttributeStatus(String description) {
            this.description = description;
        }
        
        public String getDescription() {
            return description;
        }
    }
}
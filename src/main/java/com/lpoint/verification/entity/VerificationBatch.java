package com.lpoint.verification.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "verification_batches")
public class VerificationBatch {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "배치명은 필수입니다")
    @Column(name = "name", nullable = false)
    private String name;
    
    @NotNull(message = "전체 항목 수는 필수입니다")
    @Min(value = 0, message = "전체 항목 수는 0 이상이어야 합니다")
    @Column(name = "total_items", nullable = false)
    private Integer totalItems;
    
    @Min(value = 0, message = "완료 항목 수는 0 이상이어야 합니다")
    @Column(name = "completed_items", nullable = false)
    private Integer completedItems = 0;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private BatchStatus status = BatchStatus.ACTIVE;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    // 기본 생성자
    public VerificationBatch() {}
    
    // 생성자
    public VerificationBatch(String name, Integer totalItems) {
        this.name = name;
        this.totalItems = totalItems;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public Integer getTotalItems() { return totalItems; }
    public void setTotalItems(Integer totalItems) { this.totalItems = totalItems; }
    
    public Integer getCompletedItems() { return completedItems; }
    public void setCompletedItems(Integer completedItems) { this.completedItems = completedItems; }
    
    public BatchStatus getStatus() { return status; }
    public void setStatus(BatchStatus status) { this.status = status; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    // 편의 메서드
    public double getCompletionPercentage() {
        if (totalItems == 0) return 0.0;
        return (double) completedItems / totalItems * 100.0;
    }
    
    public void incrementCompletedItems() {
        this.completedItems++;
        if (this.completedItems >= this.totalItems) {
            this.status = BatchStatus.COMPLETED;
        }
    }
    
    // Enum 정의
    public enum BatchStatus {
        ACTIVE("활성"),
        COMPLETED("완료"),
        PAUSED("일시정지");
        
        private final String description;
        
        BatchStatus(String description) {
            this.description = description;
        }
        
        public String getDescription() {
            return description;
        }
    }
}
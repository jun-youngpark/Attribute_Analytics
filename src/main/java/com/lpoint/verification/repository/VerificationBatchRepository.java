package com.lpoint.verification.repository;

import com.lpoint.verification.entity.VerificationBatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VerificationBatchRepository extends JpaRepository<VerificationBatch, Long> {
    
    // 상태별 배치 조회
    List<VerificationBatch> findByStatus(VerificationBatch.BatchStatus status);
    
    // 활성 배치만 조회 (생성일 순)
    @Query("SELECT vb FROM VerificationBatch vb WHERE vb.status = 'ACTIVE' ORDER BY vb.createdAt DESC")
    List<VerificationBatch> findActiveBatches();
    
    // 완료된 배치만 조회 (생성일 순)
    @Query("SELECT vb FROM VerificationBatch vb WHERE vb.status = 'COMPLETED' ORDER BY vb.createdAt DESC")
    List<VerificationBatch> findCompletedBatches();
}
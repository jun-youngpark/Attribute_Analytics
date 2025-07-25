package com.lpoint.verification.controller;

import com.lpoint.verification.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@Controller
@RequestMapping("/")
public class DashboardController {
    
    @Autowired
    private ProductService productService;
    
    @GetMapping({"", "/", "/dashboard"})
    public String dashboard(Model model) {
        // 대시보드 통계 데이터
        ProductService.DashboardStats stats = productService.getDashboardStats();
        model.addAttribute("stats", stats);
        
        // 그룹사별 진행 현황
        List<Object[]> groupStats = productService.getGroupProgressStats();
        model.addAttribute("groupStats", groupStats);
        
        // 카테고리별 진행 현황  
        List<Object[]> categoryStats = productService.getCategoryProgressStats();
        model.addAttribute("categoryStats", categoryStats);
        
        // 프로세스 단계 상태 계산
        boolean isStep1Completed = true; // 데이터 수집은 항상 완료
        boolean isStep2Current = stats.getCategoryPending() > 0;
        boolean isStep3Current = stats.getAttributePending() > 0;
        boolean isStep4Completed = stats.getCategoryPending() == 0 && stats.getAttributePending() == 0;
        
        model.addAttribute("isStep1Completed", isStep1Completed);
        model.addAttribute("isStep2Current", isStep2Current);
        model.addAttribute("isStep3Current", isStep3Current);
        model.addAttribute("isStep4Completed", isStep4Completed);
        
        return "dashboard";
    }
}
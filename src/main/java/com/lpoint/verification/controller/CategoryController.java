package com.lpoint.verification.controller;

import com.lpoint.verification.entity.Product;
import com.lpoint.verification.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/category")
public class CategoryController {
    
    @Autowired
    private ProductService productService;
    
    @GetMapping
    public String categoryReview(@RequestParam(defaultValue = "0") int page,
                                @RequestParam(defaultValue = "20") int size,
                                @RequestParam(defaultValue = "") String search,
                                Model model) {
        
        Page<Product> products;
        
        // 검색어가 있으면 검색, 없으면 카테고리 검수 대기 제품 조회
        if (!search.trim().isEmpty()) {
            products = productService.searchProducts(search, page, size);
        } else {
            products = productService.getCategoryReviewPendingProducts(page, size);
        }
        
        model.addAttribute("products", products);
        model.addAttribute("currentPage", page);
        model.addAttribute("totalPages", products.getTotalPages());
        model.addAttribute("totalElements", products.getTotalElements());
        model.addAttribute("search", search);
        
        // 카테고리 옵션들 (실제 환경에서는 DB에서 조회)
        List<String> categoryOptions = Arrays.asList(
            "냉장식품 > 즉석밥 > 현미밥",
            "냉장식품 > 즉석밥 > 백미밥", 
            "냉장식품 > 냉장간편식 > 도시락",
            "냉장식품 > 냉장간편식 > 반찬",
            "신선식품 > 과일 > 사과",
            "신선식품 > 채소 > 샐러드"
        );
        model.addAttribute("categoryOptions", categoryOptions);
        
        return "category-review";
    }
    
    @PostMapping("/save")
    public String saveCategoryReview(@RequestParam Long[] productIds,
                                   @RequestParam String[] finalCategories,
                                   @RequestParam(defaultValue = "0") int page,
                                   @RequestParam(defaultValue = "") String search,
                                   RedirectAttributes redirectAttributes) {
        try {
            // 선택된 제품들의 카테고리 검수 완료 처리
            for (int i = 0; i < productIds.length; i++) {
                productService.completeCategoryReview(productIds[i], finalCategories[i]);
            }
            
            redirectAttributes.addFlashAttribute("successMessage", 
                "페이지 " + (page + 1) + " 검토가 저장되었습니다.");
            
            // 다음 페이지 확인
            Page<Product> nextPageProducts;
            if (!search.trim().isEmpty()) {
                nextPageProducts = productService.searchProducts(search, page + 1, 20);
            } else {
                nextPageProducts = productService.getCategoryReviewPendingProducts(page + 1, 20);
            }
            
            // 다음 페이지가 있으면 다음 페이지로, 없으면 완료 메시지
            if (nextPageProducts.hasContent()) {
                return "redirect:/category?page=" + (page + 1) + "&search=" + search;
            } else {
                redirectAttributes.addFlashAttribute("completionMessage", "모든 검토를 완료했습니다!");
                return "redirect:/dashboard";
            }
            
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "저장 중 오류가 발생했습니다.");
            return "redirect:/category?page=" + page + "&search=" + search;
        }
    }
}
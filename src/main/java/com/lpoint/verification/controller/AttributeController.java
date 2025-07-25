package com.lpoint.verification.controller;

import com.lpoint.verification.entity.Product;
import com.lpoint.verification.entity.ProductAttribute;
import com.lpoint.verification.service.ProductAttributeService;
import com.lpoint.verification.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/attribute")
public class AttributeController {
    
    @Autowired
    private ProductService productService;
    
    @Autowired
    private ProductAttributeService productAttributeService;
    
    @GetMapping
    public String attributeReview(@RequestParam(defaultValue = "0") int productIndex,
                                 Model model,
                                 RedirectAttributes redirectAttributes) {
        
        // 속성 검수 대기 제품 조회 (첫 번째 페이지만)
        Page<Product> productsPage = productService.getAttributeReviewPendingProducts(0, 1000);
        List<Product> products = productsPage.getContent();
        
        if (products.isEmpty()) {
            redirectAttributes.addFlashAttribute("completionMessage", "모든 검토를 완료했습니다!");
            return "redirect:/dashboard";
        }
        
        if (productIndex >= products.size()) {
            redirectAttributes.addFlashAttribute("completionMessage", "모든 검토를 완료했습니다!");
            return "redirect:/dashboard";
        }
        
        Product currentProduct = products.get(productIndex);
        
        // 현재 제품의 속성들 조회
        List<ProductAttribute> attributes = productAttributeService.getProductAttributes(currentProduct.getId());
        
        // 속성이 없으면 샘플 속성들 생성
        if (attributes.isEmpty()) {
            createSampleAttributes(currentProduct.getId());
            attributes = productAttributeService.getProductAttributes(currentProduct.getId());
        }
        
        model.addAttribute("currentProduct", currentProduct);
        model.addAttribute("attributes", attributes);
        model.addAttribute("currentProductIndex", productIndex + 1);
        model.addAttribute("totalProducts", products.size());
        model.addAttribute("progressPercentage", (double)(productIndex + 1) / products.size() * 100);
        
        return "attribute-review";
    }
    
    @PostMapping("/save")
    public String saveAttributeReview(@RequestParam int productIndex,
                                    @RequestParam Long[] attributeIds,
                                    @RequestParam String[] selectedValues,
                                    RedirectAttributes redirectAttributes) {
        try {
            // 속성 선택 사항 저장
            for (int i = 0; i < attributeIds.length; i++) {
                productAttributeService.selectAttributeValue(attributeIds[i], selectedValues[i]);
            }
            
            // 현재 제품의 속성 검수 완료 처리
            Page<Product> productsPage = productService.getAttributeReviewPendingProducts(0, 1000);
            List<Product> products = productsPage.getContent();
            
            if (!products.isEmpty() && productIndex < products.size()) {
                Product currentProduct = products.get(productIndex);
                productService.completeAttributeReview(currentProduct.getId());
            }
            
            // 다음 제품으로 이동
            int nextProductIndex = productIndex + 1;
            
            // 다음 제품이 있는지 확인
            Page<Product> nextProductsPage = productService.getAttributeReviewPendingProducts(0, 1000);
            List<Product> nextProducts = nextProductsPage.getContent();
            
            if (nextProductIndex >= nextProducts.size()) {
                redirectAttributes.addFlashAttribute("completionMessage", "모든 검토를 완료했습니다!");
                return "redirect:/dashboard";
            } else {
                return "redirect:/attribute?productIndex=" + nextProductIndex;
            }
            
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "저장 중 오류가 발생했습니다.");
            return "redirect:/attribute?productIndex=" + productIndex;
        }
    }
    
    // 샘플 속성 생성 (실제 환경에서는 AI가 생성)
    private void createSampleAttributes(Long productId) {
        productAttributeService.addAttributeToProduct(productId, "브랜드", "CJ제일제당", "CJ", 95);
        productAttributeService.addAttributeToProduct(productId, "용량", "210g", "200g", 88);
        productAttributeService.addAttributeToProduct(productId, "원산지", "국내산", "한국", 92);
        productAttributeService.addAttributeToProduct(productId, "보관방법", "냉장보관", "냉장", 85);
    }
}
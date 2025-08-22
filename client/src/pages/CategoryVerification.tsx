import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCompanyName } from "@/lib/groupCode";

// API 함수 - 카테고리 검증이 필요한 제품들만 가져오기
const fetchProducts = async () => {
  const response = await fetch('/api/products/pending-categories');
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
};

export default function CategoryVerification() {
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [modifiedCategories, setModifiedCategories] = useState<Set<number>>(new Set());
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [categorySelections, setCategorySelections] = useState<{[key: string]: string}>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // React Query로 실제 데이터 가져오기
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  // 검색 필터링 로직
  const searchFilteredProducts = useMemo(() => {
    if (!products || !searchQuery.trim()) {
      return products || [];
    }
    
    const query = searchQuery.toLowerCase().trim();
    const matchedProducts = products.filter((product: any) =>
      product.productName.toLowerCase().includes(query)
    );
    const unmatchedProducts = products.filter((product: any) =>
      !product.productName.toLowerCase().includes(query)
    );
    
    // 매칭된 상품을 상단에, 나머지를 하단에 배치
    return [...matchedProducts, ...unmatchedProducts];
  }, [searchQuery, products]);

  const itemsPerPage = 20;
  const totalItems = searchFilteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const completedItems = (currentPage - 1) * itemsPerPage;
  const remainingItems = totalItems - completedItems;
  const progressPercentage = (completedItems / totalItems) * 100;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const filteredProducts = searchFilteredProducts.slice(startIndex, endIndex);

  // AI 추천 카테고리 배열 파싱 함수
  const parseAICategories = (aiSuggestedCategory: string): string[] => {
    try {
      // 문자열에서 배열 형태를 파싱
      if (aiSuggestedCategory.startsWith('[') && aiSuggestedCategory.endsWith(']')) {
        // Remove brackets and split by quotes and commas
        const categoriesStr = aiSuggestedCategory.slice(1, -1);
        const categories = categoriesStr.split(/['"],\s*['"]?/)
          .map(cat => {
            // HTML 엔티티 디코딩 및 정리
            let cleaned = cat.replace(/^['"]|['"]$/g, '').trim();
            // HTML 엔티티 디코딩
            cleaned = cleaned.replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
            return cleaned;
          })
          .filter(cat => cat.length > 0);
        return categories;
      }
      // 단일 값인 경우에도 HTML 엔티티 디코딩
      const decoded = aiSuggestedCategory.replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
      return [decoded];
    } catch (error) {
      console.error('Error parsing AI categories:', error);
      return [aiSuggestedCategory];
    }
  };

  // 페이지가 변경되거나 검색 결과가 변경될 때 기본값 설정
  useEffect(() => {
    // 모든 아이템을 기본 선택
    const allIndices = filteredProducts.map((_: any, index: number) => index);
    setSelectedItems(new Set(allIndices));
    setSelectAll(true);
    
    // final_category가 있으면 그것을, 없으면 AI 추천 카테고리의 첫 번째 옵션을 기본값으로 설정
    const defaultSelections: {[key: string]: string} = {};
    filteredProducts.forEach((product: any) => {
      if (product.finalCategory && product.finalCategory.trim() !== '') {
        // final_category가 있으면 그것을 사용
        defaultSelections[product.productCode] = product.finalCategory;
      } else {
        // final_category가 없으면 AI 추천 카테고리의 첫 번째 옵션을 사용
        const aiCategories = parseAICategories(product.aiSuggestedCategory);
        defaultSelections[product.productCode] = aiCategories[0] || product.aiSuggestedCategory;
      }
    });
    setCategorySelections(defaultSelections);
    setModifiedCategories(new Set());
  }, [currentPage, filteredProducts.length]);

  // 검색어 변경 시 첫 페이지로 이동
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    setSelectAll(selectedItems.size === filteredProducts.length && filteredProducts.length > 0);
  }, [selectedItems.size, filteredProducts.length]);

  // 로딩 및 에러 처리
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-500">데이터를 불러오는 중...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-500">데이터를 불러오는데 실패했습니다.</div>
      </div>
    );
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(filteredProducts.map((_: any, index: number) => index)));
    }
    setSelectAll(!selectAll);
  };

  const handleItemSelect = (index: number, checked: boolean) => {
    const newSelected = new Set(selectedItems);
    if (checked) {
      newSelected.add(index);
    } else {
      newSelected.delete(index);
    }
    setSelectedItems(newSelected);
  };

  const handleCategoryChange = (productCode: string, value: string) => {
    const newSelections = { ...categorySelections };
    newSelections[productCode] = value;
    setCategorySelections(newSelections);
    
    const newModified = new Set(modifiedCategories);
    // productCode를 기반으로 원본 인덱스 찾기
    const originalIndex = products?.findIndex((p: any) => p.productCode === productCode) ?? -1;
    if (originalIndex !== -1) {
      newModified.add(originalIndex);
    }
    setModifiedCategories(newModified);
  };

  const handleCancel = () => {
    setShowCancelModal(true);
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    setLocation("/");
  };

  const handleContinue = () => {
    setShowCancelModal(false);
  };

  const handleSaveAndNext = async () => {
    try {
      // 현재 페이지의 제품들에 대해 선택된 카테고리 저장
      const updatePromises = filteredProducts.map(async (product: any) => {
        const selectedCategory = categorySelections[product.productCode];
        if (selectedCategory && selectedCategory !== product.finalCategory) {
          // 선택된 카테고리가 있고 현재 final_category와 다르면 업데이트
          const response = await fetch(`/api/products/${product.id}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              finalCategory: selectedCategory,
              categoryStatus: 'verified' // 검수 완료 상태로 변경
            }),
          });
          
          if (!response.ok) {
            throw new Error(`Failed to update product ${product.id}`);
          }
          
          return response.json();
        }
        return null;
      });

      await Promise.all(updatePromises);
      
      toast({
        title: "저장 완료",
        description: `페이지 ${currentPage} 검토가 저장되었습니다.`,
      });
      
      // 대시보드 데이터 무효화 (실시간 업데이트를 위해)
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      
      // 다음 페이지로 이동
      if (currentPage < totalPages) {
        setCurrentPage(currentPage + 1);
        // 페이지 상단으로 부드럽게 스크롤
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // 모든 검토 완료 시
        toast({
          title: "검토 완료",
          description: "모든 검토를 완료했습니다!",
        });
        setLocation("/");
      }
    } catch (error) {
      console.error('Save error:', error);
      toast({
        title: "저장 실패",
        description: "저장 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="font-pretendard max-w-full px-4">
      {/* Header Section */}
      <div className="mb-6" style={{ marginTop: '12px' }}>
        <div className="mb-4" style={{ marginBottom: '16px' }}>
          <h2 className="text-2xl font-bold text-slate-900">Category Review</h2>
        </div>
        
        {/* Progress Section with Search */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm font-medium text-slate-700">
            <span>
              검토 진행 현황 : <span className="text-[#009BFA] font-bold">{completedItems}</span> / {completedItems + remainingItems}
            </span>
            <span className="text-gray-400">|</span>
            <div className="flex items-center space-x-2">
              <span>진행률 : <span className="text-[#009BFA] font-bold">{progressPercentage.toFixed(0)}%</span></span>
              <div className="w-20 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#009BFA] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          {/* Search Input - Right aligned */}
          <div className="relative w-80">
            <Input
              type="text"
              placeholder="상품명을 검색해보세요"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-4 pr-10 py-2 w-full border-gray-300 focus:border-[#009BFA] focus:ring-[#009BFA] font-pretendard"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <Card className="max-w-full">
        <div className="overflow-hidden">
          <table className="w-full divide-y divide-gray-200" style={{ tableLayout: 'fixed' }}>
            <thead className="bg-[#E3EDFB]">
              <tr>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '4%' }}>
                  no
                </th>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '8%' }}>
                  그룹사
                </th>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '12%' }}>
                  상품코드
                </th>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '10%' }}>
                  판매코드
                </th>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '22%' }}>
                  상품명
                </th>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '20%' }}>
                  원본분류
                </th>
                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '20%' }}>
                  AI추천분류
                </th>
                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider" style={{ width: '4%' }}>
                  <div className="flex justify-center">
                    <div className="relative">
                      <div 
                        onClick={handleSelectAll}
                        className={cn(
                          "w-5 h-5 rounded-full border-2 cursor-pointer transition-all duration-200 flex items-center justify-center",
                          selectAll 
                            ? "bg-[#009BFA] border-[#009BFA]" 
                            : "bg-white border-[#D9D9D9] hover:bg-gray-50"
                        )}
                      >
                        {selectAll && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product: any, index: number) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-2 py-3 text-sm text-gray-900 text-center">
                    {index + 1}
                  </td>
                  <td className="px-2 py-3 text-sm text-gray-900 truncate">
                    {getCompanyName(product.groupCode)}
                  </td>
                  <td className="px-2 py-3 text-sm text-gray-900 truncate" title={product.productCode}>
                    {product.productCode}
                  </td>
                  <td className="px-2 py-3 text-sm text-gray-900 truncate" title={product.saleCode}>
                    {product.saleCode}
                  </td>
                  <td className="px-2 py-3 text-sm text-gray-900 truncate" title={product.productName}>
                    {product.productName}
                  </td>
                  <td className="px-2 py-3 text-sm text-gray-500 truncate" title={product.originalCategory}>
                    {product.originalCategory}
                  </td>
                  <td className="px-2 py-3 overflow-hidden">
                    <Select
                      value={categorySelections[product.productCode] || 
                             (product.finalCategory && product.finalCategory.trim() !== '' 
                               ? product.finalCategory 
                               : parseAICategories(product.aiSuggestedCategory)[0]) || ''}
                      onValueChange={(value) => handleCategoryChange(product.productCode, value)}
                    >
                      <SelectTrigger className="text-xs border border-gray-300 rounded-md bg-white hover:bg-gray-50 transition-colors w-full h-8">
                        <SelectValue placeholder="선택" className="truncate" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 overflow-y-auto w-96">
                        {/* AI 추천 카테고리들 */}
                        <div className="bg-blue-50 border-b border-blue-200 px-2 py-1">
                          <span className="text-xs font-semibold text-[#009BFA]">AI 추천 분류</span>
                        </div>
                        {parseAICategories(product.aiSuggestedCategory).map((category, idx) => (
                          <SelectItem 
                            key={`ai-${idx}`}
                            value={category} 
                            className={cn(
                              "cursor-pointer hover:bg-blue-50 py-2 text-sm",
                              idx === 0 ? "bg-blue-50 border-l-4 border-l-[#009BFA] font-medium text-[#009BFA]" : "ml-4"
                            )}
                          >
                            {category}
                          </SelectItem>
                        ))}
                        
                        {/* 구분선 */}
                        <div className="border-t border-gray-200 my-1"></div>
                        
                        {/* 기타 옵션들 */}
                        <div className="bg-gray-50 border-b border-gray-200 px-2 py-1">
                          <span className="text-xs font-semibold text-gray-600">기타 분류</span>
                        </div>
                        <SelectItem 
                          value={product.originalCategory} 
                          className="cursor-pointer hover:bg-gray-50 py-2 whitespace-nowrap overflow-hidden"
                        >
                          {product.originalCategory}
                        </SelectItem>
                        <SelectItem 
                          value="직접입력" 
                          className="cursor-pointer hover:bg-gray-50 py-2 whitespace-nowrap overflow-hidden"
                        >
                          직접 입력
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <div className="flex justify-center">
                      <div 
                        onClick={() => handleItemSelect(index, !selectedItems.has(index))}
                        className={cn(
                          "w-5 h-5 rounded-full border-2 cursor-pointer transition-all duration-200 flex items-center justify-center",
                          selectedItems.has(index) 
                            ? "bg-[#009BFA] border-[#009BFA]" 
                            : "bg-white border-[#D9D9D9] hover:bg-gray-50"
                        )}
                      >
                        {selectedItems.has(index) && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        

      </Card>

      {/* Action Buttons - Styled like Attribute Review page */}
      <Card className="mt-8">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div className="text-sm text-[#6B7280]">
              페이지 {currentPage} / {totalPages}
            </div>
            <div className="flex space-x-4">
              <Button 
                variant="ghost" 
                onClick={handleCancel}
                className="text-slate-500 hover:text-slate-700"
              >
                취소
              </Button>
              <Button 
                onClick={handleSaveAndNext}
                style={{ backgroundColor: '#009BFA' }} 
                className="hover:opacity-90 text-white"
              >
                검토 저장 및 다음 →
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cancel Confirmation Modal */}
      <Dialog open={showCancelModal} onOpenChange={setShowCancelModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              검토를 중단하시겠습니까?
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600 mt-2">
              지금까지 진행한 작업이 저장되지 않을 수 있습니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={handleContinue}
              className="text-gray-700 border-gray-300 hover:bg-gray-50"
            >
              아니오, 계속 할게요.
            </Button>
            <Button
              onClick={handleConfirmCancel}
              className="bg-[#009BFA] hover:bg-blue-600 text-white"
            >
              네, 그만할게요.
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

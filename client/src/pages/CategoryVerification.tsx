import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Search } from "lucide-react";
import { sampleProducts } from "@/lib/sampleData";
import { cn } from "@/lib/utils";


export default function CategoryVerification() {
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [modifiedCategories, setModifiedCategories] = useState<Set<number>>(new Set());
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [categorySelections, setCategorySelections] = useState<{[key: number]: string}>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // 검색 필터링 로직
  const searchFilteredProducts = useMemo(() => {
    if (!searchQuery.trim()) {
      return sampleProducts;
    }
    
    const query = searchQuery.toLowerCase().trim();
    const matchedProducts = sampleProducts.filter(product =>
      product.productName.toLowerCase().includes(query)
    );
    const unmatchedProducts = sampleProducts.filter(product =>
      !product.productName.toLowerCase().includes(query)
    );
    
    // 매칭된 상품을 상단에, 나머지를 하단에 배치
    return [...matchedProducts, ...unmatchedProducts];
  }, [searchQuery]);

  const itemsPerPage = 20;
  const totalItems = searchFilteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const completedItems = (currentPage - 1) * itemsPerPage;
  const remainingItems = totalItems - completedItems;
  const progressPercentage = (completedItems / totalItems) * 100;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const filteredProducts = searchFilteredProducts.slice(startIndex, endIndex);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(filteredProducts.map((_, index) => index)));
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

  const handleCategoryChange = (index: number, value: string) => {
    const newSelections = { ...categorySelections };
    newSelections[index] = value;
    setCategorySelections(newSelections);
    
    const newModified = new Set(modifiedCategories);
    newModified.add(index);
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

  const handleSaveAndNext = () => {
    // 검토 저장 로직 (API 호출 등)
    toast({
      title: "저장 완료",
      description: `페이지 ${currentPage} 검토가 저장되었습니다.`,
    });
    
    // 다음 페이지로 이동
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      // 페이지 상단으로 부드럽게 스크롤
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      toast({
        title: "완료",
        description: "모든 페이지 검토가 완료되었습니다.",
      });
    }
  };

  // 페이지가 변경되거나 검색 결과가 변경될 때 기본값 설정
  useEffect(() => {
    // 모든 아이템을 기본 선택
    const allIndices = filteredProducts.map((_, index) => index);
    setSelectedItems(new Set(allIndices));
    setSelectAll(true);
    
    // AI 추천 카테고리를 기본값으로 설정
    const defaultSelections: {[key: number]: string} = {};
    filteredProducts.forEach((product, index) => {
      defaultSelections[index] = product.aiSuggestedCategory;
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

  return (
    <div className="font-pretendard">
      {/* Header Section */}
      <div className="mb-6" style={{ marginTop: '24px' }}>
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
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[#E3EDFB]">
              <tr>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-16">
                  no
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-24 whitespace-nowrap">
                  그룹사 분류
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-28 whitespace-nowrap">
                  상품 코드
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-32 whitespace-nowrap">
                  판매 상품 코드
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-48 whitespace-nowrap">
                  상품명
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-56 whitespace-nowrap">
                  원본 카테고리 분류
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-56 whitespace-nowrap">
                  AI 추천 분류
                </th>
                <th className="px-4 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider w-20">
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
              {filteredProducts.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.groupCode}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.productCode}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.saleCode}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {product.productName}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {product.originalCategory}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Select
                      value={categorySelections[index] || product.aiSuggestedCategory}
                      onValueChange={(value) => handleCategoryChange(index, value)}
                    >
                      <SelectTrigger className="text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 transition-colors">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        <SelectItem 
                          value={product.aiSuggestedCategory} 
                          className="cursor-pointer hover:bg-blue-50 py-2 bg-blue-50 border-l-4 border-l-[#009BFA] font-medium text-[#009BFA]"
                        >
                          <span className="flex items-center">
                            <span className="w-2 h-2 bg-[#009BFA] rounded-full mr-2"></span>
                            {product.aiSuggestedCategory}
                          </span>
                        </SelectItem>
                        <SelectItem value={product.originalCategory} className="cursor-pointer hover:bg-gray-50 py-2">
                          {product.originalCategory}
                        </SelectItem>
                        <SelectItem value="생활용품" className="cursor-pointer hover:bg-gray-50 py-2">
                          생활용품
                        </SelectItem>
                        <SelectItem value="전자제품" className="cursor-pointer hover:bg-gray-50 py-2">
                          전자제품
                        </SelectItem>
                        <SelectItem value="의류" className="cursor-pointer hover:bg-gray-50 py-2">
                          의류
                        </SelectItem>
                        <SelectItem value="기타" className="cursor-pointer hover:bg-gray-50 py-2">
                          기타
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-center">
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
        
        {/* Footer - Pagination and Action Buttons */}
        <div className="flex justify-between items-center p-4 border-t border-gray-200 bg-white">
          <div className="text-sm text-[#6B7280]">
            페이지 {currentPage} / {totalPages}
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={handleCancel}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#009BFA] transition-colors"
            >
              취소
            </button>
            <button 
              onClick={handleSaveAndNext}
              className="px-4 py-2 text-sm font-medium text-white bg-[#009BFA] border border-transparent rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#009BFA] transition-colors"
            >
              검토 저장 및 다음 →
            </button>
          </div>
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

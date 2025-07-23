import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { sampleProducts } from "@/lib/sampleData";
import { cn } from "@/lib/utils";


export default function CategoryVerification() {
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [modifiedCategories, setModifiedCategories] = useState<Set<number>>(new Set());

  const totalItems = 100;
  const completedItems = 100;
  const remainingItems = 999;
  const progressPercentage = (completedItems / (completedItems + remainingItems)) * 100;

  const filteredProducts = sampleProducts;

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
    const newModified = new Set(modifiedCategories);
    newModified.add(index);
    setModifiedCategories(newModified);
  };

  useEffect(() => {
    setSelectAll(selectedItems.size === filteredProducts.length && filteredProducts.length > 0);
  }, [selectedItems.size, filteredProducts.length]);

  return (
    <div>
      {/* Data Section with Progress */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">카테고리 분류 검토</h2>
        
        <div className="flex items-center space-x-6 mb-3">
          <span className="text-base font-medium text-slate-700">
            검토 대기: <span className="text-[#009BFA] font-bold">{remainingItems}</span>개
          </span>
          <span className="text-base font-medium text-slate-700">
            완료: <span className="text-green-600 font-bold">{completedItems}</span>개 
            <span className="text-sm text-gray-500 ml-1">(25.01.23 기준)</span>
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <Progress value={progressPercentage} className="flex-1 h-2" />
          <span className="text-sm font-medium text-slate-700 min-w-max">
            {progressPercentage.toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Data Table */}
      <Card>
        <div className="overflow-x-auto max-h-96">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                  no
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                  그룹사 구분
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  상품 코드
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  판매 상품 코드
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  제품명
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  원본 카테고리 분류
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  AI 추천 분류
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                    className="rounded-md"
                  />
                  <span className="block text-xs mt-1">전체 선택</span>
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
                      defaultValue={product.aiSuggestedCategory}
                      onValueChange={(value) => handleCategoryChange(index, value)}
                    >
                      <SelectTrigger
                        className={cn(
                          "text-sm border rounded-md shadow-sm",
                          !modifiedCategories.has(index) ? "bg-[#E3EDFB] border-blue-200" : "bg-white"
                        )}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={product.aiSuggestedCategory} className="relative">
                          <div className="flex items-center">
                            {!modifiedCategories.has(index) && (
                              <div className="w-2 h-2 bg-[#009BFA] rounded-full mr-2"></div>
                            )}
                            <span className={cn(!modifiedCategories.has(index) && "font-semibold")}>
                              {product.aiSuggestedCategory}
                            </span>
                          </div>
                        </SelectItem>
                        <SelectItem value={product.originalCategory}>
                          {product.originalCategory}
                        </SelectItem>
                        <SelectItem value="생활용품">생활용품</SelectItem>
                        <SelectItem value="전자제품">전자제품</SelectItem>
                        <SelectItem value="의류">의류</SelectItem>
                        <SelectItem value="기타">기타</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    <Checkbox
                      checked={selectedItems.has(index)}
                      onCheckedChange={(checked) => handleItemSelect(index, checked as boolean)}
                      className="rounded-md shadow-sm hover:shadow-md transition-shadow"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

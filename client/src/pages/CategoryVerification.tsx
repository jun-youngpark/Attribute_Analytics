import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Search, Filter, CheckSquare } from "lucide-react";
import { sampleProducts } from "@/lib/sampleData";
import { cn } from "@/lib/utils";
import ElfiCharacter from "@/components/ElfiCharacter";
import { ElfiInfo, ElfiSuccess, ElfiWarning } from "@/components/ElfiIcons";

export default function CategoryVerification() {
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [modifiedCategories, setModifiedCategories] = useState<Set<number>>(new Set());

  const totalItems = 100;
  const completedItems = 100;
  const remainingItems = 999;
  const progressPercentage = (completedItems / (completedItems + remainingItems)) * 100;

  const filteredProducts = sampleProducts.filter(product =>
    product.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900">카테고리 검증</h2>
        <p className="text-slate-600">AI가 추천한 제품 카테고리를 검토하고 수정하세요</p>
      </div>

      {/* Progress Tracker */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <ElfiInfo size={20} />
              <span className="text-sm font-medium text-gray-700">
                배치: <span className="text-blue-600 font-bold">{totalItems}</span>개 항목
              </span>
              <span className="text-sm font-medium text-gray-700 flex items-center space-x-1">
                <ElfiSuccess size={16} />
                <span>완료: <span className="text-green-600 font-bold">{completedItems}</span>개</span>
              </span>
              <span className="text-sm font-medium text-gray-700 flex items-center space-x-1">
                <ElfiWarning size={16} />
                <span>남은 항목: <span className="text-orange-600 font-bold">{remainingItems}</span>개</span>
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Progress value={progressPercentage} className="w-48 h-2" />
              <span className="text-sm font-medium text-gray-700">
                {progressPercentage.toFixed(0)}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Actions */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="제품명으로 검색..."
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                <Filter className="mr-1 h-4 w-4" />
                필터
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                onClick={handleSelectAll}
                className="text-blue-600 hover:text-blue-700"
              >
                <CheckSquare className="mr-1 h-4 w-4" />
                전체 선택
              </Button>
              <Button
                disabled={selectedItems.size === 0}
                className="lpoint-primary-bg hover:bg-[#0080D1] disabled:bg-slate-300 text-white"
              >
                선택 항목 승인
              </Button>
              <Button variant="secondary" className="bg-slate-200 hover:bg-slate-300 text-slate-700">
                종료
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <div className="overflow-x-auto max-h-96">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                  번호
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                  회사
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  제품코드
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  판매코드
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  제품명
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  원본 카테고리
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  AI 추천 카테고리
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Checkbox
                      checked={selectedItems.has(index)}
                      onCheckedChange={(checked) => handleItemSelect(index, checked as boolean)}
                    />
                  </td>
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
                          "text-sm",
                          modifiedCategories.has(index) && "category-select-modified"
                        )}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={product.aiSuggestedCategory}>
                          {product.aiSuggestedCategory}
                        </SelectItem>
                        <SelectItem value={product.originalCategory}>
                          {product.originalCategory}
                        </SelectItem>
                        <SelectItem value="기타">기타</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 검증 완료 시 ELFI 캐릭터 */}
      {selectedItems.size > 0 && (
        <Card className="mt-6 bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  {selectedItems.size}개 항목이 선택되었습니다
                </h3>
                <p className="text-slate-600">
                  선택된 항목의 카테고리 검증을 완료하시겠습니까?
                </p>
                <div className="mt-4 space-x-3">
                  <Button className="lpoint-primary-bg hover:bg-[#0080D1] text-white">
                    일괄 승인
                  </Button>
                  <Button variant="outline" className="border-[#009BFA] lpoint-primary-text hover:lpoint-secondary-bg">
                    개별 검토
                  </Button>
                </div>
              </div>
              <ElfiCharacter 
                message="선택하신 항목들을 검증해드릴게요!" 
                type="working"
                size="md"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* 빈 상태일 때 ELFI 캐릭터 */}
      {filteredProducts.length === 0 && (
        <Card className="mt-6">
          <CardContent className="p-12 text-center">
            <ElfiCharacter 
              message="검색 결과가 없습니다. 다른 검색어를 시도해보세요!" 
              type="empty"
              size="lg"
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}

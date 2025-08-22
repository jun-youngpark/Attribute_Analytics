import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCompanyName } from "@/lib/groupCode";

interface AttributeOption {
  id: string;
  label: string;
  value: string;
  confidence?: number;
  type: "ai" | "db";
}

interface ProductAttribute {
  name: string;
  options: AttributeOption[];
  selectedValue: string;
}

// API 함수 - pending 상태의 속성이 있는 제품들만 가져오기
const fetchProductsWithPendingAttributes = async () => {
  const response = await fetch('/api/products/pending-attributes');
  if (!response.ok) {
    throw new Error('Failed to fetch products with pending attributes');
  }
  return response.json();
};

const fetchProductAttributes = async (productId: number) => {
  const response = await fetch(`/api/products/${productId}/attributes`);
  if (!response.ok) {
    throw new Error('Failed to fetch product attributes');
  }
  return response.json();
};

export default function AttributeVerification() {
  const [, setLocation] = useLocation();
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [attributes, setAttributes] = useState<ProductAttribute[]>([]);
  const [customInputs, setCustomInputs] = useState<{[key: string]: string}>({});
  const queryClient = useQueryClient();

  // React Query로 pending 속성이 있는 제품들만 가져오기
  const { data: productsWithPendingAttributes, isLoading: productsLoading } = useQuery({
    queryKey: ['products-pending-attributes'],
    queryFn: fetchProductsWithPendingAttributes,
  });

  // ID 순으로 정렬 (낮은 순부터)
  const pendingProducts = productsWithPendingAttributes
    ?.sort((a: any, b: any) => a.id - b.id) || [];

  const currentProduct = pendingProducts[currentProductIndex];
  const totalProducts = pendingProducts.length;
  const progressPercentage = totalProducts > 0 ? ((currentProductIndex + 1) / totalProducts) * 100 : 0;

  // 현재 제품의 속성 데이터 가져오기
  const { data: productAttributes, isLoading: attributesLoading } = useQuery({
    queryKey: ['product-attributes', currentProduct?.id],
    queryFn: () => fetchProductAttributes(currentProduct?.id),
    enabled: !!currentProduct?.id,
  });

  // product_attributes 데이터를 UI 형식으로 변환
  const convertApiDataToAttributes = (apiData: any[]): ProductAttribute[] => {
    if (!apiData || apiData.length === 0) return [];
    
    return apiData
      .filter((attr: any) => attr.status === 'pending') // pending 상태만 필터링
      .map((attr: any) => ({
        name: attr.attributeName,
        selectedValue: attr.selectedValue || (attr.aiRecommendedValue ? "ai-recommended" : "custom-input"),
        options: [
          ...(attr.aiRecommendedValue ? [{
            id: "ai-recommended",
            label: "AI 추천값",
            value: attr.aiRecommendedValue,
            confidence: attr.confidence || 85,
            type: "ai" as const,
          }] : []),
          ...(attr.dbExistingValue ? [{
            id: "db-existing",
            label: "기존 DB 값",
            value: attr.dbExistingValue,
            type: "db" as const,
          }] : []),
          {
            id: "custom-input",
            label: "직접 입력",
            value: "",
            type: "db" as const,
          }
        ],
      }));
  };

  // API 데이터가 로드되면 attributes 업데이트
  useEffect(() => {
    if (productAttributes) {
      const newAttributes = convertApiDataToAttributes(productAttributes);
      setAttributes(newAttributes);
      setCustomInputs({}); // 커스텀 입력값도 초기화
    }
  }, [productAttributes]);

  // 로딩 처리
  if (productsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-500">데이터를 불러오는 중...</div>
      </div>
    );
  }

  // 속성 리뷰가 필요한 제품이 없는 경우
  if (pendingProducts.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 flex-col space-y-4">
        <div className="text-lg text-gray-500">속성 리뷰가 필요한 제품이 없습니다.</div>
        <div className="text-sm text-gray-400">모든 제품의 속성 검토가 완료되었습니다.</div>
        <Button onClick={() => setLocation("/")} variant="outline">
          대시보드로 돌아가기
        </Button>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-500">제품 데이터가 없습니다.</div>
      </div>
    );
  }

  // 속성 데이터 로딩 중
  if (attributesLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-500">속성 데이터를 불러오는 중...</div>
      </div>
    );
  }

  // pending 상태의 속성이 없는 경우  
  const pendingAttributes = productAttributes?.filter((attr: any) => attr.status === 'pending') || [];
  if (productAttributes && pendingAttributes.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 flex-col space-y-4">
        <div className="text-lg text-gray-500">검토할 속성이 없습니다.</div>
        <div className="text-sm text-gray-400">모든 속성이 이미 검토 완료되었습니다.</div>
        <Button onClick={() => setLocation("/")} variant="outline">
          대시보드로 돌아가기
        </Button>
      </div>
    );
  }

  const productInfo = {
    name: currentProduct.productName,
    code: currentProduct.productCode,
    company: getCompanyName(currentProduct.groupCode),
    category: currentProduct.finalCategory || "카테고리 미확정",
  };

  const handleAttributeChange = (attributeIndex: number, value: string) => {
    const newAttributes = [...attributes];
    newAttributes[attributeIndex].selectedValue = value;
    setAttributes(newAttributes);
  };

  const handleCustomInputChange = (attributeName: string, value: string) => {
    setCustomInputs(prev => ({
      ...prev,
      [attributeName]: value
    }));
  };

  const handleSaveAndNext = async () => {
    try {
      // 현재 제품의 속성들을 서버에 저장
      console.log('💾 Saving attributes for product:', currentProduct.id);
      
      // API 형식에 맞게 데이터 변환
      const attributesToSave = attributes.map((attr) => {
        const selectedOption = attr.options.find(opt => opt.id === attr.selectedValue);
        const finalValue = attr.selectedValue === "custom-input" 
          ? customInputs[attr.name] || ""
          : selectedOption?.value || "";
          
        return {
          attributeName: attr.name,
          selectedValue: finalValue,
          aiRecommendedValue: attr.options.find(opt => opt.type === "ai")?.value || "",
          dbExistingValue: attr.options.find(opt => opt.type === "db" && opt.id !== "custom-input")?.value || null,
          confidence: selectedOption?.confidence || 0,
          status: 'verified'
        };
      });
      
      console.log('📤 Sending attributes:', attributesToSave);
      
      const response = await fetch(`/api/products/${currentProduct.id}/attributes/batch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          attributes: attributesToSave
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save attributes');
      }
      
      console.log('✅ Attributes saved successfully');
      
      // 대시보드 데이터 무효화 (실시간 업데이트를 위해)
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      queryClient.invalidateQueries({ queryKey: ['products-pending-attributes'] });
      
      // 스크롤을 상단으로 이동
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // 마지막 제품인지 확인
      if (currentProductIndex >= totalProducts - 1) {
        // 모든 속성 리뷰 완료
        alert("속성 검토를 완료했습니다!");
        setLocation("/");
      } else {
        // 다음 제품으로 이동
        setCurrentProductIndex(prev => prev + 1);
      }
    } catch (error) {
      console.error('❌ Error saving attributes:', error);
      alert("속성 저장 중 오류가 발생했습니다. 다시 시도해주세요.");
    }
  };

  const handleCancel = () => {
    setLocation("/");
  };

  return (
    <div className="font-pretendard">
      <div className="mb-6" style={{ marginTop: '12px', marginBottom: '16px' }}>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Attribute Review</h2>
          
          {/* Compact Progress Block */}
          <div className="flex items-center space-x-4 text-sm font-medium text-gray-700">
            <span>
              현재 제품: <span className="text-[#009BFA] font-bold">{currentProductIndex + 1}</span> / <span className="text-gray-600">{totalProducts}</span>
            </span>
            <span className="text-gray-400">|</span>
            <span>
              진행률: <span className="text-green-600 font-bold">{progressPercentage.toFixed(0)}%</span>
            </span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">제품 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-slate-600">제품명</label>
              <p className="font-medium text-slate-900 text-sm">{productInfo.name}</p>
            </div>
            <div>
              <label className="text-xs text-slate-600">제품코드</label>
              <p className="font-medium text-slate-900 text-sm">{productInfo.code}</p>
            </div>
            <div>
              <label className="text-xs text-slate-600">회사</label>
              <p className="font-medium text-slate-900 text-sm">{productInfo.company}</p>
            </div>
            <div>
              <label className="text-xs text-slate-600">카테고리</label>
              <p className={cn(
                "font-medium text-sm",
                currentProduct.finalCategory 
                  ? "text-slate-900" 
                  : "text-orange-600 italic"
              )}>
                {productInfo.category}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attributes */}
      <div className="space-y-4">
        {attributes.map((attribute, attributeIndex) => (
          <Card key={attributeIndex}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{attribute.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={attribute.selectedValue}
                onValueChange={(value) => handleAttributeChange(attributeIndex, value)}
                className="grid grid-cols-2 gap-4"
              >
                {/* AI 추천값 - Left Side */}
                {(() => {
                  const aiOption = attribute.options.find(opt => opt.type === "ai");
                  return (
                    <div className="relative">
                      <RadioGroupItem
                        value={aiOption?.id || ''}
                        id={aiOption?.id}
                        className="sr-only"
                      />
                      <Label
                        htmlFor={aiOption?.id}
                        className={cn(
                          "flex flex-col space-y-1 border-2 rounded-lg p-3 cursor-pointer transition-colors h-20",
                          attribute.selectedValue === aiOption?.id
                            ? "border-[#009BFA] bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className={cn(
                            "text-xs font-medium",
                            attribute.selectedValue === aiOption?.id
                              ? "text-[#009BFA]"
                              : "text-gray-600"
                          )}>
                            AI 추천값
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 flex-1 flex items-center">
                          {aiOption?.value}
                        </p>
                      </Label>
                    </div>
                  );
                })()}

                {/* 직접 입력 - Right Side */}
                <div className="relative">
                  <RadioGroupItem
                    value={`custom-${attribute.name}`}
                    id={`custom-${attribute.name}`}
                    className="sr-only"
                  />
                  <Label
                    htmlFor={`custom-${attribute.name}`}
                    className={cn(
                      "flex flex-col space-y-1 border-2 rounded-lg p-3 cursor-pointer transition-colors h-20",
                      attribute.selectedValue === `custom-${attribute.name}`
                        ? "border-[#009BFA] bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-xs font-medium",
                        attribute.selectedValue === `custom-${attribute.name}`
                          ? "text-[#009BFA]"
                          : "text-gray-600"
                      )}>
                        직접 입력
                      </span>
                    </div>
                    <div className="flex-1 flex items-center">
                      <Input
                        placeholder="직접 입력하세요"
                        value={customInputs[attribute.name] || ''}
                        onChange={(e) => {
                          handleCustomInputChange(attribute.name, e.target.value);
                          handleAttributeChange(attributeIndex, `custom-${attribute.name}`);
                        }}
                        className="text-sm border-0 p-0 h-auto bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                        onClick={() => handleAttributeChange(attributeIndex, `custom-${attribute.name}`)}
                      />
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Buttons */}
      <Card className="mt-8">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div className="text-sm text-[#6B7280]">
              현재 제품: {currentProductIndex + 1} / {totalProducts}
            </div>
            <div className="flex space-x-4">
              <Button 
                variant="ghost" 
                className="text-slate-500 hover:text-slate-700"
                onClick={handleCancel}
              >
                취소
              </Button>
              <Button 
                style={{ backgroundColor: '#009BFA' }} 
                className="hover:opacity-90 text-white flex items-center gap-2"
                onClick={handleSaveAndNext}
              >
                저장 및 다음
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

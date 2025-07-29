import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";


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

export default function AttributeVerification() {
  const [, setLocation] = useLocation();
  const currentProduct = 1;
  const totalProducts = 25;
  const progressPercentage = (currentProduct / totalProducts) * 100;

  const productInfo = {
    name: "프리미엄 유기농 쌀밥",
    code: "P00001",
    company: "CJ",
    category: "냉장식품 > 즉석밥 > 현미밥",
  };

  const [attributes, setAttributes] = useState<ProductAttribute[]>([
    {
      name: "브랜드",
      selectedValue: "ai-brand",
      options: [
        {
          id: "ai-brand",
          label: "AI 추천값",
          value: "CJ제일제당",
          confidence: 95,
          type: "ai",
        },
      ],
    },
    {
      name: "색상",
      selectedValue: "ai-color",
      options: [
        {
          id: "ai-color",
          label: "AI 추천값",
          value: "흰색",
          confidence: 78,
          type: "ai",
        },
      ],
    },
    {
      name: "중량",
      selectedValue: "ai-weight",
      options: [
        {
          id: "ai-weight",
          label: "AI 추천값",
          value: "210g",
          confidence: 92,
          type: "ai",
        },
      ],
    },
  ]);

  const [customInputs, setCustomInputs] = useState<{[key: string]: string}>({});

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

  const handleSaveAndNext = () => {
    // 마지막 제품인지 확인
    if (currentProduct >= totalProducts) {
      // 모든 검토 완료
      alert("모든 검토를 완료했습니다!");
      setLocation("/");
    } else {
      // 다음 제품으로 이동 (실제로는 state를 업데이트하여 다음 제품 데이터 로드)
      // 여기서는 시뮬레이션을 위해 간단히 처리
      console.log("다음 제품으로 이동");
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
              현재 제품: <span className="text-[#009BFA] font-bold">{currentProduct}</span> / <span className="text-gray-600">{totalProducts}</span>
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
              <p className="font-medium text-slate-900 text-sm">{productInfo.category}</p>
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
              현재 제품: {currentProduct} / {totalProducts}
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

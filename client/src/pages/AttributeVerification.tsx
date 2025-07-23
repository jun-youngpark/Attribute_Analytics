import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AIConfidenceTooltip, AttributeComparisonTooltip, ProgressTooltip } from "@/components/HelpTooltip";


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
        {
          id: "db-brand",
          label: "DB 기존값",
          value: "CJ",
          type: "db",
        },
      ],
    },
    {
      name: "색상",
      selectedValue: "db-color",
      options: [
        {
          id: "ai-color",
          label: "AI 추천값",
          value: "흰색",
          confidence: 78,
          type: "ai",
        },
        {
          id: "db-color",
          label: "DB 기존값",
          value: "갈색",
          type: "db",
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
        {
          id: "db-weight",
          label: "DB 기존값",
          value: "200g",
          type: "db",
        },
      ],
    },
  ]);

  const handleAttributeChange = (attributeIndex: number, value: string) => {
    const newAttributes = [...attributes];
    newAttributes[attributeIndex].selectedValue = value;
    setAttributes(newAttributes);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900">Attribute Review</h2>
        <p className="text-slate-600">제품 속성값을 검토하고 올바른 값을 선택하세요</p>
      </div>

      {/* Progress */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <span className="text-sm font-medium text-gray-700">
                현재 제품: <span className="text-[#009BFA] font-bold">{currentProduct}</span> / <span className="text-gray-600">{totalProducts}</span>
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700">
                  진행률: <span className="text-green-600 font-bold">{progressPercentage.toFixed(0)}%</span>
                </span>
                <ProgressTooltip completed={currentProduct - 1} total={totalProducts} />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" className="text-slate-500 hover:text-slate-700">
                이전
              </Button>
              <Button style={{ backgroundColor: '#009BFA' }} className="hover:opacity-90 text-white">
                다음
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Info */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>제품 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm text-slate-600">제품명</label>
              <p className="font-medium text-slate-900">{productInfo.name}</p>
            </div>
            <div>
              <label className="text-sm text-slate-600">제품코드</label>
              <p className="font-medium text-slate-900">{productInfo.code}</p>
            </div>
            <div>
              <label className="text-sm text-slate-600">회사</label>
              <p className="font-medium text-slate-900">{productInfo.company}</p>
            </div>
            <div>
              <label className="text-sm text-slate-600">카테고리</label>
              <p className="font-medium text-slate-900">{productInfo.category}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attributes */}
      <div className="space-y-6">
        {attributes.map((attribute, attributeIndex) => (
          <Card key={attributeIndex}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{attribute.name}</CardTitle>
                <AttributeComparisonTooltip />
              </div>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={attribute.selectedValue}
                onValueChange={(value) => handleAttributeChange(attributeIndex, value)}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {attribute.options.map((option) => (
                  <div key={option.id} className="relative">
                    <Label
                      htmlFor={option.id}
                      className={cn(
                        "flex flex-col space-y-2 border-2 rounded-lg p-4 cursor-pointer transition-colors",
                        attribute.selectedValue === option.id
                          ? option.type === "ai"
                            ? "attribute-card-selected-ai"
                            : "attribute-card-selected-db"
                          : "border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "text-sm font-medium",
                            attribute.selectedValue === option.id
                              ? option.type === "ai"
                                ? "text-blue-700"
                                : "text-green-700"
                              : "text-gray-600"
                          )}
                        >
                          {option.label}
                        </span>
                        <RadioGroupItem value={option.id} id={option.id} />
                      </div>
                      <p className="text-lg font-semibold text-gray-900">{option.value}</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm text-gray-600">
                          {option.confidence ? `신뢰도: ${option.confidence}%` : "기존 데이터"}
                        </p>
                        {option.confidence && (
                          <AIConfidenceTooltip confidence={option.confidence} />
                        )}
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Buttons */}
      <Card className="mt-8">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <Button variant="ghost" className="text-slate-500 hover:text-slate-700">
              <ArrowLeft className="mr-2 h-4 w-4" />
              이전 제품
            </Button>
            <div className="flex space-x-4">
              <Button variant="secondary" className="bg-slate-200 hover:bg-slate-300 text-slate-700">
                저장
              </Button>
              <Button className="bg-red-500 hover:bg-red-600 text-white">
                저장 후 다음
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

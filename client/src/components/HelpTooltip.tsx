import { HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface HelpTooltipProps {
  content: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  side?: "top" | "right" | "bottom" | "left";
}

export function HelpTooltip({ 
  content, 
  className,
  size = "sm",
  side = "right"
}: HelpTooltipProps) {
  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5", 
    lg: "h-6 w-6"
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={cn(
              "inline-flex items-center justify-center rounded-full",
              "text-gray-400 hover:text-gray-600 transition-colors",
              "focus:outline-none focus:ring-2 focus:ring-[#009BFA] focus:ring-offset-1",
              className
            )}
          >
            <HelpCircle className={iconSizes[size]} />
            <span className="sr-only">도움말</span>
          </button>
        </TooltipTrigger>
        <TooltipContent
          side={side}
          className="max-w-xs p-3 text-sm bg-gray-900 text-white border-gray-700"
          sideOffset={8}
        >
          <p className="leading-relaxed">{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// 특정 상황별 툴팁 컴포넌트들
export function AIConfidenceTooltip({ confidence }: { confidence: number }) {
  const getConfidenceDescription = (score: number) => {
    if (score >= 90) return "매우 높은 신뢰도로 정확한 결과입니다.";
    if (score >= 80) return "높은 신뢰도로 대부분 정확한 결과입니다.";
    if (score >= 70) return "보통 신뢰도로 검토가 권장됩니다.";
    return "낮은 신뢰도로 수동 검토가 필요합니다.";
  };

  return (
    <HelpTooltip
      content={`AI 신뢰도: ${confidence}% - ${getConfidenceDescription(confidence)}`}
      size="sm"
    />
  );
}

export function ProgressTooltip({ completed, total }: { completed: number; total: number }) {
  const percentage = Math.round((completed / total) * 100);
  return (
    <HelpTooltip
      content={`진행률: ${completed}개 완료 / 총 ${total}개 (${percentage}%)`}
      size="sm"
    />
  );
}

export function CategorySelectionTooltip() {
  return (
    <HelpTooltip
      content="AI가 제안한 카테고리를 검토하고 필요시 수정하세요. 수정된 항목은 초록색으로 표시됩니다."
      size="sm"
    />
  );
}

export function AttributeComparisonTooltip() {
  return (
    <HelpTooltip
      content="AI 추천값과 DB 기존값을 비교하여 더 정확한 값을 선택하세요. 신뢰도 점수를 참고하시기 바랍니다."
      size="sm"
    />
  );
}
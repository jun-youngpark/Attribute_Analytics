import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, CheckCircle, TrendingUp, ArrowRight, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          AI 제품 데이터 검증 플랫폼
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          제휴사 및 그룹사로부터 받은 제품 데이터를 AI가 분류한 결과를 검토하고 검증하는 내부 도구입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bot className="text-white text-xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">AI 분류</h3>
          <p className="text-gray-600 text-sm">
            AI가 제품을 자동으로 카테고리별로 분류합니다
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-white text-xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">검증 및 승인</h3>
          <p className="text-gray-600 text-sm">
            직원이 AI 추천을 검토하고 수정 후 승인합니다
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center">
          <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="text-white text-xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">진행률 추적</h3>
          <p className="text-gray-600 text-sm">
            실시간으로 검증 진행 상황을 모니터링합니다
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/category">
          <Button className="w-full h-auto bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-6 text-left">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">새 검증 시작</h3>
                <p className="text-blue-100">카테고리 검증부터 시작하세요</p>
              </div>
              <ArrowRight className="text-2xl" />
            </div>
          </Button>
        </Link>

        <Link href="/dashboard">
          <Button 
            variant="outline" 
            className="w-full h-auto bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 rounded-lg p-6 text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">내 작업 확인</h3>
                <p className="text-gray-600">진행 중인 작업을 확인하세요</p>
              </div>
              <BarChart3 className="text-2xl text-gray-400" />
            </div>
          </Button>
        </Link>
      </div>

      <Card className="mt-8 bg-gray-50">
        <CardContent className="p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">검증 프로세스</h4>
          <div className="flex items-center space-x-4 overflow-x-auto">
            <div className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <span className="text-sm text-gray-700">AI 카테고리 추천</span>
            </div>
            <ArrowRight className="text-gray-400 flex-shrink-0" />
            <div className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <span className="text-sm text-gray-700">직원 검토 및 수정</span>
            </div>
            <ArrowRight className="text-gray-400 flex-shrink-0" />
            <div className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <span className="text-sm text-gray-700">속성값 검증</span>
            </div>
            <ArrowRight className="text-gray-400 flex-shrink-0" />
            <div className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                4
              </div>
              <span className="text-sm text-gray-700">완료</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

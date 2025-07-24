import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Package, CheckCircle, Clock, Percent, TrendingUp, Users, FileText, Search, Edit, CheckSquare } from "lucide-react";
import { useLocation } from "wouter";


export default function Dashboard() {
  const [showStartModal, setShowStartModal] = useState(false);
  const [, setLocation] = useLocation();

  // 검수 대상 데이터 상태
  const categoryReviewCount = 700; // 카테고리 검수 대상  
  const attributeReviewCount = 850; // 속성 검수 대상

  const statusCards = [
    {
      title: "전체 제품",
      value: "2,547",
      icon: Package,
      color: "text-slate-700",
      bgColor: "bg-slate-50",
      borderColor: "border-slate-200",
    },
    {
      title: "검증 완료",
      value: "1,847",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      title: "검증 대기",
      value: `${categoryReviewCount + attributeReviewCount}`,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
    {
      title: "완료율",
      value: "72.5%",
      icon: Percent,
      color: "text-[#009BFA]",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
  ];

  const categoryProgress = [
    { name: "생장식품", progress: 85 },
    { name: "주류", progress: 68 },
    { name: "과자", progress: 92 },
    { name: "생활/주방가전", progress: 76 },
    { name: "여성의류", progress: 63 },
  ];

  const groupCompanyStatus = [
    { name: "롯데마트", completed: 1234, total: 1567, percentage: 79 },
    { name: "롯데슈퍼", completed: 892, total: 1156, percentage: 77 },
    { name: "e커머스", completed: 678, total: 945, percentage: 72 },
    { name: "K7", completed: 432, total: 604, percentage: 71 },
  ];

  // 검수 완료 로직 - 2단계와 3단계가 병렬 처리
  const isAllReviewCompleted = categoryReviewCount === 0 && attributeReviewCount === 0;

  // 4단계 프로세스 단계
  const processSteps = [
    {
      step: 1,
      title: "데이터 수집 및 분석",
      icon: FileText,
      status: "completed"
    },
    {
      step: 2,
      title: "카테고리 검수",
      icon: Search,
      status: isAllReviewCompleted ? "completed" : "current"
    },
    {
      step: 3,
      title: "속성 정보 검수",
      icon: Edit,
      status: isAllReviewCompleted ? "completed" : "current"
    },
    {
      step: 4,
      title: "검수 완료",
      icon: CheckSquare,
      status: isAllReviewCompleted ? "completed" : "pending"
    }
  ];

  const handleStartReview = () => {
    setShowStartModal(true);
  };

  const handleCategoryReview = () => {
    setShowStartModal(false);
    setLocation("/category");
  };

  const handleAttributeReview = () => {
    setShowStartModal(false);
    setLocation("/attribute");
  };

  return (
    <div>
      {/* 제목 섹션 */}
      <div className="mb-8" style={{ marginTop: '4px' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Overview</h2>
          </div>
          <div>
            <Button 
              onClick={handleStartReview}
              style={{ backgroundColor: '#009BFA' }} 
              className="hover:opacity-90 text-white px-6 py-2"
            >
              검수 시작
            </Button>
          </div>
        </div>
      </div>

      {/* 4단계 프로세스 스테퍼 UI */}
      <div className="mb-8">
        <div className="bg-gradient-to-br from-[#F9FAFB] to-white rounded-lg border border-slate-200 py-3 px-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-3 text-center">데이터 검수 진행 단계</h3>
          
          {/* 스테퍼 컨테이너 */}
          <div className="relative px-1">
            {/* 연결선 */}
            <div className="absolute top-2.5 left-12 right-12 h-px bg-[#C9CDD2] z-0">
              <div 
                className="h-full bg-[#009BFA] transition-all duration-700 ease-in-out"
                style={{ 
                  width: isAllReviewCompleted ? '100%' : '66.66%' // 2,3단계가 병렬이므로 66.66%까지 진행
                }}
              />
            </div>
            
            {/* 스텝들 */}
            <div className="relative z-10 flex justify-between items-center">
              {processSteps.map((step, index) => (
                <div 
                  key={step.step} 
                  className="flex flex-col items-center cursor-pointer group transition-transform duration-200 hover:scale-105"
                >
                  {/* 단계 아이콘 */}
                  <div className={`relative w-5 h-5 rounded-full flex items-center justify-center mb-1.5 transition-all duration-300 border ${
                    step.status === 'completed' 
                      ? 'bg-[#009BFA] border-[#009BFA] shadow-sm' 
                      : step.status === 'current'
                      ? 'bg-white border-[#009BFA] shadow ring-1 ring-[#009BFA]/30'
                      : 'bg-white border-[#C9CDD2]'
                  }`}>
                    {step.status === 'completed' ? (
                      // ✅ 완료 체크마크
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : step.status === 'current' ? (
                      // 🔵 현재 진행 원형
                      <div className="w-2 h-2 bg-[#009BFA] rounded-full animate-pulse" />
                    ) : (
                      // ⚪️ 대기 빈 원형
                      <div className="w-2 h-2 border border-[#C9CDD2] rounded-full" />
                    )}
                  </div>
                  
                  {/* 단계 정보 */}
                  <div className="text-center">
                    <div className={`text-xs font-medium mb-0.5 transition-colors duration-300 whitespace-nowrap ${
                      step.status === 'completed' || step.status === 'current'
                        ? 'text-[#009BFA]' 
                        : 'text-[#C9CDD2]'
                    }`}>
                      STEP {step.step}
                    </div>
                    <div className={`text-xs font-semibold transition-colors duration-300 whitespace-nowrap ${
                      step.status === 'completed' || step.status === 'current'
                        ? 'text-slate-800' 
                        : 'text-[#C9CDD2]'
                    }`}>
                      {step.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {statusCards.map((card, index) => (
          <Card key={index} className={`${card.borderColor} border-l-4`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{card.title}</p>
                  <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
                </div>
                <div className={`w-14 h-14 ${card.bgColor} rounded-xl flex items-center justify-center`}>
                  <card.icon className={`${card.color} h-7 w-7`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-slate-800 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-[#009BFA]" />
              카테고리별 진행률
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {categoryProgress.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span className="font-medium">{category.name}</span>
                    <span className="font-semibold">{category.progress}%</span>
                  </div>
                  <Progress value={category.progress} className="h-3 overflow-hidden" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-slate-800 flex items-center">
              <Users className="h-5 w-5 mr-2 text-red-500" />
              그룹사 데이터별 작업 현황
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {groupCompanyStatus.map((company, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <p className="font-semibold text-slate-900">{company.name}</p>
                    <p className="text-sm text-slate-600">
                      완료: <span className="font-medium">{company.completed}</span> / 전체: <span className="font-medium">{company.total}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-bold ${company.percentage >= 70 ? 'text-green-600' : 'text-orange-600'}`}>
                      {company.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* L.POINT Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#009BFA] rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">L</span>
                </div>
                <span className="text-xl font-bold text-gray-800">L.POINT</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                롯데그룹의 통합 멤버십 서비스
              </p>
            </div>
            
            <div className="col-span-1">
              <h3 className="font-semibold text-gray-800 mb-3">서비스</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#009BFA]">포인트 적립</a></li>
                <li><a href="#" className="hover:text-[#009BFA]">포인트 사용</a></li>
                <li><a href="#" className="hover:text-[#009BFA]">혜택 안내</a></li>
                <li><a href="#" className="hover:text-[#009BFA]">이벤트</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h3 className="font-semibold text-gray-800 mb-3">고객지원</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#009BFA]">공지사항</a></li>
                <li><a href="#" className="hover:text-[#009BFA]">FAQ</a></li>
                <li><a href="#" className="hover:text-[#009BFA]">1:1 문의</a></li>
                <li><a href="#" className="hover:text-[#009BFA]">개인정보처리방침</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h3 className="font-semibold text-gray-800 mb-3">앱 다운로드</h3>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-600">iOS</span>
                </div>
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-600">AOS</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-xs text-gray-500">
                © 2025 LOTTE Holdings Co., Ltd. All rights reserved.
              </p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="#" className="text-xs text-gray-500 hover:text-[#009BFA]">이용약관</a>
                <a href="#" className="text-xs text-gray-500 hover:text-[#009BFA]">개인정보처리방침</a>
                <a href="#" className="text-xs text-gray-500 hover:text-[#009BFA]">영상정보처리기기 운영방침</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 검수 시작 모달 */}
      <Dialog open={showStartModal} onOpenChange={setShowStartModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-slate-900">
              데이터 검수를 시작하시겠습니까?
            </DialogTitle>
            <DialogDescription className="text-slate-600 mt-2">
              검수할 데이터 유형을 선택해주세요.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            {(categoryReviewCount > 0 || attributeReviewCount > 0) ? (
              <div className="space-y-3">
                <Button
                  onClick={handleCategoryReview}
                  disabled={categoryReviewCount <= 0}
                  className={`w-full justify-start text-left p-4 h-auto ${
                    categoryReviewCount > 0 
                      ? 'bg-[#009BFA] hover:bg-[#0088e0] text-white' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="font-semibold">카테고리 검수</div>
                    <div className="text-sm opacity-90">
                      {categoryReviewCount > 0 ? `${categoryReviewCount}개 대상` : '검수 대상 없음'}
                    </div>
                  </div>
                </Button>
                
                <Button
                  onClick={handleAttributeReview}
                  disabled={attributeReviewCount <= 0}
                  className={`w-full justify-start text-left p-4 h-auto ${
                    attributeReviewCount > 0 
                      ? 'bg-green-600 hover:bg-green-700 text-white' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="font-semibold">속성 정보 검수</div>
                    <div className="text-sm opacity-90">
                      {attributeReviewCount > 0 ? `${attributeReviewCount}개 대상` : '검수 대상 없음'}
                    </div>
                  </div>
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <p className="text-lg font-semibold text-slate-900 mb-2">
                  현재는 모든 데이터 검수가 완료되었어요!
                </p>
                <p className="text-sm text-slate-600">
                  새로운 검수 대상이 있을 때 다시 확인해주세요.
                </p>
              </div>
            )}
          </div>

          <DialogFooter className="sm:justify-center">
            <Button 
              onClick={() => setShowStartModal(false)}
              variant="outline" 
              className="border-slate-300 text-slate-700"
            >
              취소
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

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
  const attributeReviewCount = 0;  // 속성 검수 대상 (현재 없음)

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
      value: "700",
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
    { name: "냉장식품", progress: 85 },
    { name: "생활용품", progress: 68 },
    { name: "의류", progress: 45 },
    { name: "전자제품", progress: 92 },
  ];

  const teamStatus = [
    { name: "상품팀 A", completed: 523, total: 687, percentage: 76 },
    { name: "상품팀 B", completed: 892, total: 1156, percentage: 77 },
    { name: "상품팀 C", completed: 432, total: 704, percentage: 61 },
  ];

  // 4단계 프로세스 단계
  const processSteps = [
    {
      step: 1,
      title: "데이터 수집",
      description: "제휴사 제품 데이터 수집",
      icon: FileText,
      status: "completed"
    },
    {
      step: 2,
      title: "AI 분석",
      description: "AI 자동 카테고리 분류",
      icon: Search,
      status: "completed"
    },
    {
      step: 3,
      title: "검수 진행",
      description: "담당자 검토 및 수정",
      icon: Edit,
      status: "current"
    },
    {
      step: 4,
      title: "검수 완료",
      description: "최종 승인 및 적용",
      icon: CheckSquare,
      status: "pending"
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
        <div className="bg-white rounded-xl border border-slate-200 p-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-8 text-center">데이터 검수 진행 단계</h3>
          
          {/* 스테퍼 컨테이너 */}
          <div className="relative">
            {/* 연결선 */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200 z-0">
              <div 
                className="h-full bg-gradient-to-r from-green-400 via-green-400 to-[#009BFA] transition-all duration-500"
                style={{ width: '66.66%' }} // 2단계 완료 + 3단계 진행 중
              />
            </div>
            
            {/* 스텝들 */}
            <div className="relative z-10 flex justify-between items-start">
              {processSteps.map((step, index) => (
                <div key={step.step} className="flex flex-col items-center max-w-32">
                  {/* 단계 번호와 아이콘 */}
                  <div className={`relative w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                    step.status === 'completed' 
                      ? 'bg-green-500 border-4 border-green-200 shadow-lg' 
                      : step.status === 'current'
                      ? 'bg-[#009BFA] border-4 border-blue-200 shadow-lg animate-pulse'
                      : 'bg-white border-4 border-gray-200'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckSquare className="w-6 h-6 text-white" />
                    ) : step.status === 'current' ? (
                      <step.icon className="w-6 h-6 text-white" />
                    ) : (
                      <span className="text-sm font-bold text-gray-400">{step.step}</span>
                    )}
                    
                    {/* 완료 체크마크 오버레이 */}
                    {step.status === 'completed' && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                      </div>
                    )}
                  </div>
                  
                  {/* 단계 정보 */}
                  <div className="text-center">
                    <div className={`text-sm font-bold mb-2 transition-colors duration-300 ${
                      step.status === 'completed' 
                        ? 'text-green-600' 
                        : step.status === 'current'
                        ? 'text-[#009BFA]'
                        : 'text-gray-500'
                    }`}>
                      Step {step.step}
                    </div>
                    <div className={`text-sm font-semibold mb-1 ${
                      step.status === 'completed' 
                        ? 'text-green-700' 
                        : step.status === 'current'
                        ? 'text-[#009BFA]'
                        : 'text-gray-400'
                    }`}>
                      {step.title}
                    </div>
                    <div className="text-xs text-slate-500 leading-tight max-w-24">
                      {step.description}
                    </div>
                    
                    {/* 상태 표시 */}
                    {step.status === 'completed' && (
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        완료
                      </div>
                    )}
                    {step.status === 'current' && (
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-[#009BFA]">
                        진행중
                      </div>
                    )}
                    {step.status === 'pending' && (
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                        대기
                      </div>
                    )}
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
                  <Progress value={category.progress} className="h-3" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-slate-800 flex items-center">
              <Users className="h-5 w-5 mr-2 text-red-500" />
              팀별 작업 현황
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamStatus.map((team, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <p className="font-semibold text-slate-900">{team.name}</p>
                    <p className="text-sm text-slate-600">
                      완료: <span className="font-medium">{team.completed}</span> / 전체: <span className="font-medium">{team.total}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-bold ${team.percentage >= 70 ? 'text-green-600' : 'text-orange-600'}`}>
                      {team.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Options */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-slate-800">필터 옵션</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select>
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="모든 팀" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">모든 팀</SelectItem>
                <SelectItem value="team-a">상품팀 A</SelectItem>
                <SelectItem value="team-b">상품팀 B</SelectItem>
                <SelectItem value="team-c">상품팀 C</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="모든 상태" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">모든 상태</SelectItem>
                <SelectItem value="pending">검증 대기</SelectItem>
                <SelectItem value="in-progress">진행 중</SelectItem>
                <SelectItem value="completed">완료</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="모든 검증 타입" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">모든 검증 타입</SelectItem>
                <SelectItem value="category">카테고리</SelectItem>
                <SelectItem value="attribute">속성</SelectItem>
              </SelectContent>
            </Select>
            
            <Button className="bg-red-500 hover:bg-red-600 text-white">
              필터 적용
            </Button>
          </div>
        </CardContent>
      </Card>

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
                  variant="outline"
                  className={`w-full justify-start text-left p-4 h-auto ${
                    attributeReviewCount > 0 
                      ? 'border-slate-300 text-slate-700 hover:bg-slate-50' 
                      : 'border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="font-semibold">속성 검수</div>
                    <div className="text-sm opacity-70">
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

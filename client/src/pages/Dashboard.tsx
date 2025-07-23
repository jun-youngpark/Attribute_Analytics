import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Package, CheckCircle, Clock, Percent, TrendingUp, Users } from "lucide-react";
import { Link } from "wouter";
import ElfiCharacter from "@/components/ElfiCharacter";
import { ElfiInfo, ElfiSuccess, ElfiWarning } from "@/components/ElfiIcons";

export default function Dashboard() {
  const statusCards = [
    {
      title: "전체 제품",
      value: "2,547",
      icon: ElfiInfo,
      color: "text-slate-700",
      bgColor: "bg-slate-50",
      borderColor: "border-slate-200",
    },
    {
      title: "검증 완료",
      value: "1,847",
      icon: ElfiSuccess,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      title: "검증 대기",
      value: "700",
      icon: ElfiWarning,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
    {
      title: "완료율",
      value: "72.5%",
      icon: ElfiInfo,
      color: "text-blue-600",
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

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">검증 현황 대시보드</h2>
            <p className="text-slate-600 mt-1">전체 제품 데이터 검증 진행 상황을 한눈에 확인하세요</p>
          </div>
          <div className="flex space-x-3">
            <Link href="/category">
              <Button className="lpoint-primary-bg hover:bg-[#0080D1] text-white">
                카테고리 검증 시작
              </Button>
            </Link>
            <Link href="/attribute">
              <Button variant="outline" className="border-[#009BFA] lpoint-primary-text hover:lpoint-secondary-bg">
                속성 검증 시작
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {statusCards.map((card, index) => (
          <Card key={index} className={`${card.borderColor} border-l-4 lpoint-secondary-bg`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{card.title}</p>
                  <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
                </div>
                <div className={`w-14 h-14 ${card.bgColor} rounded-xl flex items-center justify-center`}>
                  <card.icon className={`${card.color}`} size={28} />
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
              <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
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
              <Users className="h-5 w-5 mr-2 text-blue-600" />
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
            
            <Button className="lpoint-primary-bg hover:bg-[#0080D1] text-white">
              필터 적용
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* ELFI 캐릭터 환영 메시지 */}
      <Card className="mt-8 lpoint-secondary-bg border-[#009BFA]">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                Lenspect과 함께 효율적인 검증 작업을 시작하세요!
              </h3>
              <p className="text-slate-600">
                AI가 분류한 제품 데이터를 빠르고 정확하게 검증할 수 있습니다.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-[#009BFA] text-white px-4 py-2 rounded-full text-sm mb-2">
                안녕하세요! 검증 작업을 도와드릴게요
              </div>
              <ElfiCharacter type="working" size="lg" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

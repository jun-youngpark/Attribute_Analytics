import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Package, CheckCircle, Clock, Percent } from "lucide-react";

export default function Dashboard() {
  const statusCards = [
    {
      title: "전체 제품",
      value: "2,547",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "검증 완료",
      value: "1,847",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "검증 대기",
      value: "700",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "완료율",
      value: "72.5%",
      icon: Percent,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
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
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">통합 대시보드</h2>
        <p className="text-gray-600">전체 검증 진행 상황을 한눈에 확인하세요</p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {statusCards.map((card, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
                </div>
                <div className={`w-12 h-12 ${card.bgColor} rounded-full flex items-center justify-center`}>
                  <card.icon className={`${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>카테고리별 진행률</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryProgress.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>{category.name}</span>
                    <span>{category.progress}%</span>
                  </div>
                  <Progress value={category.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>팀별 작업 현황</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamStatus.map((team, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{team.name}</p>
                    <p className="text-sm text-gray-600">
                      완료: {team.completed} / 전체: {team.total}
                    </p>
                  </div>
                  <span className={`font-semibold ${team.percentage >= 70 ? 'text-green-600' : 'text-orange-600'}`}>
                    {team.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Options */}
      <Card>
        <CardHeader>
          <CardTitle>필터 옵션</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select>
              <SelectTrigger>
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
              <SelectTrigger>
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
              <SelectTrigger>
                <SelectValue placeholder="모든 검증 타입" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">모든 검증 타입</SelectItem>
                <SelectItem value="category">카테고리</SelectItem>
                <SelectItem value="attribute">속성</SelectItem>
              </SelectContent>
            </Select>
            
            <Button className="bg-blue-600 hover:bg-blue-700">
              필터 적용
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

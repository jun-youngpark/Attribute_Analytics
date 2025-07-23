import { Link, useLocation } from "wouter";
import { LogOut, BarChart3, CheckSquare, Settings, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "대시보드", key: "dashboard", icon: BarChart3 },
    { path: "/category", label: "카테고리 검증", key: "category", icon: CheckSquare },
    { path: "/attribute", label: "속성 검증", key: "attribute", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center space-x-3">
                <div className="w-9 h-9 lenspect-brand-gradient rounded-lg flex items-center justify-center shadow-sm">
                  <Search className="text-white h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">
                    Lenspect
                  </h1>
                  <p className="text-xs text-slate-500 -mt-1">AI 제품 데이터 검증</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path || (location === "/dashboard" && item.path === "/");
                return (
                  <Link key={item.key} href={item.path}>
                    <button
                      className={cn(
                        "flex items-center space-x-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors",
                        isActive
                          ? "text-blue-600 border-blue-600 font-medium"
                          : "text-slate-500 hover:text-slate-700 border-transparent"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-600">관리자님</span>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}

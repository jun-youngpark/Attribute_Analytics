import { Link, useLocation } from "wouter";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "홈", key: "home" },
    { path: "/dashboard", label: "대시보드", key: "dashboard" },
    { path: "/category", label: "카테고리 검증", key: "category" },
    { path: "/attribute", label: "속성 검증", key: "attribute" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-900">
                  AI 제품 데이터 검증 플랫폼
                </h1>
              </div>
            </div>
            <div className="flex space-x-8">
              {navItems.map((item) => (
                <Link key={item.key} href={item.path}>
                  <button
                    className={cn(
                      "px-3 py-2 text-sm font-medium border-b-2 transition-colors",
                      location === item.path
                        ? "tab-active"
                        : "tab-inactive"
                    )}
                  >
                    {item.label}
                  </button>
                </Link>
              ))}
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">관리자님</span>
              <button className="text-gray-400 hover:text-gray-600">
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

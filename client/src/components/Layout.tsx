import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, PieChart, ListChecks, Sliders } from "lucide-react";
import { cn } from "@/lib/utils";
// L.POINT 로고는 SVG로 대체하여 사용
const LPointLogo = () => (
  <div className="w-8 h-8 bg-[#009BFA] rounded-full flex items-center justify-center">
    <span className="text-white font-bold text-sm">LP</span>
  </div>
);

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    {
      header: "메인",
      items: [
        { path: "/", label: "Overview", key: "dashboard", icon: PieChart, color: "#FF6B6B" }
      ]
    },
    {
      header: "검증/검토",
      items: [
        { path: "/category", label: "Category Review", key: "category", icon: ListChecks, color: "#4ECDC4" },
        { path: "/attribute", label: "Attribute Review", key: "attribute", icon: Sliders, color: "#45B7D1" }
      ]
    }
  ];

  const isActive = (path: string) => {
    return location === path || (location === "/dashboard" && path === "/");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-[#E5E7EB] fixed w-full z-40" style={{ height: '60px', top: '16px' }}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-full">
            {/* Left Side */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
              <LPointLogo />
              <span className="text-lg font-medium text-gray-900">
                멤버스 데이터검수 어드민
              </span>
            </div>

            {/* Right Side */}
            <div className="flex items-center">
              <span className="text-sm text-slate-600">심유나님</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay - 데스크톱에서는 사이드바가 항상 보이므로 오버레이 불필요 */}
      {!sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <div className={cn(
        "fixed left-0 w-56 bg-[#F9FAFB] shadow-lg transform transition-transform duration-300 ease-in-out z-50 overflow-y-auto",
        "h-[calc(100vh-76px)]",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
      style={{ top: '76px' }}
      >
        <div className="p-6">
          {/* Menu Items */}
          <nav className="space-y-8">
            {menuItems.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                {/* Section Header */}
                <h3 className="text-xs font-medium text-[#9CA3AF] mb-4" style={{ fontSize: '12px' }}>
                  {section.header}
                </h3>
                
                {/* Section Items */}
                <div className="space-y-2">
                  {section.items.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <Link key={item.key} href={item.path}>
                        <div
                          className={cn(
                            "relative w-full text-left px-4 py-3 font-medium transition-colors border-l-3 flex items-center",
                            isActive(item.path)
                              ? "text-[#009BFA] border-l-[#009BFA] bg-transparent"
                              : "text-[#111827] hover:text-[#009BFA] border-l-transparent hover:border-l-[#009BFA]"
                          )}
                          style={{ fontSize: '14px', borderLeftWidth: '3px' }}
                        >
                          <IconComponent 
                            className="w-5 h-5 mr-2"
                            style={{ 
                              color: isActive(item.path) ? "#009BFA" : item.color 
                            }}
                          />
                          {item.label}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main 
        className={cn(
          "transition-all duration-300 ease-in-out py-6 px-4 sm:px-6 lg:px-8",
          sidebarOpen ? "ml-56" : "ml-0" // 사이드바 너비만큼 마진
        )}
        style={{ paddingTop: '100px' }} // 상단 네비게이션 + 여백
      >
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    {
      header: "메인",
      items: [
        { path: "/", label: "Overview", key: "dashboard" }
      ]
    },
    {
      header: "검증/검토",
      items: [
        { path: "/category", label: "Category Review", key: "category" },
        { path: "/attribute", label: "Attribute Review", key: "attribute" }
      ]
    }
  ];

  const isActive = (path: string) => {
    return location === path || (location === "/dashboard" && path === "/");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-slate-200 fixed w-full top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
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

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <div className={cn(
        "fixed left-0 top-0 h-full w-64 bg-[#F9FAFB] shadow-lg transform transition-transform duration-300 ease-in-out z-50",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-[#009BFA] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">LP</span>
              </div>
              <span className="font-medium text-gray-900">Admin</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="space-y-6">
            {menuItems.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                {/* Section Header */}
                <h3 className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wider mb-3">
                  {section.header}
                </h3>
                
                {/* Section Items */}
                <div className="space-y-1">
                  {section.items.map((item) => (
                    <Link key={item.key} href={item.path}>
                      <button
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors",
                          isActive(item.path)
                            ? "bg-[#009BFA] text-white"
                            : "text-[#111827] hover:bg-gray-200"
                        )}
                      >
                        {item.label}
                      </button>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-6">
        {children}
      </main>
    </div>
  );
}

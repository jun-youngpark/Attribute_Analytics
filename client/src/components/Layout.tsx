import { Link, useLocation } from "wouter";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Overview", key: "dashboard" },
    { path: "/category", label: "Category Review", key: "category" },
    { path: "/attribute", label: "Attribute Review", key: "attribute" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-lg font-bold text-slate-800">
                  Lenspect
                </h1>
              </div>
            </div>
            <div className="flex space-x-1">
              {navItems.map((item) => {
                const isActive = location === item.path || (location === "/dashboard" && item.path === "/");
                return (
                  <Link key={item.key} href={item.path}>
                    <button
                      className={cn(
                        "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
                        isActive
                          ? "tab-active"
                          : "tab-inactive"
                      )}
                    >
                      <span>{item.label}</span>
                    </button>
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-600">심유나님</span>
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

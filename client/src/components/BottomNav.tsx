import { useLocation, Link } from "wouter";
import { Home, FileText, BookOpen, Settings } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: FileText, label: "Bills", path: "/bills" },
  { icon: BookOpen, label: "Learn", path: "/learn" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function BottomNav({ activeOverride }: { activeOverride?: string }) {
  const [location] = useLocation();

  const isActive = (path: string) => {
    if (activeOverride) return path === activeOverride;
    if (path === "/") return location === "/" || location === "/profile";
    if (path === "/learn") return location === "/learn" || location === "/daily";
    return location === path;
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50"
      data-testid="bottom-nav"
    >
      <div className="max-w-[390px] mx-auto flex items-center justify-around py-2 px-4">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link key={item.path} href={item.path}>
              <button
                className="flex flex-col items-center gap-1 py-1 px-3"
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <item.icon
                  size={24}
                  color={active ? "#6B46C1" : "#99a1ae"}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span
                  className="text-xs font-medium"
                  style={{ color: active ? "#6B46C1" : "#99a1ae" }}
                >
                  {item.label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

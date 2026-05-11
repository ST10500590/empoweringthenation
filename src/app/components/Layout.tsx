import { Link, useLocation } from "react-router";
import { Home, BookOpen, Calculator, Phone } from "lucide-react";
import logo from "../../imports/new_logo-1.jpeg";

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/six-month-courses", icon: BookOpen, label: "Courses" },
    { path: "/calculate-fees", icon: Calculator, label: "Calculate" },
    { path: "/contact", icon: Phone, label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Mobile App Header */}
      <header className="bg-gradient-to-r from-emerald-700 to-teal-600 text-white sticky top-0 z-40 shadow-lg">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center flex-shrink-0">
                <img 
                  src={logo} 
                  alt="Empowering the Nation" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight">Empowering</h1>
                <p className="text-xs text-emerald-100">the Nation</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-140px)]">{children}</main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-emerald-100 shadow-2xl z-50">
        <div className="grid grid-cols-4 h-16">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center gap-1 transition-all ${
                isActive(path)
                  ? "text-emerald-700 bg-emerald-50"
                  : "text-slate-500 hover:text-emerald-600"
              }`}
            >
              <Icon className={`size-6 ${isActive(path) ? "scale-110" : ""}`} />
              <span className="text-xs font-medium">{label}</span>
              {isActive(path) && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-emerald-700 rounded-b-full" />
              )}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
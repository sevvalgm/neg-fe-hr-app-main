import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Users, LogOut } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const navLinks = [{ to: "/", label: "Ana Sayfa" }];

  return (
    <header className="bg-white border-b border-[var(--muted)] shadow-sm fixed top-0 left-0 right-0 z-10">
      <div className="max-w-full mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-[var(--primary)]"
        >
          <Users className="w-6 h-6" />
          HR App
        </Link>

        <nav className="flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-medium transition-colors text-[var(--muted-foreground)] hover:text-[var(--font-black] ${
                location.pathname === link.to
                  ? "text-[var(--primary)] underline"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button
            onClick={logout}
            variant="ghost"
            className="flex items-center gap-2 text-[var(--destructive)] hover:bg-[var(--destructive)]/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Çıkış
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

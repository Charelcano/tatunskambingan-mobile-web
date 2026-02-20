import { Home, UtensilsCrossed, ShoppingBag, Phone } from "lucide-react";
import { useLocation } from "wouter";

export default function BottomNav() {
  const [location, navigate] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/menu", label: "Menu", icon: UtensilsCrossed },
    { path: "/order", label: "Order", icon: ShoppingBag },
    { path: "/contact", label: "Contact", icon: Phone },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground border-t border-primary/20 shadow-lg">
      <div className="flex justify-around items-center h-20 max-w-2xl mx-auto">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center justify-center w-full h-full transition-all duration-200 ${
                isActive
                  ? "bg-primary/80 text-secondary"
                  : "hover:bg-primary/80 text-primary-foreground"
              }`}
              aria-label={label}
            >
              <Icon size={24} />
              <span className="text-xs font-semibold mt-1">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

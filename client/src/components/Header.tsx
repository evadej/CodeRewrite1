import { useState, useEffect } from "react";
import { Wallet, History, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUserStore } from "@/lib/user-store";

export type SectionKey = "cases" | "contract" | "upgrade" | "roulette" | "balance";

export const SECTION_KEYS: SectionKey[] = ["cases", "contract", "upgrade", "roulette", "balance"];
const NAV_SECTION_KEYS: SectionKey[] = SECTION_KEYS.filter((key) => key !== "balance");

export const SECTION_LABELS: Record<SectionKey, string> = {
  cases: "Кейсы",
  contract: "Контракт",
  upgrade: "Апгрейд",
  roulette: "Рулетка",
  balance: "Баланс",
};

interface HeaderProps {
  onOpenAuth: (tab: "login" | "signup") => void;
  onOpenHistory: () => void;
  activeSection: SectionKey;
  onSectionChange: (section: SectionKey) => void;
}

export function Header({ onOpenAuth, onOpenHistory, activeSection, onSectionChange }: HeaderProps) {
  const [online, setOnline] = useState(87);
  const { isAuthenticated, username, balance, logout } = useUserStore();

  useEffect(() => {
    const interval = setInterval(() => {
      setOnline((prev) => {
        const swing = Math.floor(Math.random() * 5);
        const direction = Math.random() > 0.5 ? 1 : -1;
        return Math.max(42, Math.min(150, prev + swing * direction));
      });
    }, 3600);
    return () => clearInterval(interval);
  }, []);

  const handleBalanceAction = () => {
    onSectionChange("balance");
  };

  return (
    <header className="sticky top-3 z-50 mx-auto max-w-[1240px] px-4">
      <div className="glass-panel rounded-lg p-3 shadow-gaming flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-md bg-gradient-to-br from-gaming-orange to-gaming-green p-0.5 glow-green">
            <div className="w-full h-full rounded-md bg-card flex items-center justify-center">
              <span className="text-lg font-bold gradient-text">SC</span>
            </div>
          </div>
          <div>
            <div className="font-bold text-lg tracking-wide">STEELS CASE</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_SECTION_KEYS.map((section) => {
            const isActive = activeSection === section;
            return (
              <button
                key={section}
                onClick={() => onSectionChange(section)}
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-gaming-green bg-white/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
                data-testid={`nav-${section}`}
              >
                {SECTION_LABELS[section]}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 flex-wrap">
          {isAuthenticated ? (
            <>
              <div className="pill flex items-center gap-2">
                <Wallet className="w-4 h-4 text-gaming-green" />
                <span className="font-bold" data-testid="text-balance">
                  {balance} ₽
                </span>
              </div>
              <Button
                size="sm"
                onClick={handleBalanceAction}
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  activeSection === "balance"
                    ? "text-gaming-green bg-white/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
                data-testid="button-balance"
              >
                Баланс
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="btn-ghost text-sm gap-2"
                    data-testid="button-profile"
                  >
                    <User className="w-4 h-4" />
                    {username}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="glass-panel border-white/10">
                  <DropdownMenuItem
                    onClick={onOpenHistory}
                    className="cursor-pointer hover:bg-white/5"
                    data-testid="button-history"
                  >
                    <History className="w-4 h-4 mr-2" />
                    История открытий
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer hover:bg-white/5 text-red-400"
                    data-testid="button-logout"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Выйти
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button
                size="sm"
                className="btn-gaming text-sm"
                onClick={() => onOpenAuth("signup")}
                data-testid="button-signup"
              >
                Регистрация
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="btn-ghost text-sm"
                onClick={() => onOpenAuth("login")}
                data-testid="button-login"
              >
                Войти
              </Button>
            </>
          )}
          <div className="pill pill-live" data-testid="text-online">
            <span className="w-2 h-2 rounded-full bg-gaming-green animate-pulse" />
            онлайн <span className="font-bold">{online}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

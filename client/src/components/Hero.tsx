import { ArrowRight, Zap, Shield, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onScrollToCatalog: () => void;
}

export function Hero({ onScrollToCatalog }: HeroProps) {
  return (
    <section className="relative py-12 md:py-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gaming-green/10 rounded-full blur-[140px] animate-pulse-glow" />
        <div className="absolute top-20 right-0 w-[450px] h-[450px] bg-gaming-orange/15 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gaming-green/10 border border-gaming-green/30 text-gaming-green text-sm font-semibold">
              <Zap className="w-4 h-4" />
              Лучший сайт для открытия кейсов
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Открывай кейсы,{" "}
              <span className="gradient-text">получай скины</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg">
              Испытай удачу и выиграй лучшие скины для Rust. Честная рулетка, 
              моментальные выплаты и тысячи довольных игроков.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button 
                className="btn-gaming text-base px-6 py-3" 
                onClick={onScrollToCatalog}
                data-testid="button-open-cases"
              >
                Открыть кейсы
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                className="btn-ghost text-base px-6 py-3"
                data-testid="button-how-it-works"
              >
                Как это работает?
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-md bg-gaming-green/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-gaming-green" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Честная игра</div>
                  <div className="text-xs text-muted-foreground">Provably Fair</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-md bg-gaming-orange/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-gaming-orange" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Быстрые выплаты</div>
                  <div className="text-xs text-muted-foreground">До 5 минут</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-md bg-purple-500/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="font-semibold text-sm">10,000+</div>
                  <div className="text-xs text-muted-foreground">Игроков</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gaming-green/20 to-gaming-orange/20 rounded-2xl blur-2xl animate-pulse-glow" />
              <div className="relative glass-panel rounded-2xl p-6 max-w-sm">
                <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-gaming-orange text-black text-sm font-bold">
                  ХИТ
                </div>
                <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                  <img
                    src="https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png"
                    alt="Featured Case"
                    className="w-full h-full object-cover mix-blend-screen"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Эпический кейс</span>
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      EPIC
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">Маленькие ящики</h3>
                  <p className="text-sm text-muted-foreground">
                    Шанс получить легендарный скин 24%
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="text-2xl font-bold gradient-text">100 ₽</div>
                    <Button className="btn-gaming" data-testid="button-hero-open">
                      Открыть
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

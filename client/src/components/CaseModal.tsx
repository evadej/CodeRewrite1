import { useState, useEffect, useRef, useCallback } from "react";
import { X, Loader2 } from "lucide-react";
import type { Case, Drop } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RARITY_LABELS, RARITY_COLORS } from "@/lib/cases-data";
import { useUserStore } from "@/lib/user-store";
import { useToast } from "@/hooks/use-toast";

interface CaseModalProps {
  caseItem: Case | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CaseModal({ caseItem, isOpen, onClose }: CaseModalProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [wonDrop, setWonDrop] = useState<Drop | null>(null);
  const [rouletteItems, setRouletteItems] = useState<Drop[]>([]);
  const [rouletteOffset, setRouletteOffset] = useState(0);
  const rouletteRef = useRef<HTMLDivElement>(null);

  const { balance, subtractBalance, addHistoryEntry, isAuthenticated } = useUserStore();
  const { toast } = useToast();

  const generateRouletteItems = useCallback((drops: Drop[], winningDrop: Drop) => {
    const items: Drop[] = [];
    const totalItems = 40;
    const winningIndex = 35;

    for (let i = 0; i < totalItems; i++) {
      if (i === winningIndex) {
        items.push(winningDrop);
      } else {
        const roll = Math.random() * 100;
        let acc = 0;
        let selectedDrop = drops[drops.length - 1];
        for (const drop of drops) {
          acc += drop.chance;
          if (roll <= acc) {
            selectedDrop = drop;
            break;
          }
        }
        items.push(selectedDrop);
      }
    }

    return { items, winningIndex };
  }, []);

  const handleOpenCase = async () => {
    if (!caseItem) return;

    if (!isAuthenticated) {
      toast({
        title: "Требуется авторизация",
        description: "Войдите в аккаунт, чтобы открывать кейсы",
        variant: "destructive",
      });
      return;
    }

    if (balance < caseItem.price) {
      toast({
        title: "Недостаточно средств",
        description: "Пополните баланс, чтобы открыть этот кейс",
        variant: "destructive",
      });
      return;
    }

    const success = subtractBalance(caseItem.price);
    if (!success) return;

    setIsLoading(true);
    setIsSpinning(true);
    setWonDrop(null);

    let winningDrop: Drop;
    
    try {
      const response = await fetch(`/api/open/${caseItem.id}`, { method: "POST" });
      if (response.ok) {
        const data = await response.json();
        winningDrop = data.drop;
      } else {
        throw new Error("API error");
      }
    } catch {
      const roll = Math.random() * 100;
      let acc = 0;
      winningDrop = caseItem.drops[caseItem.drops.length - 1];
      for (const drop of caseItem.drops) {
        acc += drop.chance;
        if (roll <= acc) {
          winningDrop = drop;
          break;
        }
      }
    } finally {
      setIsLoading(false);
    }

    const { items, winningIndex } = generateRouletteItems(caseItem.drops, winningDrop);
    setRouletteItems(items);

    const itemWidth = 120;
    const containerWidth = rouletteRef.current?.offsetWidth || 600;
    const centerOffset = containerWidth / 2 - itemWidth / 2;
    const offset = -(winningIndex * itemWidth) + centerOffset + Math.random() * 40 - 20;

    setTimeout(() => {
      setRouletteOffset(offset);
    }, 50);

    setTimeout(() => {
      setIsSpinning(false);
      setWonDrop(winningDrop);
      addHistoryEntry({
        caseName: caseItem.name,
        dropName: winningDrop.name,
        dropRarity: winningDrop.rarity,
      });

      toast({
        title: "Поздравляем!",
        description: `Вы получили: ${winningDrop.name}`,
      });
    }, 3200);
  };

  const handleClose = () => {
    if (isSpinning) return;
    setWonDrop(null);
    setRouletteItems([]);
    setRouletteOffset(0);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) {
      setWonDrop(null);
      setRouletteItems([]);
      setRouletteOffset(0);
      setIsSpinning(false);
      setIsLoading(false);
    }
  }, [isOpen]);

  if (!caseItem) return null;

  const rarityColor = RARITY_COLORS[caseItem.rarity];
  const rarityLabel = RARITY_LABELS[caseItem.rarity];

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl glass-panel border-white/10 p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{caseItem.name}</DialogTitle>
          <DialogDescription>
            Детали кейса и возможные предметы
          </DialogDescription>
        </DialogHeader>

        <div className="p-6">
          <div className="grid md:grid-cols-[300px_1fr] gap-6">
            <div className="space-y-4">
              <div
                className="relative aspect-square rounded-lg overflow-hidden"
                style={{
                  background: `radial-gradient(circle at center, ${rarityColor}30, transparent 70%)`,
                }}
              >
                <img
                  src={caseItem.image}
                  alt={caseItem.name}
                  className="w-full h-full object-cover mix-blend-screen"
                />
                <span
                  className="absolute bottom-3 right-3 px-2 py-1 rounded text-xs font-bold uppercase"
                  style={{
                    backgroundColor: `${rarityColor}20`,
                    color: rarityColor,
                    border: `1px solid ${rarityColor}50`,
                  }}
                >
                  {rarityLabel}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                  Детали кейса
                </p>
                <h2 className="text-2xl font-bold">{caseItem.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{caseItem.tag}</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Возможные предметы:</p>
                <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                  {caseItem.drops.map((drop, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-md bg-white/5 border border-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: RARITY_COLORS[drop.rarity] }}
                        />
                        <span className="font-medium">{drop.name}</span>
                      </div>
                      <span
                        className="text-sm font-bold"
                        style={{ color: RARITY_COLORS[drop.rarity] }}
                      >
                        {drop.chance}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="text-3xl font-bold gradient-text">{caseItem.price} ₽</div>
                <Button
                  className="btn-gaming text-base px-6"
                  onClick={handleOpenCase}
                  disabled={isSpinning || isLoading}
                  data-testid="button-open-case"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Загрузка...
                    </>
                  ) : isSpinning ? (
                    "Крутим..."
                  ) : (
                    "Открыть"
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {rouletteItems.length > 0 && (
          <div className="border-t border-white/10 p-4 bg-black/30">
            <div className="relative overflow-hidden rounded-lg" ref={rouletteRef}>
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/80 to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/80 to-transparent z-10" />
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gaming-green z-20 -translate-x-1/2" />

              <div
                className="flex py-4"
                style={{
                  transform: `translateX(${rouletteOffset}px)`,
                  transition: isSpinning
                    ? "transform 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                    : "none",
                }}
              >
                {rouletteItems.map((drop, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[120px] p-2"
                  >
                    <div
                      className="h-20 rounded-md flex items-center justify-center text-center text-sm font-semibold p-2"
                      style={{
                        backgroundColor: `${RARITY_COLORS[drop.rarity]}20`,
                        border: `1px solid ${RARITY_COLORS[drop.rarity]}50`,
                        color: RARITY_COLORS[drop.rarity],
                      }}
                    >
                      {drop.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {wonDrop && !isSpinning && (
          <div className="p-6 pt-0">
            <div
              className="p-6 rounded-lg text-center animate-scale-in"
              style={{
                background: `linear-gradient(135deg, ${RARITY_COLORS[wonDrop.rarity]}20, transparent)`,
                border: `1px solid ${RARITY_COLORS[wonDrop.rarity]}50`,
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Вы выиграли:</p>
              <h3
                className="text-2xl font-bold"
                style={{ color: RARITY_COLORS[wonDrop.rarity] }}
              >
                {wonDrop.name}
              </h3>
              <p className="text-sm mt-2">{RARITY_LABELS[wonDrop.rarity]}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          disabled={isSpinning}
          data-testid="button-close-modal"
        >
          <X className="w-5 h-5" />
        </button>
      </DialogContent>
    </Dialog>
  );
}

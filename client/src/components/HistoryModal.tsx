import { X, Package } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUserStore } from "@/lib/user-store";
import { RARITY_LABELS, RARITY_COLORS } from "@/lib/cases-data";

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HistoryModal({ isOpen, onClose }: HistoryModalProps) {
  const { history } = useUserStore();

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg glass-panel border-white/10 p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-xl font-bold">История открытий</DialogTitle>
          <DialogDescription className="sr-only">
            Список ваших последних открытий кейсов
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 pt-4">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">Пока нет открытий</p>
              <p className="text-sm text-muted-foreground mt-1">
                Откройте свой первый кейс!
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
              {history.map((entry, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-md bg-white/5 border border-white/5 animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                  data-testid={`history-item-${index}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: RARITY_COLORS[entry.dropRarity] }}
                    />
                    <div>
                      <div className="font-medium">{entry.dropName}</div>
                      <div className="text-xs text-muted-foreground">{entry.caseName}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className="text-sm font-semibold"
                      style={{ color: RARITY_COLORS[entry.dropRarity] }}
                    >
                      {RARITY_LABELS[entry.dropRarity]}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatTime(entry.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          data-testid="button-close-history"
        >
          <X className="w-5 h-5" />
        </button>
      </DialogContent>
    </Dialog>
  );
}

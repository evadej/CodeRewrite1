import type { Case } from "@shared/schema";
import { RARITY_LABELS, RARITY_COLORS } from "@/lib/cases-data";

interface CaseCardProps {
  caseItem: Case;
  onClick: () => void;
}

export function CaseCard({ caseItem, onClick }: CaseCardProps) {
  const rarityColor = RARITY_COLORS[caseItem.rarity];
  const rarityLabel = RARITY_LABELS[caseItem.rarity];

  return (
    <button
      onClick={onClick}
      className="case-card group text-left w-full transition-all duration-300 hover:scale-[1.02] active:scale-95 animate-scale-in"
      data-testid={`card-case-${caseItem.id}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
        <img
          src={caseItem.image}
          alt={caseItem.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-active:scale-95"
          loading="lazy"
        />
      </div>

      <div className="pt-3 space-y-2">
        <h3 className="font-bold text-lg line-clamp-2">{caseItem.name}</h3>
        <div className="flex items-center justify-between gap-2">
          <div className="text-xl font-bold gradient-text">{caseItem.price} ₽</div>
          <span
            className="px-2 py-1 rounded text-xs font-bold uppercase"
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
    </button>
  );
}

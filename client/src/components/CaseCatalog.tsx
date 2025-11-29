import { useState, useMemo, type FormEvent, type ChangeEvent } from "react";
import { ShoppingCart } from "lucide-react";
import type { Case } from "@shared/schema";
import { RARITY_LABELS, RARITY_COLORS } from "@/lib/cases-data";
import { Button } from "@/components/ui/button";

interface CaseCatalogProps {
  cases: Case[];
  onSelectCase: (caseItem: Case) => void;
  onSaveCase?: (caseData: EditableCaseInput) => void;
  onDeleteCase?: (caseId: string) => void;
  canAddCase?: boolean;
}

type SortOption = "price-asc" | "price-desc" | "name-asc" | "rarity-desc";
type RarityFilter = "all" | "common" | "rare" | "epic" | "legendary";

const rarityOrder = ["common", "rare", "epic", "legendary"];

type NewCaseFormState = {
  name: string;
  price: string;
  imageUrl: string;
  imageData: string;
  uploadedFileName: string;
  rarity: Case["rarity"];
  id?: string;
};

export type NewCaseInput = {
  name: string;
  price: number;
  image: string;
  rarity: Case["rarity"];
  tag?: string;
  drops?: Case["drops"];
};

export type EditableCaseInput = NewCaseInput & { id?: string };

export function CaseCatalog({
  cases,
  onSelectCase,
  onSaveCase,
  onDeleteCase,
  canAddCase,
}: CaseCatalogProps) {
  const [filterRarity, setFilterRarity] = useState<RarityFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("price-asc");
  const [newCase, setNewCase] = useState<NewCaseFormState>({
    name: "",
    price: "",
    imageUrl: "",
    imageData: "",
    uploadedFileName: "",
    rarity: "rare",
    id: undefined,
  });
  const [showAddForm, setShowAddForm] = useState(false);

  const hasImage = newCase.imageData.trim() !== "" || newCase.imageUrl.trim() !== "";
  const canSubmit = newCase.name.trim() !== "" && hasImage && newCase.price !== "";

  const compressImageFile = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxSize = 960;
          let { width, height } = img;
          if (width > height && width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else if (height >= width && height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas unsupported"));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
          resolve(dataUrl);
        };
        img.onerror = reject;
        img.src = reader.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleAddCaseSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!onSaveCase) return;

    const trimmedName = newCase.name.trim();
    const imageSource = (newCase.imageData || newCase.imageUrl).trim();
    const numericPrice = Number(newCase.price);
    const newId = newCase.id ?? (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));

    if (!trimmedName || !imageSource || Number.isNaN(numericPrice) || numericPrice <= 0) {
      return;
    }

    onSaveCase({
      id: newId,
      name: trimmedName,
      price: numericPrice,
      image: imageSource,
      rarity: newCase.rarity,
    });

    setNewCase({
      name: "",
      price: "",
      imageUrl: "",
      imageData: "",
      uploadedFileName: "",
      rarity: "rare",
      id: undefined,
    });
    setShowAddForm(false);
  };

  const handleEditCase = (caseItem: Case) => {
    setShowAddForm(true);
    setNewCase({
      id: caseItem.id,
      name: caseItem.name,
      price: String(caseItem.price),
      imageUrl: caseItem.image.startsWith("data:") ? "" : caseItem.image,
      imageData: caseItem.image.startsWith("data:") ? caseItem.image : "",
      uploadedFileName: caseItem.image.startsWith("data:") ? "Загруженное изображение" : "",
      rarity: caseItem.rarity,
    });
  };

  const filteredCases = useMemo(() => {
    let result = [...cases];

    if (filterRarity !== "all") {
      result = result.filter((item) => item.rarity === filterRarity);
    }

    result.sort((a, b) => {
      if (sortBy === "price-asc") {
        return a.price - b.price;
      }
      if (sortBy === "price-desc") {
        return b.price - a.price;
      }
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "rarity-desc") {
        return rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
      }
      return 0;
    });

    return result;
  }, [cases, filterRarity, sortBy]);

  return (
    <section id="catalog" className="py-10">
      <div className="max-w-[1240px] mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Каталог</h2>
          <div className="text-sm text-muted-foreground">
            Всего кейсов: <strong data-testid="text-case-count">{filteredCases.length}</strong>
          </div>
        </div>

        {canAddCase && onSaveCase && (
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Добавление кейсов только админам</span>
              <button
                type="button"
                aria-label="add to shopping cart"
                color="primary"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition-colors"
                data-testid="toggle-add-case"
              >
                <ShoppingCart className="w-5 h-5 text-gaming-green" />
              </button>
            </div>
            {showAddForm && (
              <div className="text-xs text-muted-foreground">
                Заполните данные и сохраните кейс.
              </div>
            )}
          </div>
        )}

        {canAddCase && onSaveCase && showAddForm && (
            <form
              onSubmit={handleAddCaseSubmit}
              className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-3"
              data-testid="form-add-case"
            >
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Название</label>
                  <input
                    type="text"
                    value={newCase.name}
                    onChange={(e) => setNewCase((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Например, Пустынный шторм"
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gaming-green/50 placeholder:text-muted-foreground"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Фото (URL)</label>
                  <input
                    type="url"
                    value={newCase.imageUrl}
                    onChange={(e) =>
                      setNewCase((prev) => ({
                        ...prev,
                        imageUrl: e.target.value,
                        imageData: "",
                        uploadedFileName: "",
                      }))
                    }
                    placeholder="https://..."
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gaming-green/50 placeholder:text-muted-foreground"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const maxBytes = 5 * 1024 * 1024; // ~5 MB
                        if (file.size > maxBytes) {
                          alert("Файл слишком большой. Выберите изображение до 5 МБ.");
                          return;
                        }
                        compressImageFile(file)
                          .then((dataUrl) => {
                            setNewCase((prev) => ({
                              ...prev,
                              imageData: dataUrl,
                              imageUrl: "",
                              uploadedFileName: file.name,
                            }));
                          })
                          .catch(() => {
                            alert("Не удалось обработать изображение. Попробуйте другой файл.");
                          });
                      }}
                      className="text-sm"
                    />
                    {newCase.uploadedFileName && (
                      <span className="text-xs text-muted-foreground truncate max-w-[140px]">
                        {newCase.uploadedFileName}
                      </span>
                    )}
                    {(newCase.uploadedFileName || newCase.imageUrl) && (
                      <button
                        type="button"
                        className="text-xs text-red-300 hover:text-red-100"
                        onClick={() =>
                          setNewCase((prev) => ({
                            ...prev,
                            imageUrl: "",
                            imageData: "",
                            uploadedFileName: "",
                          }))
                        }
                      >
                        Сбросить фото
                      </button>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Цена</label>
                  <input
                    type="number"
                    min="1"
                    value={newCase.price}
                    onChange={(e) => setNewCase((prev) => ({ ...prev, price: e.target.value }))}
                    placeholder="150"
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gaming-green/50 placeholder:text-muted-foreground"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Редкость</label>
                  <select
                    value={newCase.rarity}
                    onChange={(e) =>
                      setNewCase((prev) => ({ ...prev, rarity: e.target.value as Case["rarity"] }))
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gaming-green/50"
                  >
                    <option value="common">{RARITY_LABELS.common}</option>
                    <option value="rare">{RARITY_LABELS.rare}</option>
                    <option value="epic">{RARITY_LABELS.epic}</option>
                    <option value="legendary">{RARITY_LABELS.legendary}</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs text-muted-foreground">
                  Добавь кейс с фото, названием, ценой и уровнем редкости — он сразу появится в списке.
                </p>
                <Button
                  type="submit"
                  className="btn-gaming text-sm"
                  disabled={!canSubmit}
                  data-testid="button-add-case"
                >
                  {newCase.id ? "Сохранить кейс" : "Добавить кейс"}
                </Button>
              </div>
            </form>
          )}

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр по редкости">
              <button
                className={`chip ${filterRarity === "all" ? "active" : ""}`}
                onClick={() => setFilterRarity("all")}
                data-testid="filter-all"
              >
                Все
              </button>
              {(["common", "rare", "epic", "legendary"] as const).map((rarity) => (
                <button
                  key={rarity}
                  className={`chip ${filterRarity === rarity ? "active" : ""}`}
                  onClick={() => setFilterRarity(rarity)}
                  data-testid={`filter-${rarity}`}
                >
                  {RARITY_LABELS[rarity]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-sm text-muted-foreground">
                Сортировка:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gaming-green/50"
                data-testid="select-sort"
              >
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="name-asc">Название: А-Я</option>
                <option value="rarity-desc">Редкость: сначала лучшие</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCases.map((caseItem) => {
              const rarityColor = RARITY_COLORS[caseItem.rarity];
              const rarityLabel = RARITY_LABELS[caseItem.rarity];

              return (
                <article
                  key={caseItem.id}
                  data-testid={`card-case-${caseItem.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/70 to-slate-950/70 backdrop-blur-sm shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-gaming-green/30"
                  onClick={() => onSelectCase(caseItem)}
                >
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gaming-green/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <img
                      src={caseItem.image}
                      alt={caseItem.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-active:scale-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
                    <div
                      className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm"
                      style={{
                        backgroundColor: `${rarityColor}12`,
                        color: rarityColor,
                        border: `1px solid ${rarityColor}40`,
                      }}
                    >
                      {rarityLabel}
                    </div>
                    <div className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-3 py-1 text-sm font-semibold">
                      {caseItem.price} ₽
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <h3 className="text-lg font-bold leading-tight line-clamp-2">{caseItem.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="rounded-md bg-white/5 px-2 py-1 border border-white/10">ID: {caseItem.id}</span>
                      <span className="rounded-md bg-gaming-green/10 px-2 py-1 text-gaming-green font-semibold">Готов</span>
                    </div>
                  </div>

                  {canAddCase && (onSaveCase || onDeleteCase) && (
                    <div className="flex items-center gap-2 justify-end px-4 pb-4">
                      {onSaveCase && (
                        <button
                          type="button"
                          className="text-xs px-3 py-1 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditCase(caseItem);
                          }}
                          data-testid={`button-edit-${caseItem.id}`}
                        >
                          Редактировать
                        </button>
                      )}
                      {onDeleteCase && (
                        <button
                          type="button"
                          className="text-xs px-3 py-1 rounded-md bg-red-500/20 border border-red-500/40 text-red-100 hover:bg-red-500/30 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteCase(caseItem.id);
                          }}
                          data-testid={`button-delete-${caseItem.id}`}
                        >
                          Удалить
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

        {filteredCases.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Кейсы не найдены</p>
          </div>
        )}
      </div>
    </section>
  );
}

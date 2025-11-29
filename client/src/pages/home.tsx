import { useState, useRef, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Case } from "@shared/schema";
import { Header, SECTION_KEYS, SECTION_LABELS, type SectionKey } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CaseCatalog, type EditableCaseInput } from "@/components/CaseCatalog";
import { CaseModal } from "@/components/CaseModal";
import { AuthModal } from "@/components/AuthModal";
import { HistoryModal } from "@/components/HistoryModal";
import { Footer } from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useUserStore } from "@/lib/user-store";

export default function Home() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAuthenticated, username, balance, addBalance, subtractBalance } = useUserStore();
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");
  const [activeSection, setActiveSection] = useState<SectionKey>("cases");
  const [depositAmount, setDepositAmount] = useState("500");
  const [withdrawAmount, setWithdrawAmount] = useState("500");

  const isAdmin = isAuthenticated && username === "admin";

  const catalogRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, error } = useQuery<{ cases: Case[] }>({
    queryKey: ["/api/cases"],
  });

  const cases = data?.cases || [];
  const allCases = cases;

  const handleSelectCase = (caseItem: Case) => {
    setSelectedCase(caseItem);
    setIsCaseModalOpen(true);
  };

  const handleCloseCaseModal = () => {
    setIsCaseModalOpen(false);
    setSelectedCase(null);
  };

  const handleOpenAuth = (tab: "login" | "signup") => {
    setAuthTab(tab);
    setIsAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthModalOpen(false);
  };

  const handleOpenHistory = () => {
    setIsHistoryModalOpen(true);
  };

  const handleCloseHistory = () => {
    setIsHistoryModalOpen(false);
  };

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const saveCaseMutation = useMutation({
    mutationFn: async (input: EditableCaseInput) => {
      const payload = {
        id: input.id,
        name: input.name,
        price: input.price,
        rarity: input.rarity,
        image: input.image,
        drops: input.drops ?? [],
        tag: input.tag ?? "",
      };
      const isUpdate = Boolean(input.id);
      const endpoint = isUpdate ? `/api/cases/${input.id}` : "/api/cases";
      const method = isUpdate ? "PUT" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error("Не удалось сохранить кейс");
      }
      return res.json();
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/cases"] });
    },
  });

  const deleteCaseMutation = useMutation({
    mutationFn: async (caseId: string) => {
      const res = await fetch(`/api/cases/${caseId}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        throw new Error("Не удалось удалить кейс");
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/cases"] });
    },
  });

  const handleSaveCase = (input: EditableCaseInput) => {
    if (!isAdmin) {
      toast({
        title: "Недостаточно прав",
        description: "Добавление и редактирование кейсов доступно только администраторам.",
        variant: "destructive",
      });
      return;
    }

    const name = input.name.trim();
    const image = input.image.trim() || "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png";
    const price = Math.max(1, Math.round(input.price));

    if (!name || !image || Number.isNaN(price)) {
      toast({
        title: "Заполните все поля",
        description: "Нужно указать фото, название, цену и редкость.",
        variant: "destructive",
      });
      return;
    }

    if (image.startsWith("data:")) {
      const commaIndex = image.indexOf(",");
      const base64Length = commaIndex >= 0 ? image.length - commaIndex - 1 : image.length;
      const approxBytes = Math.ceil((base64Length * 3) / 4);
      const maxBytes = 5 * 1024 * 1024; // ~5 MB
      if (approxBytes > maxBytes) {
        toast({
          title: "Слишком большое изображение",
          description: "Размер должен быть до 5 МБ. Выберите картинку поменьше.",
          variant: "destructive",
        });
        return;
      }
    }

    const targetId = input.id ?? `custom-${Date.now()}`;
    saveCaseMutation.mutate(
      {
        id: input.id ?? targetId,
        name,
        price,
        rarity: input.rarity,
        image,
        drops: input.drops ?? [],
        tag: input.tag ?? "",
      },
      {
        onSuccess: () => {
          toast({
            title: input.id ? "Кейс обновлен" : "Кейс добавлен",
            description: `${name} за ${price} ₽ сохранен`,
          });
        },
        onError: () => {
          toast({
            title: "Не удалось сохранить",
            description: "Попробуйте ещё раз.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleBalanceAction = (action: "deposit" | "withdraw") => {
    const raw = action === "deposit" ? depositAmount : withdrawAmount;
    const amount = Number(raw);

    if (!Number.isFinite(amount) || amount <= 0) {
      toast({
        title: "Некорректная сумма",
        description: "Введите положительное число.",
        variant: "destructive",
      });
      return;
    }

    if (action === "deposit") {
      addBalance(amount);
      toast({
        title: "Баланс пополнен",
        description: `+${amount} ₽ на счету`,
      });
      return;
    }

    const success = subtractBalance(amount);
    if (!success) {
      toast({
        title: "Недостаточно средств",
        description: "Попробуйте уменьшить сумму вывода.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Средства выведены",
      description: `-${amount} ₽ списано`,
    });
  };

  const handleDeleteCase = (caseId: string) => {
    if (!isAdmin) {
      toast({
        title: "Недостаточно прав",
        description: "Удаление кейсов доступно только администраторам.",
        variant: "destructive",
      });
      return;
    }

    deleteCaseMutation.mutate(caseId, {
      onSuccess: () => {
        if (selectedCase?.id === caseId) {
          handleCloseCaseModal();
        }
        toast({
          title: "Кейс удален",
          description: "Элемент удален из каталога",
        });
      },
      onError: () => {
        toast({
          title: "Не удалось удалить кейс",
          description: "Попробуйте ещё раз.",
          variant: "destructive",
        });
      },
    });
  };

  return (
    <Tabs
      value={activeSection}
      onValueChange={(value) => setActiveSection(value as SectionKey)}
      className="min-h-screen flex flex-col"
    >
      <Header
        onOpenAuth={handleOpenAuth}
        onOpenHistory={handleOpenHistory}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      <main className="flex-1">
        <div className="md:hidden px-4 mt-4">
          <TabsList className="glass-panel rounded-lg p-2 shadow-gaming flex items-center gap-1 w-full bg-transparent text-foreground">
            {SECTION_KEYS.map((section) => (
              <TabsTrigger
                key={section}
                value={section}
                className="flex-1 px-3 py-2 rounded-md text-sm font-semibold transition-colors text-muted-foreground hover:text-foreground hover:bg-white/5 data-[state=active]:text-gaming-green data-[state=active]:bg-white/5"
                data-testid={`mobile-tab-${section}`}
              >
                {SECTION_LABELS[section]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="cases" className="mt-0">
          <Hero onScrollToCatalog={handleScrollToCatalog} />

          <div ref={catalogRef}>
            {isLoading ? (
              <section className="py-12">
                <div className="max-w-[1240px] mx-auto px-4">
                  <div className="glass-panel rounded-lg p-6 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-20 bg-white/10" />
                        <Skeleton className="h-8 w-32 bg-white/10" />
                        <Skeleton className="h-4 w-48 bg-white/10" />
                      </div>
                      <Skeleton className="h-10 w-32 bg-white/10" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className="case-card">
                          <Skeleton className="aspect-[4/5] bg-white/10" />
                          <div className="p-4 space-y-2">
                            <Skeleton className="h-3 w-16 bg-white/10" />
                            <Skeleton className="h-5 w-32 bg-white/10" />
                            <Skeleton className="h-6 w-20 bg-white/10" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            ) : error ? (
              <section className="py-12">
                <div className="max-w-[1240px] mx-auto px-4">
                  <div className="glass-panel rounded-lg p-8 text-center">
                    <p className="text-destructive font-semibold mb-2">
                      Ошибка загрузки кейсов
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Попробуйте обновить страницу
                    </p>
                  </div>
                </div>
              </section>
            ) : (
              <CaseCatalog
                cases={allCases}
                onSelectCase={handleSelectCase}
                onSaveCase={isAdmin ? handleSaveCase : undefined}
                onDeleteCase={isAdmin ? handleDeleteCase : undefined}
                canAddCase={isAdmin}
              />
            )}
          </div>
        </TabsContent>

        <TabsContent value="contract" className="mt-0">
          <section className="py-12">
            <div className="max-w-[1240px] mx-auto px-4">
              <div className="glass-panel rounded-lg p-8 text-center">
                <div className="max-w-2xl mx-auto space-y-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Скоро
                  </p>
                  <h2 className="text-3xl font-bold">Контракты</h2>
                  <p className="text-muted-foreground">
                    Обменивай несколько скинов на один более редкий. 
                    Раздел находится в разработке и скоро будет доступен.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gaming-green/10 border border-gaming-green/30 text-gaming-green text-sm font-semibold">
                    Следите за обновлениями
                  </div>
                </div>
              </div>
            </div>
          </section>
        </TabsContent>

        <TabsContent value="upgrade" className="mt-0">
          <section className="py-12">
            <div className="max-w-[1240px] mx-auto px-4">
              <div className="glass-panel rounded-lg p-8 text-center">
                <div className="max-w-2xl mx-auto space-y-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Скоро
                  </p>
                  <h2 className="text-3xl font-bold">Апгрейд</h2>
                  <p className="text-muted-foreground">
                    Повышай редкость своих скинов с шансом на успех. 
                    Раздел находится в разработке и скоро будет доступен.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gaming-orange/10 border border-gaming-orange/30 text-gaming-orange text-sm font-semibold">
                    Следите за обновлениями
                  </div>
                </div>
              </div>
            </div>
          </section>
        </TabsContent>

        <TabsContent value="roulette" className="mt-0">
          <section className="py-12">
            <div className="max-w-[1240px] mx-auto px-4">
              <div className="glass-panel rounded-lg p-8 text-center">
                <div className="max-w-2xl mx-auto space-y-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Скоро
                  </p>
                  <h2 className="text-3xl font-bold">Рулетка</h2>
                  <p className="text-muted-foreground">
                    Случайные кейсы с высокими ставками и большими выигрышами. 
                    Раздел находится в разработке и скоро будет доступен.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gaming-green/10 border border-gaming-green/30 text-gaming-green text-sm font-semibold">
                    Следите за обновлениями
                  </div>
                </div>
              </div>
            </div>
          </section>
        </TabsContent>

        <TabsContent value="balance" className="mt-0">
          <section className="py-12">
            <div className="max-w-[1240px] mx-auto px-4">
              <div className="glass-panel rounded-lg p-6 space-y-6">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      Управление балансом
                    </p>
                    <h2 className="text-3xl font-bold">Баланс</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Пополняй или выводи средства с игрового счета.
                    </p>
                  </div>
                  <div className="pill flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Текущий баланс</span>
                    <strong className="text-xl" data-testid="balance-amount">
                      {balance} ₽
                    </strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                          Пополнение
                        </p>
                        <h3 className="text-lg font-bold">Внести средства</h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min="1"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        className="bg-black/30 border-white/10 h-11"
                        data-testid="input-deposit"
                      />
                      <Button
                        className="btn-gaming"
                        onClick={() => handleBalanceAction("deposit")}
                        data-testid="button-deposit"
                      >
                        Пополнить
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Сумма зачисляется мгновенно.
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/5 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                          Вывод
                        </p>
                        <h3 className="text-lg font-bold">Вывести средства</h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min="1"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                        className="bg-black/30 border-white/10 h-11"
                        data-testid="input-withdraw"
                      />
                      <Button
                        variant="ghost"
                        className="btn-ghost"
                        onClick={() => handleBalanceAction("withdraw")}
                        data-testid="button-withdraw"
                      >
                        Вывести
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Если средств не хватит, мы подскажем.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </TabsContent>
      </main>

      <Footer />

      <CaseModal
        caseItem={selectedCase}
        isOpen={isCaseModalOpen}
        onClose={handleCloseCaseModal}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleCloseAuth}
        initialTab={authTab}
      />

      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={handleCloseHistory}
      />
    </Tabs>
  );
}

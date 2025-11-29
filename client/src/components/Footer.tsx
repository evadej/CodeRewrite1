import { SiTelegram, SiDiscord, SiVk } from "react-icons/si";

export function Footer() {
  return (
    <footer className="py-12 mt-12 border-t border-white/5">
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-gradient-to-br from-gaming-orange to-gaming-green p-0.5">
                <div className="w-full h-full rounded-md bg-card flex items-center justify-center">
                  <span className="text-sm font-bold gradient-text">SC</span>
                </div>
              </div>
              <div className="font-bold text-lg">STEELS CASE</div>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Лучший сайт для открытия кейсов Rust. Честная игра, быстрые выплаты, 
              тысячи довольных игроков.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Навигация</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Главная</a>
              <a href="#catalog" className="hover:text-foreground transition-colors">Кейсы</a>
              <a href="#contract" className="hover:text-foreground transition-colors">Контракт</a>
              <a href="#upgrade" className="hover:text-foreground transition-colors">Апгрейд</a>
              <a href="#" className="hover:text-foreground transition-colors">FAQ</a>
              <a href="#" className="hover:text-foreground transition-colors">Поддержка</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Социальные сети</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#0088cc]/50 transition-all group"
                aria-label="Telegram"
                data-testid="link-telegram"
              >
                <SiTelegram className="w-5 h-5 text-muted-foreground group-hover:text-[#0088cc]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#5865F2]/50 transition-all group"
                aria-label="Discord"
                data-testid="link-discord"
              >
                <SiDiscord className="w-5 h-5 text-muted-foreground group-hover:text-[#5865F2]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#0077FF]/50 transition-all group"
                aria-label="VK"
                data-testid="link-vk"
              >
                <SiVk className="w-5 h-5 text-muted-foreground group-hover:text-[#0077FF]" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              Подписывайтесь на наши соцсети, чтобы не пропустить бонусы и акции
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 STEELS CASE. Все права защищены.</p>
          <p>Создано для сообщества Rust</p>
        </div>
      </div>
    </footer>
  );
}

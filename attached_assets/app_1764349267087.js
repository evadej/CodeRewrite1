(() => {
  const casesData = JSON.parse(document.getElementById("cases-data").textContent || "[]");

  const rarityOrder = ["common", "rare", "epic", "legendary"];
  const rarityLabel = {
    common: "Common",
    rare: "Rare",
    epic: "Epic",
    legendary: "Legendary",
  };

  const cases = casesData.map((c) => ({
    ...c,
    priceLabel: `${c.price} ₽`,
  }));

  const state = {
    filterRarity: "all",
    sort: "price-asc",
    user: { balance: 1250, history: [] },
    currentCase: null,
  };

  const els = {
    grid: document.getElementById("catalog-grid"),
    filters: document.getElementById("rarity-filters"),
    sort: document.getElementById("sort-select"),
    caseCount: document.getElementById("case-count"),
    historyCount: document.querySelectorAll("[data-history-count]"),
    balance: document.querySelectorAll("[data-balance]"),
    historyList: document.getElementById("history-list"),
    toast: document.getElementById("toast"),
    modal: document.getElementById("case-modal"),
    modalImage: document.querySelector("[data-case-image]"),
    modalTitle: document.querySelector("[data-case-title]"),
    modalNote: document.querySelector("[data-case-note]"),
    modalPrice: document.querySelector("[data-case-price]"),
    modalRarity: document.querySelector("[data-case-rarity]"),
    dropTable: document.getElementById("drop-table"),
    rouletteItems: document.getElementById("roulette-items"),
    authModal: document.getElementById("auth-modal"),
  };

  const formatRarity = (r) => rarityLabel[r] || r;

  const renderCards = () => {
    if (!els.grid) return;
    const list = applyFilters();
    els.grid.innerHTML = "";
    if (els.caseCount) els.caseCount.textContent = list.length;
    list.forEach((item) => {
      const card = document.createElement("a");
      card.href = `/case/${item.id}`;
      card.className = "styles__Teaser-sc-16cx2si-0 case-teaser";
      card.innerHTML = `
        <div class="styles__Image-sc-16cx2si-1 cPrpXy">
          <div class="BoxPicture-sc-22li9v-0 cxFfSw">
            <div class="styles__ImageWrapper-sc-1ltgceg-0 jsiILk BackImage-sc-1dux26y-0 cAwWFe">
              <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
          </div>
        </div>
        <div class="styles__Name-sc-16cx2si-3 hDsHPK">${item.name}</div>
        <div class="styles__BottomContainer-sc-16cx2si-4 iuPpZV">
          <div class="styles__Price-sc-16cx2si-5 ftFFwT">
            <div class="styles__Money-sc-fvc822-0 gawdHN">
              ${item.price}
              <div class="styles__Icon-sc-h5vgtd-0 emYpJf styles__Rouble-sc-d8wasp-0 kcrtLq">₽</div>
            </div>
          </div>
          <div class="chip rarity-chip">${formatRarity(item.rarity)}</div>
        </div>
      `;
      card.addEventListener("click", () => openCaseModal(item));
      els.grid.appendChild(card);
    });
  };

  const applyFilters = () => {
    let list = [...cases];
    if (state.filterRarity !== "all") {
      list = list.filter((c) => c.rarity === state.filterRarity);
    }
    list.sort((a, b) => {
      const sort = state.sort;
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "rarity-desc")
        return rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
      return 0;
    });
    return list;
  };

  const openCaseModal = (item) => {
    state.currentCase = item;
    els.modalImage.src = item.image;
    els.modalTitle.textContent = item.name;
    els.modalNote.textContent = item.tag;
    els.modalPrice.textContent = item.priceLabel;
    els.modalRarity.textContent = formatRarity(item.rarity);
    renderDropTable(item.drops);
    buildRoulette(item);
    toggleModal(els.modal, true);
  };

  const renderDropTable = (drops) => {
    els.dropTable.innerHTML = "";
    drops.forEach((drop) => {
      const row = document.createElement("div");
      row.className = "drop";
      row.innerHTML = `
        <div class="chance">${drop.chance}%</div>
        <div class="name">${drop.name}</div>
      `;
      els.dropTable.appendChild(row);
    });
  };

  const buildRoulette = (item) => {
    els.rouletteItems.innerHTML = "";
    item.drops.concat(item.drops).forEach((drop) => {
      const node = document.createElement("div");
      node.className = "roulette-item";
      node.textContent = drop.name;
      els.rouletteItems.appendChild(node);
    });
  };

  const openCase = async () => {
    const item = state.currentCase;
    if (!item) return;
    if (state.user.balance < item.price) {
      showToast("Недостаточно средств — пополните баланс.");
      return;
    }
    state.user.balance -= item.price;
    let drop = null;
    try {
      const resp = await fetch(`/api/open/${item.id}`, { method: "POST" });
      if (resp.ok) {
        const data = await resp.json();
        drop = data.drop;
      }
    } catch (e) {
      // fallback to client roll
    }
    if (!drop) {
      drop = item.drops[item.drops.length - 1];
    }
    state.user.history.push({ name: item.name, drop: drop.name });
    updateProfile();
    showToast(`Выпало: ${drop.name}`);
  };

  const updateProfile = () => {
    els.historyCount.forEach((n) => (n.textContent = state.user.history.length));
    els.balance.forEach((n) => (n.textContent = `${state.user.balance} ₽`));
    renderHistory();
  };

  const renderHistory = () => {
    const list = state.user.history.slice(-10).reverse();
    els.historyList.innerHTML = "";
    if (!list.length) {
      const empty = document.createElement("li");
      empty.textContent = "Пока нет открытий";
      els.historyList.appendChild(empty);
      return;
    }
    list.forEach((entry) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${entry.name}</span><span>${entry.drop}</span>`;
      els.historyList.appendChild(li);
    });
  };

  const bindFilters = () => {
    els.filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rarity]");
      if (!btn) return;
      state.filterRarity = btn.dataset.rarity;
      els.filters.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      renderCards();
    });
    els.sort.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCards();
    });
  };

  const bindScrollLinks = () => {
    document.querySelectorAll("[data-scroll]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        const target = btn.dataset.scroll;
        if (!target) return;
        event.preventDefault();
        const el = document.querySelector(target);
        if (!el) return;
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - 12,
          behavior: "smooth",
        });
      });
    });
  };

  const bindModals = () => {
    document.addEventListener("click", (e) => {
      if (e.target.dataset.close !== undefined || e.target.classList.contains("modal")) {
        document.querySelectorAll(".modal").forEach((m) => toggleModal(m, false));
      }
      if (e.target.dataset.open === "login" || e.target.dataset.open === "signup") {
        toggleModal(els.authModal, true);
        switchAuthTab(e.target.dataset.open);
      }
    });
    document.querySelectorAll("[data-open-case]").forEach((btn) =>
      btn.addEventListener("click", openCase)
    );
  };

  const switchAuthTab = (tab) => {
    document.querySelectorAll(".auth-tabs .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.authTab === tab);
    });
    document.querySelectorAll(".auth-form").forEach((form) => {
      form.classList.toggle("hidden", form.dataset.auth !== tab);
    });
  };

  const bindAuthForms = () => {
    document.querySelectorAll(".auth-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get("nick") || formData.get("email") || "player";
        state.user.name = name.toString();
        showToast(`Привет, ${state.user.name}!`);
        toggleModal(els.authModal, false);
      });
    });
    document.querySelectorAll("[data-auth-tab]").forEach((btn) =>
      btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab))
    );
  };

  const wireTopup = () => {
    document.querySelectorAll("[data-action='topup']").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.user.balance += 500;
        updateProfile();
        showToast("Баланс пополнен на 500 ₽ (демо)");
      })
    );
  };

  const animateButtons = () => {
    document.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("mouseenter", () => (btn.style.transform = "scale(1.02)"));
      btn.addEventListener("mouseleave", () => (btn.style.transform = "scale(1)"));
    });
  };

  const randomizeOnline = () => {
    const nodes = document.querySelectorAll("[data-online]");
    let base = Number(nodes[0]?.textContent) || 96;
    setInterval(() => {
      const swing = Math.floor(Math.random() * 5);
      const direction = Math.random() > 0.5 ? 1 : -1;
      base = Math.max(42, base + swing * direction);
      nodes.forEach((n) => (n.textContent = base));
    }, 3600);
  };

  const toggleModal = (modal, open) => {
    modal.classList.toggle("hidden", !open);
    modal.setAttribute("aria-hidden", open ? "false" : "true");
  };

  const showToast = (text) => {
    const toast = els.toast;
    toast.textContent = text;
    toast.style.display = "block";
    setTimeout(() => (toast.style.display = "none"), 2200);
  };

  renderCards();
  bindFilters();
  bindScrollLinks();
  bindModals();
  bindAuthForms();
  wireTopup();
  updateProfile();
  randomizeOnline();
  animateButtons();
})();

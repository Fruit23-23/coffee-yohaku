/* 珈琲と余白 - prototype JS (v4) */
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  // ===== Header: mobile menu =====
  const hamburger = $("#hamburger");
  const mobileMenu = $("#mobileMenu");
  if(hamburger && mobileMenu){
    const toggle = () => {
      const expanded = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("is-open", !expanded);
    };
    hamburger.addEventListener("click", toggle);
    mobileMenu.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if(a){
        hamburger.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if(e.key === "Escape"){
        hamburger.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("is-open");
      }
    });
  }

  // ===== ENTRY (Cafe1894風: ENTER押下→扉が開く) =====
  const entry = $("#entry");
  const enterBtn = $("#enterBtn");
  if(entry){
    const key = "kty_entry_played_v4";
    const played = sessionStorage.getItem(key);

    const openEntry = () => {
      entry.classList.add("is-open");
      // アニメーション完了後に非表示
      window.setTimeout(() => {
        entry.classList.add("is-done");
        entry.setAttribute("aria-hidden", "true");
        sessionStorage.setItem(key, "1");
      }, 950);
    };

    if(!played){
      entry.setAttribute("aria-hidden", "false");
      window.setTimeout(() => entry.classList.add("is-ready"), 50);
      if(enterBtn){
        enterBtn.addEventListener("click", openEntry);
        enterBtn.addEventListener("keydown", (e) => {
          if(e.key === "Enter" || e.key === " "){
            e.preventDefault();
            openEntry();
          }
        });
        window.setTimeout(() => enterBtn.focus(), 120);
      }else{
        window.setTimeout(openEntry, 600);
      }
    }else{
      entry.classList.add("is-done");
      entry.setAttribute("aria-hidden", "true");
    }
  }

  // ===== Home: KV slider =====
  const hero = $(".hero");
  if(hero){
    const track = $(".slides", hero);
    const slides = $$(".slide", hero);
    const prev = $(".hero-prev", hero);
    const next = $(".hero-next", hero);
    let i = 0;

    const show = (n) => {
      if(!track || !slides.length) return;
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(${-100 * i}%)`;
    };

    prev?.addEventListener("click", () => show(i - 1));
    next?.addEventListener("click", () => show(i + 1));

    window.setInterval(() => show(i + 1), 5200);
    show(0);
  }

  // ===== Menu: tabs（紙モーションは無し） =====
  const tabs = $$(".tab");
  const panels = $$(".panel");

  const setActiveTab = (name) => {
    tabs.forEach(btn => {
      const active = btn.dataset.tab === name;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("is-active", active);
    });
    panels.forEach(p => {
      const active = p.dataset.panel === name;
      p.classList.toggle("is-active", active);
      p.hidden = !active;
    });
  };

  if(tabs.length){
    tabs.forEach(btn => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.tab;
        if(!name) return;
        setActiveTab(name);
      });
    });
    setActiveTab("lunch");
  }

  // ===== Page up =====
  const pageUp = $("#pageUp");
  if(pageUp){
    pageUp.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

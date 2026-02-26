/* =========================
   PageTop 制御
========================= */
function setupPageTop() {
  const pageTopEl = document.querySelector(".pageTopBtn");
  const footer = document.querySelector(".footer");

  if (!pageTopEl || !footer) return;

  const ROOT_FONT_SIZE = parseFloat(
    getComputedStyle(document.documentElement).fontSize
  );

  const DESKTOP_REM = 6.2;
  const TABLET_VW = 6.889;
  const SP_REM = 1.875;

  pageTopEl.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const getBaseBottomPx = () => {
    const w = window.innerWidth;

    if (w <= 767) {
      return SP_REM * ROOT_FONT_SIZE;
    }

    if (w <= 1440) {
      return (w * TABLET_VW) / 100;
    }

    return DESKTOP_REM * ROOT_FONT_SIZE;
  };

  const updatePageTopPosition = () => {
    const footerRect = footer.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    let bottomPx = getBaseBottomPx();

    if (footerRect.top < windowHeight) {
      bottomPx += windowHeight - footerRect.top;
    }

    pageTopEl.style.bottom = bottomPx / ROOT_FONT_SIZE + "rem";
  };

  window.addEventListener("scroll", updatePageTopPosition, { passive: true });
  window.addEventListener("resize", updatePageTopPosition);
  updatePageTopPosition();
}

/* =========================
   スムーススクロール
========================= */
function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      if (!href || link.classList.contains("pageTopBtn")) return;

      e.preventDefault();

      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      const position =
        target.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    });
  });
}

/* =========================
   PageTop 表示トリガー
========================= */
function setupPageTopTrigger() {
  const items = document.querySelectorAll(".pageTopBtn");
  const trigger = document.getElementById("trigger");

  if (!trigger || items.length === 0) return;

  let ticking = false;

  const onScroll = () => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
      const rect = trigger.getBoundingClientRect();

      if (rect.top < window.innerHeight) {
        items.forEach((item) => item.classList.add("active"));
      } else {
        items.forEach((item) => item.classList.remove("active"));
      }

      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* =========================
   初期化
========================= */
document.addEventListener("DOMContentLoaded", () => {
  setupPageTop();
  setupSmoothScroll();
  setupPageTopTrigger();
});
/* 換頁切出動畫：點站內連結時先播放滑出，再跳到下一頁 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || e.defaultPrevented || reduceMotion.matches) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    const href = link.getAttribute("href");
    if (!/^[\w-]+\.html(\?.*)?$/.test(href)) return; // 只處理站內頁面

    e.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => { window.location.href = link.href; }, 180);
  });

  // 按「上一頁」回來時，把滑出狀態清掉，避免畫面空白
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
  });
})();

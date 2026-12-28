(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const list = document.getElementById("links");
  const links = Array.isArray(window.SITE_LINKS) ? window.SITE_LINKS : [];
  if (!list || !links.length) return;

  list.replaceChildren(
    ...links.map((link, index) => {
      const item = document.createElement("a");
      item.className = "link";
      item.href = link.href;
      item.dataset.id = link.id || "";
      if (link.external) {
        item.target = "_blank";
        item.rel = "noopener noreferrer";
      }

      const num = document.createElement("span");
      num.className = "link__num";
      num.textContent = String(index + 1).padStart(2, "0");

      const copy = document.createElement("span");
      copy.className = "link__copy";

      const title = document.createElement("span");
      title.className = "link__title";
      title.textContent = link.title;

      const subtitle = document.createElement("span");
      subtitle.className = "link__sub";
      subtitle.textContent = link.subtitle || "";

      copy.append(title, subtitle);

      const go = document.createElement("span");
      go.className = "link__go";
      go.setAttribute("aria-hidden", "true");
      go.textContent = link.external ? "↗" : "→";

      item.append(num, copy, go);
      return item;
    })
  );
})();

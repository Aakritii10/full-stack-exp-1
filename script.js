(() => {
  const todayEl = document.getElementById("today");
  if (todayEl) {
    const now = new Date();
    todayEl.textContent = now.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  }

  const repoLink = document.getElementById("repoLink");
  if (repoLink) {
    // Best-effort: if this is served from GitHub Pages later, show that URL.
    // Otherwise keep it as plain text.
    const href = window.location.href;
    if (href.includes("github.io")) {
      repoLink.href = href;
      repoLink.textContent = href;
    } else {
      repoLink.href = "https://github.com/";
      repoLink.textContent = "https://github.com/";
    }
  }
})();

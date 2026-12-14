const items = [
  { title: "Crocodile Dash", desc: "Flappy-style browser game published on itch.io.", badge: "GAME // LIVE", note: "Built with fast arcade loop and zero-coin focus." },
  { title: "Harborline Invoice AI", desc: "Web app deployed live on Vercel.", badge: "WEB // VERCEL", note: "Deployed directly from repository workflow." },
  { title: "Mirkuk News", desc: "Static web project live on GitHub Pages.", badge: "WEB // PAGES", note: "Clean fast-loading front-end build." }
];

const list = document.getElementById("shipped-list");
const noteBox = document.getElementById("build-note");

if (list) {
  items.forEach((it) => {
    const row = document.createElement("div");
    row.className = "ship-item";
    row.innerHTML = "<div><h3>" + it.title + "</h3><p>" + it.desc + "</p></div><span class='ship-badge'>" + it.badge + "</span>";
    row.addEventListener("click", () => {
      if (noteBox) {
        noteBox.hidden = false;
        noteBox.innerHTML = "<strong>" + it.title + ":</strong> " + it.note;
      }
    });
    list.appendChild(row);
  });
}

const copyBtn = document.getElementById("copy-url");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy Link"), 1500);
    } catch {
      copyBtn.textContent = "Failed";
    }
  });
}

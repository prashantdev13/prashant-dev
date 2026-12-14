const items = [
  { title: "Crocodile Dash", desc: "Fast-paced browser arcade game published on itch.io.", badge: "GAME // ITCH.IO", note: "Built for quick replayability and clean browser play." },
  { title: "Pulse Shift", desc: "Interactive browser build focused on timing and motion.", badge: "WEB // BUILD", note: "Lightweight front-end experiment crafted with AI workflows." }
];

const list = document.getElementById("shipped-list");
const noteBox = document.getElementById("build-note");

if (list) {
  list.innerHTML = "";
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

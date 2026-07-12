// 作品データ: 追加するときはこの配列にオブジェクトを足すだけ
const WORKS = [
  {
    src: "image/work-steampunk.png",
    title: "AI活用セミナー告知バナー",
    desc: "スチームパンクの世界観で目を引くリッチテイスト",
    tags: ["スチームパンク", "セミナー告知"],
  },
  {
    src: "image/work-pastel.png",
    title: "AI活用セミナー告知バナー",
    desc: "パステル×シュルレアリスムのアート系テイスト",
    tags: ["パステル", "セミナー告知"],
  },
  {
    src: "image/work-business.png",
    title: "AI活用セミナー告知バナー",
    desc: "情報がすっと入るビジネス系フラットテイスト",
    tags: ["ビジネス", "SNS向け"],
  },
];

const grid = document.getElementById("works-grid");
const filters = document.getElementById("filters");

// タグ一覧を作品データから収集
const allTags = ["すべて", ...new Set(WORKS.flatMap(w => w.tags))];

function renderFilters() {
  filters.innerHTML = allTags
    .map((t, i) => `<button class="filter-btn${i === 0 ? " active" : ""}" data-tag="${t}">${t}</button>`)
    .join("");
}

function renderWorks() {
  grid.innerHTML = WORKS.map(w => `
    <div class="card" data-tags="${w.tags.join(",")}">
      <img src="${w.src}" alt="${w.title}（${w.tags[0]}）" loading="lazy">
      <div class="meta">
        <h3>${w.title}</h3>
        <p class="desc">${w.desc}</p>
        <div>${w.tags.map(t => `<span class="badge">${t}</span>`).join("")}</div>
      </div>
    </div>
  `).join("");
}

function applyFilter(tag) {
  document.querySelectorAll("#works-grid .card").forEach(card => {
    const tags = card.dataset.tags.split(",");
    card.classList.toggle("hidden", tag !== "すべて" && !tags.includes(tag));
  });
}

renderFilters();
renderWorks();

filters.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  applyFilter(btn.dataset.tag);
});

// ライトボックス
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");

document.addEventListener("click", e => {
  const img = e.target.closest("#works-grid img, .compare img");
  if (img) {
    lbImg.src = img.src;
    lb.style.display = "flex";
  }
});
lb.addEventListener("click", () => { lb.style.display = "none"; });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") lb.style.display = "none";
});

document.addEventListener("DOMContentLoaded", () => {
  // 1-click copy buttons for quick-start terminal blocks
  document.querySelectorAll(".code-block").forEach((block) => {
    const pre = block.querySelector("pre");
    if (!pre) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy command");

    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1600);
      } catch {
        btn.textContent = "Select text";
      }
    });

    block.appendChild(btn);
  });

  // Interactive benchmark chart switcher on VelocityDB page
  const benchRoot = document.getElementById("vdb-bench-visual");
  if (!benchRoot) return;

  const datasets = {
    "p16-get": {
      title: "Pipelined GET (c=50, P=16, 500k ops) — Median Latency P50 & P99",
      unit: "ms (lower is faster)",
      vdbLabel: "VelocityDB (P50: 0.991 ms | P99: 8.927 ms)",
      redisLabel: "Redis 7.0.15 (P50: 1.247 ms | P99: 9.127 ms)",
      vdbVal: 0.991,
      redisVal: 1.247,
      max: 1.4,
    },
    "p16-set": {
      title: "Pipelined SET (c=50, P=16, 500k ops) — Median Latency P50",
      unit: "ms (lower is faster)",
      vdbLabel: "VelocityDB (P50: 0.831 ms | 294,985 RPS)",
      redisLabel: "Redis 7.0.15 (P50: 1.311 ms | 433,276 RPS)",
      vdbVal: 0.831,
      redisVal: 1.311,
      max: 1.5,
    },
    "p50-get": {
      title: "High-Concurrency GET (c=150, P=50, 1M ops) — Avg Latency",
      unit: "ms (lower is faster)",
      vdbLabel: "VelocityDB (Avg: 7.735 ms | P50: 5.935 ms | 664,011 RPS)",
      redisLabel: "Redis 7.0.15 (Avg: 8.308 ms | P50: 8.023 ms | 768,049 RPS)",
      vdbVal: 7.735,
      redisVal: 8.308,
      max: 9.5,
    },
    "p1-set": {
      title: "Single-Command SET (c=50, P=1, 100k ops) — Throughput RPS",
      unit: "RPS (higher is faster)",
      vdbLabel: "VelocityDB (25,145 RPS | P50: 0.879 ms)",
      redisLabel: "Redis 7.0.15 (37,313 RPS | P50: 0.671 ms)",
      vdbVal: 25145,
      redisVal: 37313,
      max: 42000,
    },
  };

  const titleEl = document.getElementById("bench-chart-title");
  const vdbTextEl = document.getElementById("bench-vdb-text");
  const redisTextEl = document.getElementById("bench-redis-text");
  const vdbBarEl = document.getElementById("bench-vdb-bar");
  const redisBarEl = document.getElementById("bench-redis-bar");

  function renderBench(key) {
    const d = datasets[key];
    if (!d) return;
    titleEl.textContent = `${d.title} · ${d.unit}`;
    vdbTextEl.textContent = d.vdbLabel;
    redisTextEl.textContent = d.redisLabel;
    vdbBarEl.style.width = `${Math.min(100, (d.vdbVal / d.max) * 100)}%`;
    redisBarEl.style.width = `${Math.min(100, (d.redisVal / d.max) * 100)}%`;
  }

  benchRoot.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      benchRoot.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderBench(btn.dataset.bench);
    });
  });

  renderBench("p16-get");
});

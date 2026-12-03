(function () {
  const C = window.KSP_CONFIG, R = window.KSPRender;
  const connected = C.APPS_SCRIPT_URL && /^https:\/\/script\.google\.com\//.test(C.APPS_SCRIPT_URL);
  const $ = id => document.getElementById(id);
  let rows = [], demo = false;

  $("yr").textContent = KSP.TAHUN;
  $("demoWrap").hidden = connected;

  /* ---------- log masuk ---------- */
  const saved = sessionStorage.getItem("ksp-key");
  if (saved && connected) load(saved);

  $("loginForm").onsubmit = e => { e.preventDefault(); load($("key").value.trim()); };
  $("btnDemo").onclick = () => { demo = true; rows = sample(); show(); };
  $("btnLogout").onclick = () => { sessionStorage.removeItem("ksp-key"); location.reload(); };
  $("btnReload").onclick = () => demo ? show() : load(sessionStorage.getItem("ksp-key"));

  function load(key) {
    if (!connected) { $("loginErr").textContent = "URL Web App belum ditetapkan dalam assets/config.js."; return; }
    $("loginErr").textContent = "Memuatkan…";
    fetch(`${C.APPS_SCRIPT_URL}?action=list&tahun=${KSP.TAHUN}&key=${encodeURIComponent(key)}`)
      .then(r => r.json()).then(res => {
        if (!res.ok) throw new Error(res.error || "Ralat");
        sessionStorage.setItem("ksp-key", key);
        rows = res.rows || [];
        $("loginErr").textContent = "";
        show();
      }).catch(err => { sessionStorage.removeItem("ksp-key"); $("loginErr").textContent = err.message === "Kunci tidak sah" ? "Kunci Admin tidak sah." : "Gagal memuatkan: " + err.message; });
  }

  /* ---------- paparan utama ---------- */
  function show() {
    $("login").hidden = true; $("app").hidden = false; $("demoBanner").hidden = !demo;
    $("lastLoad").textContent = "Dikemas kini: " + new Date().toLocaleString("ms-MY");
    rows.forEach(r => { r.comp = KSP.computeAll(r.data); });
    cards(); heat(); rumusan(); audit();
  }

  const byCampus = () => {
    const m = {}; rows.forEach(r => { m[r.kampus] = r; });
    const list = [...new Set([...(C.KAMPUS || []), ...rows.map(r => r.kampus)])];
    return list.map(k => ({ kampus: k, row: m[k] }));
  };

  function cards() {
    const all = byCampus(), done = all.filter(x => x.row).length;
    const kpis = KSP.indicators().filter(i => i.kpi);
    const meet = kpis.map(i => {
      const vals = rows.map(r => KSP.achievement(i.block, r.data, r.comp)).filter(v => v !== null);
      return { i, n: vals.length, ok: vals.filter(v => v >= i.target).length };
    });
    const totOk = meet.reduce((a, m) => a + m.ok, 0), totN = meet.reduce((a, m) => a + m.n, 0);
    $("cards").innerHTML = `
      <div class="card"><div class="card-k">Kampus sudah hantar</div><div class="card-v">${done}<small> / ${all.length}</small></div>
        <div class="bar"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></div></div>
      <div class="card"><div class="card-k">Belum hantar</div><div class="card-v">${all.length - done}</div>
        <div class="small muted clamp">${all.filter(x => !x.row).map(x => R.esc(x.kampus.replace("ADTEC JTM Kampus ", ""))).join(", ") || "Semua sudah hantar"}</div></div>
      <div class="card"><div class="card-k">KPI mencapai sasaran</div><div class="card-v">${totN ? Math.round(totOk / totN * 100) : 0}%</div>
        <div class="small muted">${totOk} daripada ${totN} keputusan KPI kampus</div></div>
      <div class="card"><div class="card-k">Hantaran terkini</div><div class="card-v small-v">${rows.length ? R.esc(latest().kampus.replace("ADTEC JTM Kampus ", "")) : "–"}</div>
        <div class="small muted">${rows.length ? R.esc(latest().time) : ""}</div></div>`;
  }
  const latest = () => rows.slice().sort((a, b) => String(b.time).localeCompare(String(a.time)))[0];

  function heat() {
    const scope = $("scope").value, q = $("q").value.toLowerCase(), showSel = $("show").value;
    const inds = KSP.indicators().filter(i => scope === "all" || i.kpi);
    let list = byCampus().filter(x => x.kampus.toLowerCase().includes(q));
    if (showSel === "done") list = list.filter(x => x.row);
    if (showSel === "pending") list = list.filter(x => !x.row);
    let h = `<thead><tr><th class="rowh">Kampus</th><th>Status</th>${inds.map(i => `<th title="${R.esc(i.block.title)}">${R.esc(i.label)}<br><small>Sasaran ${i.target !== undefined ? i.target + "%" : "–"}</small></th>`).join("")}<th></th></tr></thead><tbody>`;
    list.forEach(x => {
      if (!x.row) { h += `<tr class="pending"><th class="rowh">${R.esc(x.kampus)}</th><td><span class="tag">Belum hantar</span></td>${inds.map(() => "<td></td>").join("")}<td></td></tr>`; return; }
      h += `<tr><th class="rowh">${R.esc(x.kampus)}<div class="small muted">${R.esc(x.row.penyedia || "")}</div></th><td><span class="tag ok">Dihantar</span><div class="small muted">${R.esc(x.row.time || "")}</div></td>` +
        inds.map(i => { const v = KSP.achievement(i.block, x.row.data, x.row.comp); return `<td class="hc ${R.statusClass(v, i.target)}">${v === null ? "–" : v.toFixed(1) + "%"}</td>`; }).join("") +
        `<td><button class="btn tiny" data-view="${R.esc(x.kampus)}">Lihat laporan</button></td></tr>`;
    });
    // purata
    if (rows.length) {
      h += `<tr class="total"><th class="rowh">Purata semua kampus</th><td></td>` + inds.map(i => {
        const vals = rows.map(r => KSP.achievement(i.block, r.data, r.comp)).filter(v => v !== null);
        const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
        return `<td class="hc ${R.statusClass(avg, i.target)}">${avg === null ? "–" : avg.toFixed(1) + "%"}</td>`;
      }).join("") + `<td></td></tr>`;
    }
    $("heat").innerHTML = h + "</tbody>";
  }
  ["q", "scope", "show"].forEach(id => $(id).addEventListener("input", heat));

  function rumusan() {
    const opts = KSP.getBlock("rumusan").options, n = rows.length || 1;
    $("rumusan").innerHTML = opts.map((o, k) => {
      const c = rows.filter(r => r.data.rumusan === o).length;
      return `<div class="hbar"><div class="hbar-l">${R.esc(o)}</div><div class="hbar-t"><i class="c${k}" style="width:${c / n * 100}%"></i></div><div class="hbar-v">${c}</div></div>`;
    }).join("") + `<div class="hbar"><div class="hbar-l muted">Tidak dinyatakan</div><div class="hbar-t"><i class="c3" style="width:${rows.filter(r => !r.data.rumusan).length / n * 100}%"></i></div><div class="hbar-v">${rows.filter(r => !r.data.rumusan).length}</div></div>`;
  }

  function audit() {
    const s = p => rows.reduce((a, r) => a + (r.comp[p] || 0), 0);
    const items = [
      ["Aduan selesai", s("aduan_ringkas.sum.selesai")], ["Aduan tidak selesai", s("aduan_ringkas.sum.tidak")],
      ["OFI audit dalam", s("audit_dalam.sum.ofi")], ["NCR audit dalam", s("audit_dalam.sum.ncr")],
      ["OFI audit luar", s("audit_luar.sum.ofi")], ["NCR audit luar", s("audit_luar.sum.ncr")]
    ];
    $("audit").innerHTML = `<div class="minis">${items.map(([k, v]) => `<div class="mini"><div class="mini-v">${v.toLocaleString("ms-MY")}</div><div class="small muted">${k}</div></div>`).join("")}</div>`;
  }

  /* ---------- laporan penuh kampus ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-view]"); if (!b) return;
    const r = rows.find(x => x.kampus === b.dataset.view); if (!r) return;
    $("reportBody").innerHTML =
      `<div class="rep-head"><h1>LAPORAN KAJIAN SEMULA PENGURUSAN (KSP) TAHUN ${KSP.TAHUN}</h1><div>NAMA KAMPUS: <b>${R.esc(r.kampus)}</b></div>
       <div class="small muted">No. rujukan ${R.esc(r.ref || "")} · Dihantar ${R.esc(r.time || "")}</div></div>` +
      KSP.SECTIONS.map(s => R.section(s, r.data, "view")).join("");
    R.refreshCalcs($("reportBody"), r.data);
    $("report").hidden = false; $("app").hidden = true; window.scrollTo(0, 0);
  });
  $("btnBack").onclick = () => { $("report").hidden = true; $("app").hidden = false; };
  $("btnPrint").onclick = () => window.print();

  /* ---------- muat turun ---------- */
  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  }
  $("btnCsv").onclick = () => {
    const inds = KSP.indicators();
    const head = ["Kampus", "Status", "No Rujukan", "Tarikh Hantar", "Penyedia", "Emel", ...inds.map(i => i.label + " (%)"), "Rumusan SPK"];
    const lines = [head];
    byCampus().forEach(x => {
      const r = x.row;
      lines.push(r ? [x.kampus, "Dihantar", r.ref, r.time, r.penyedia, r.emel,
        ...inds.map(i => { const v = KSP.achievement(i.block, r.data, r.comp); return v === null ? "" : v.toFixed(1); }), r.data.rumusan || ""]
        : [x.kampus, "Belum hantar"]);
    });
    const csv = "﻿" + lines.map(l => l.map(c => `"${String(c === undefined ? "" : c).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    download(`Ringkasan_KSP_${KSP.TAHUN}.csv`, csv, "text/csv");
  };
  $("btnJson").onclick = () => download(`Data_KSP_${KSP.TAHUN}.json`, JSON.stringify(rows.map(({ comp, ...r }) => r), null, 1), "application/json");

  /* ---------- data contoh (demo) ---------- */
  function sample() {
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const ri = (a, b) => Math.round(a + rnd() * (b - a));
    return (C.KAMPUS || []).slice(1, 13).map((k, idx) => {
      const d = { "asas.kampus": k, "asas.tahun": KSP.TAHUN, "asas.penyedia": "Pegawai Contoh " + (idx + 1), "asas.emel": "contoh@jtm.gov.my" };
      [["kpi1", 300], ["kpi2", 600], ["kpi4", 250], ["kpi5", 60], ["k1", 500], ["k2", 300]].forEach(([id, base]) => ["s1", "s2"].forEach(s => {
        const x = ri(base * .8, base * 1.2); d[`${id}.${s}_x`] = x; d[`${id}.${s}_y`] = Math.min(x, Math.round(x * (0.5 + rnd() * 0.55)));
      }));
      ["pp3", "pp4", "pp5", "kpi3", "k5", "k6"].forEach(id => { const x = ri(50, 4000); d[`${id}.a_x`] = x; d[`${id}.a_y`] = Math.round(x * (0.8 + rnd() * 0.25)); });
      d["pp1.pct"] = rnd() > .2 ? 100 : 0; d["pp2.pct"] = rnd() > .15 ? 100 : 0;
      d["kpi6.pct"] = ri(80, 99); d["k3.pct"] = ri(85, 100); d["k4.dicerap"] = ri(14, 20);
      d["jawatan.lulus"] = 120; d["jawatan.isi"] = ri(95, 120); d["kewangan.asal"] = 5000000; d["kewangan.belanja"] = ri(4200000, 5000000);
      d["aduan_ringkas.0.selesai"] = ri(0, 12); d["aduan_ringkas.1.tidak"] = ri(0, 2);
      d["audit_dalam.__n"] = 2; d["audit_dalam.0.klausa"] = "9.2"; d["audit_dalam.0.ofi"] = ri(0, 3); d["audit_dalam.0.ncr"] = ri(0, 2);
      d["audit_dalam.1.klausa"] = "7.1.3"; d["audit_dalam.1.ofi"] = ri(0, 2); d["audit_dalam.1.ncr"] = ri(0, 1);
      d.rumusan = KSP.getBlock("rumusan").options[ri(0, 1)];
      return { kampus: k, ref: `KSP${KSP.TAHUN}-${String(idx + 1).padStart(3, "0")}`, penyedia: d["asas.penyedia"], emel: d["asas.emel"], time: `0${ri(1, 9)}/12/${KSP.TAHUN} 10:${ri(10, 59)}`, data: d };
    });
  }
})();

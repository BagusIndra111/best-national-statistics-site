// Statistik Indonesia — SVG charts, built in code, no libraries, no network.
// Each builder returns an SVG string. All charts are responsive via viewBox.

function fmt(n, digits = 1) {
  return Number(n).toLocaleString("en-US", { maximumFractionDigits: digits });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Vertical bar chart. values: [{label, value}], highlightIndex: bar to colour accent.
export function barChart(values, { width = 640, height = 260, unit = "", highlightIndex = -1, color = "#0e7c7b", accent = "#c8102e", decimals = 1 } = {}) {
  const padL = 44, padR = 10, padT = 26, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const min = Math.min(0, ...values.map((v) => v.value));
  const max = Math.max(...values.map((v) => v.value));
  const span = max - min || 1;
  const zeroY = padT + (h * (max - 0)) / span;
  const bw = w / values.length;
  let bars = "";
  values.forEach((v, i) => {
    const x = padL + i * bw + bw * 0.18;
    const bw2 = bw * 0.64;
    const y = padT + (h * (max - v.value)) / span;
    const top = Math.min(y, zeroY);
    const bh = Math.max(1, Math.abs(zeroY - y));
    const fill = i === highlightIndex ? accent : color;
    const label = v.value < 0 ? fmt(v.value, decimals) : fmt(v.value, decimals);
    bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw2.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(v.label)}: ${label}${unit}</title></rect>`;
    bars += `<text x="${(x + bw2 / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" fill="#334155">${label}</text>`;
    bars += `<text x="${(x + bw2 / 2).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748b">${esc(v.label)}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + h * (1 - f);
    const val = min + span * f;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${fmt(val, decimals)}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${grid}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="#94a3b8" stroke-width="1"/>${bars}</svg>`;
}

// Line chart with dots. values: [{label, value}]
export function lineChart(values, { width = 640, height = 260, unit = "", decimals = 1, color = "#0b2a4a" } = {}) {
  const padL = 48, padR = 14, padT = 26, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const min = Math.min(...values.map((v) => v.value));
  const max = Math.max(...values.map((v) => v.value));
  const span = max - min || 1;
  const lo = min - span * 0.08, hi = max + span * 0.08;
  const px = (i) => padL + (w * i) / (values.length - 1);
  const py = (v) => padT + (h * (hi - v)) / (hi - lo);
  const pts = values.map((v, i) => `${px(i).toFixed(1)},${py(v.value).toFixed(1)}`).join(" ");
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + h * (1 - f);
    const val = lo + (hi - lo) * f;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${fmt(val, decimals)}</text>`;
  }).join("");
  const dots = values.map((v, i) => {
    const last = i === values.length - 1;
    return `<circle cx="${px(i).toFixed(1)}" cy="${py(v.value).toFixed(1)}" r="${last ? 5 : 3.5}" fill="${last ? "#c8102e" : color}"><title>${esc(v.label)}: ${fmt(v.value, decimals)}${unit}</title></circle>`
      + (i % 2 === 0 || last ? `<text x="${px(i).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748b">${esc(v.label)}</text>` : "");
  }).join("");
  const lastVal = values[values.length - 1];
  const lastTag = `<text x="${px(values.length - 1).toFixed(1)}" y="${(py(lastVal.value) - 10).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="#c8102e">${fmt(lastVal.value, decimals)}${unit}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block">${grid}<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${lastTag}</svg>`;
}

// Horizontal bar list (for rankings). values: [{label, value, suffix}]
export function hbarList(values, { max = null, unit = "", color = "#0e7c7b" } = {}) {
  const top = max ?? Math.max(...values.map((v) => v.value));
  return values.map((v) => {
    const pct = Math.max(2, (v.value / top) * 100);
    return `<div class="hbar-row"><span class="hbar-label">${esc(v.label)}</span><span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span><span class="hbar-value">${fmt(v.value)}${unit}</span></div>`;
  }).join("");
}

// Donut for a two-part split. parts: [{label, value, color}]
export function donut(parts, { size = 180 } = {}) {
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const r = 70, c = 2 * Math.PI * r;
  let off = 0;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const dash = `${(frac * c).toFixed(1)} ${(c - frac * c).toFixed(1)}`;
    const s = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${p.color}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${(-off * c).toFixed(1)}" transform="rotate(-90 90 90)"><title>${esc(p.label)}: ${fmt(p.value, 1)}%</title></circle>`;
    off += frac;
    return s;
  }).join("");
  const legend = parts.map((p) => `<div class="donut-legend-item"><span class="donut-dot" style="background:${p.color}"></span>${esc(p.label)} — <strong>${fmt(p.value, 1)}%</strong></div>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 180 180" width="${size}" height="${size}" role="img" aria-label="Donut chart">${arcs}<text x="90" y="86" text-anchor="middle" font-size="22" font-weight="700" fill="#0b2a4a">${fmt(parts[0].value, 1)}%</text><text x="90" y="106" text-anchor="middle" font-size="11" fill="#64748b">${esc(parts[0].label)}</text></svg><div class="donut-legend">${legend}</div></div>`;
}

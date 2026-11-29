// NusaStat — small SVG charts, drawn by hand, no library.
// Every function returns an SVG string. All numbers come from data.js;
// nothing here fetches anything.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ESC[c]);
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / p;
  const m = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return m * p;
}

function gridlines(max, height, top, bottom, width, left, right, fmt) {
  const steps = 4;
  let out = '';
  for (let i = 0; i <= steps; i++) {
    const v = (max * i) / steps;
    const y = top + height - (height * i) / steps;
    out += `<line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" stroke="#e3e0d5" stroke-width="1"/>`;
    out += `<text x="${left - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7280">${fmt(v)}</text>`;
  }
  return out;
}

// Vertical bar chart. values: [{label, value}], valueFmt formats a value.
export function barChart(values, { height = 240, color = '#0b5d3b', valueFmt = (v) => String(v), unit = '' } = {}) {
  const W = 640;
  const H = height;
  const left = 56;
  const right = 12;
  const top = 26;
  const bottom = 30;
  const innerW = W - left - right;
  const innerH = H - top - bottom;
  const max = niceMax(Math.max(...values.map((v) => v.value)) * 1.08);
  const bw = innerW / values.length;
  const barW = Math.min(44, bw * 0.62);
  let bars = '';
  values.forEach((v, i) => {
    const h = (innerH * v.value) / max;
    const x = left + i * bw + (bw - barW) / 2;
    const y = top + innerH - h;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#1c2420">${esc(valueFmt(v.value))}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(top + innerH + 18).toFixed(1)}" text-anchor="middle" font-size="11" fill="#6b7280">${esc(v.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang ${esc(unit)}" class="chart">
${gridlines(max, innerH, top, bottom, W, left, right, (v) => valueFmt(v))}
${bars}
<line x1="${left}" y1="${top + innerH}" x2="${W - right}" y2="${top + innerH}" stroke="#9aa39c" stroke-width="1"/>
</svg>`;
}

// Line chart with dots and value labels.
export function lineChart(values, { height = 240, color = '#0b5d3b', valueFmt = (v) => String(v), unit = '', zeroLine = true } = {}) {
  const W = 640;
  const H = height;
  const left = 56;
  const right = 16;
  const top = 26;
  const bottom = 30;
  const innerW = W - left - right;
  const innerH = H - top - bottom;
  const vals = values.map((v) => v.value);
  let lo = Math.min(0, ...vals);
  let hi = Math.max(...vals);
  if (hi - lo < 1e-9) hi = lo + 1;
  const pad = (hi - lo) * 0.15;
  hi += pad;
  lo -= pad;
  const x = (i) => left + (innerW * i) / (values.length - 1);
  const y = (v) => top + innerH - ((v - lo) / (hi - lo)) * innerH;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v.value).toFixed(1)}`).join(' ');
  let dots = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v.value).toFixed(1)}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(v.value) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#1c2420">${esc(valueFmt(v.value))}</text>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(top + innerH + 18).toFixed(1)}" text-anchor="middle" font-size="11" fill="#6b7280">${esc(v.label)}</text>`;
  });
  const zero = zeroLine && lo < 0 && hi > 0
    ? `<line x1="${left}" y1="${y(0).toFixed(1)}" x2="${W - right}" y2="${y(0).toFixed(1)}" stroke="#d97706" stroke-width="1" stroke-dasharray="4 3"/>`
    : '';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis ${esc(unit)}" class="chart">
<line x1="${left}" y1="${top}" x2="${left}" y2="${top + innerH}" stroke="#e3e0d5" stroke-width="1"/>
<line x1="${left}" y1="${top + innerH}" x2="${W - right}" y2="${top + innerH}" stroke="#9aa39c" stroke-width="1"/>
${zero}
<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
${dots}
</svg>`;
}

// Donut chart with a legend list. segments: [{name, value, color}].
export function donutChart(segments, { size = 220, hole = 0.62 } = {}) {
  const total = segments.reduce((s, g) => s + g.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;
  let a0 = -Math.PI / 2;
  let arcs = '';
  segments.forEach((g) => {
    const a1 = a0 + (g.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi0 = cx + r * hole * Math.cos(a0);
    const yi0 = cy + r * hole * Math.sin(a0);
    const xi1 = cx + r * hole * Math.cos(a1);
    const yi1 = cy + r * hole * Math.sin(a1);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${r * hole} ${r * hole} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${g.color}"/>`;
    a0 = a1;
  });
  const legend = segments
    .map((g) => `<li><span class="swatch" style="background:${g.color}"></span>${esc(g.name)}<b>${g.value.toFixed(1).replace('.', ',')} %</b></li>`)
    .join('');
  return `<div class="donut-wrap">
<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram lingkaran" class="donut">${arcs}
<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="#1c2420">${total.toFixed(0)} %</text>
<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#6b7280">total</text>
</svg>
<ul class="legend">${legend}</ul>
</div>`;
}

// Horizontal bar chart, best for ranked lists (provinces).
export function hbarChart(values, { height = 300, color = '#0b5d3b', valueFmt = (v) => String(v) } = {}) {
  const W = 640;
  const rowH = height / values.length;
  const barH = Math.min(20, rowH * 0.52);
  const labelW = 150;
  const valueW = 64;
  const max = Math.max(...values.map((v) => v.value));
  let rows = '';
  values.forEach((v, i) => {
    const y = i * rowH + (rowH - barH) / 2;
    const w = ((W - labelW - valueW - 16) * v.value) / max;
    rows += `<text x="${labelW - 8}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#1c2420">${esc(v.label)}</text>`;
    rows += `<rect x="${labelW}" y="${y.toFixed(1)}" width="${Math.max(2, w).toFixed(1)}" height="${barH}" rx="3" fill="${color}"/>`;
    rows += `<text x="${(labelW + Math.max(2, w) + 6).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="12" font-weight="600" fill="#1c2420">${esc(valueFmt(v.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Grafik batang horizontal" class="chart">${rows}</svg>`;
}

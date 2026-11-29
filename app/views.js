// NusaStat — the pages. Each function returns HTML for one hash route.
// All figures come from data.js; every figure on a page names its source
// and year in the note under it.

import {
  POPULATION, AGE_STRUCTURE, ISLANDS, GDP, INFLATION, SECTORS,
  UNEMPLOYMENT, POVERTY, POVERTY_LATEST, WORK_SECTORS, WORK_FORMALITY,
  PEOPLE, PROVINCES, RELEASES, SOURCES, META,
  formatId, millions, pct, provinceTotal, density, byYear,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart, esc } from './charts.js';

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
const NAV = [
  ['#/', 'Beranda'],
  ['#/penduduk', 'Penduduk'],
  ['#/ekonomi', 'Ekonomi'],
  ['#/kerja', 'Ketenagakerjaan'],
  ['#/pendidikan', 'Pendidikan & Kesehatan'],
  ['#/provinsi', 'Provinsi'],
  ['#/metodologi', 'Metodologi'],
];

export function nav(current) {
  return `<nav aria-label="Navigasi utama"><ul>${NAV.map(([href, label]) =>
    `<li><a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav>`;
}

function sourceNote(text) {
  return `<p class="source">Sumber: ${esc(text)}</p>`;
}

function kpi(label, value, sub) {
  return `<div class="kpi"><span class="kpi-label">${esc(label)}</span><span class="kpi-value">${value}</span><span class="kpi-sub">${esc(sub)}</span></div>`;
}

function section(title, intro, body) {
  return `<section class="card"><h2>${esc(title)}</h2>${intro ? `<p>${intro}</p>` : ''}${body}</section>`;
}

// ---- Beranda ----------------------------------------------------------------
export function home(year) {
  const pop = byYear(POPULATION, year);
  const gdp = byYear(GDP, year);
  const inf = byYear(INFLATION, year);
  const tpt = byYear(UNEMPLOYMENT, year);
  const pov = POVERTY.find((p) => p.period === `Sep ${year}`) || POVERTY.find((p) => p.period === `Mar ${year}`);
  const yearOptions = YEARS.map((y) => `<option value="${y}"${y === year ? ' selected' : ''}>${y}</option>`).join('');
  const popBars = barChart(POPULATION.map((p) => ({ label: String(p.year), value: p.total })),
    { valueFmt: (v) => v.toFixed(1).replace('.', ','), unit: 'penduduk (juta jiwa)' });
  const gdpLines = lineChart(GDP.map((g) => ({ label: String(g.year), value: g.growth })),
    { valueFmt: (v) => v.toFixed(2).replace('.', ',') + ' %', unit: 'pertumbuhan ekonomi (%)', color: '#0e7a5f' });
  return `
<header class="hero">
  <p class="eyebrow">Statistik resmi Indonesia &middot; diperbarui ${esc(META.updated)}</p>
  <h1>Indonesia dalam angka</h1>
  <p class="lede">Penduduk, ekonomi, pekerjaan, pendidikan dan kesehatan — satu tempat
  untuk angka-angka resmi tentang Indonesia, lengkap dengan sumber dan tahunnya.</p>
  <form class="year-pick" id="year-form">
    <label for="year-select">Lihat angka tahun</label>
    <select id="year-select" name="year">${yearOptions}</select>
    <button type="submit">Tampilkan</button>
  </form>
</header>
<div class="kpis">
  ${kpi('Penduduk', `${pop.total.toFixed(1).replace('.', ',')} jt`, `pertengahan ${year} — BPS`)}
  ${kpi('PDB', `Rp ${formatId(gdp.nominal.toLocaleString('id-ID'))} T`, `harga berlaku ${year} — BPS`)}
  ${kpi('Pertumbuhan ekonomi', pct(gdp.growth, 2), `${year} — BPS`)}
  ${kpi('PDB per kapita', `Rp ${gdp.perCapita.toFixed(1).replace('.', ',')} jt`, `${year} — BPS`)}
  ${kpi('Inflasi', pct(inf.rate, 2), `tahun kalender ${year} — BPS`)}
  ${kpi('Pengangguran terbuka', pct(tpt.tpt, 2), `Februari ${year} — BPS`)}
  ${kpi('Penduduk miskin', pct(pov.rate, 2), `${pov.period} — BPS`)}
  ${kpi('Harapan hidup', `${PEOPLE.lifeExpectancy.value.toFixed(2).replace('.', ',')} thn`, `2024 — BPS`)}
</div>
${section('Penduduk terus bertambah, melambat',
  'Dari 268,1 juta jiwa pada 2019 menjadi 281,6 juta pada 2024. Laju tumbuhnya turun dari 1,1 persen ke sekitar 1,0 persen per tahun.',
  popBars + sourceNote('BPS, penduduk pertengahan tahun 2019-2024.'))}
${section('Ekonomi tumbuh sekitar 5 persen, kecuali 2020',
  'Pandemi membuat ekonomi menyusut 2,07 persen pada 2020, lalu pulih: 3,70 persen (2021), 5,31 persen (2022), 5,05 persen (2023) dan 5,03 persen (2024).',
  gdpLines + sourceNote('BPS, pertumbuhan PDB 2019-2024.'))}
${section('Rilis terbaru',
  'Angka-angka yang paling sering dicari, dari rilis resminya.',
  `<ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><span>${esc(r.title)}</span><span class="rel-src">${esc(r.source)}</span></li>`).join('')}</ul>`)}
<p class="fineprint">NusaStat adalah situs independen yang merangkum data publik resmi.
Bukan situs Badan Pusat Statistik dan tidak berafiliasi dengannya. Lihat
<a href="#/metodologi">Metodologi &amp; Sumber</a> untuk daftar lengkap sumber dan catatan pembulatan.</p>`;
}

// ---- Penduduk ---------------------------------------------------------------
export function population() {
  const growth = POPULATION.map((p, i) => {
    if (i === 0) return { label: String(p.year), value: 0 };
    const prev = POPULATION[i - 1].total;
    return { label: String(p.year), value: ((p.total - prev) / prev) * 100 };
  });
  const donut = donutChart(AGE_STRUCTURE.map((a, i) => ({
    name: `${a.group} — ${a.note}`,
    value: a.share,
    color: ['#0b5d3b', '#2e9e6b', '#d97706'][i],
  })));
  const islandBars = hbarChart(ISLANDS.map((s) => ({ label: s.island, value: s.share })),
    { height: 220, valueFmt: (v) => v.toFixed(1).replace('.', ',') + ' %' });
  return `
<h1>Penduduk</h1>
<p class="lede">281,6 juta jiwa pada pertengahan 2024 — negara keempat terbanyak
penduduknya di dunia. Lebih dari separuhnya tinggal di Jawa.</p>
${section('Jumlah penduduk 2019-2024',
  'Sensus 2020 mencatat 270,2 juta jiwa; proyeksi BPS menempatkan angka pertengahan 2024 di 281,6 juta.',
  barChart(POPULATION.map((p) => ({ label: String(p.year), value: p.total })),
    { valueFmt: (v) => v.toFixed(1).replace('.', ','), unit: 'juta jiwa' })
  + sourceNote('BPS, penduduk pertengahan tahun.'))}
${section('Laju pertumbuhan melambat',
  'Dari 1,14 persen (2022) ke 1,04 persen (2024) per tahun.',
  lineChart(growth.slice(1), { valueFmt: (v) => v.toFixed(2).replace('.', ',') + ' %', unit: 'pertumbuhan penduduk (%)', color: '#0e7a5f' })
  + sourceNote('Dihitung dari angka penduduk BPS.'))}
${section('Struktur umur 2024: bonus demografi',
  '69,2 persen penduduk berada di usia kerja (15-64 tahun). Rasio ketergantungan: setiap 100 orang usia kerja menanggung sekitar 45 orang di luar usia kerja.',
  donut + sourceNote('BPS, struktur umur 2024.'))}
${section('Di mana penduduk tinggal',
  'Jawa menampung 55,9 persen penduduk di sekitar 7 persen luas daratan Indonesia; Maluku dan Papua 3,2 persen.',
  islandBars + sourceNote('BPS / Ditjen Dukcapil, 2024.'))}`;
}

// ---- Ekonomi ----------------------------------------------------------------
export function economy() {
  const gdpBars = barChart(GDP.map((g) => ({ label: String(g.year), value: g.nominal })),
    { valueFmt: (v) => 'Rp ' + formatId(Math.round(v)), unit: 'PDB (Rp triliun)' });
  const sectorDonut = donutChart(SECTORS.map((s, i) => ({
    name: s.name, value: s.share,
    color: ['#0b5d3b', '#2e9e6b', '#57b98a', '#d97706', '#8a6d3b', '#c9c2b4'][i],
  })));
  const infLines = lineChart(INFLATION.map((r) => ({ label: String(r.year), value: r.rate })),
    { valueFmt: (v) => v.toFixed(2).replace('.', ',') + ' %', unit: 'inflasi (%)', color: '#b45309' });
  return `
<h1>Ekonomi</h1>
<p class="lede">PDB Rp22.139 triliun pada 2024 — ekonomi terbesar di Asia Tenggara —
dengan pertumbuhan 5,03 persen dan PDB per kapita Rp78,6 juta.</p>
${section('PDB 2019-2024',
  'Nilai PDB atas dasar harga berlaku naik dari Rp15.834 triliun (2019) ke Rp22.139 triliun (2024), kecuali 2020 yang turun karena pandemi.',
  gdpBars + sourceNote('BPS, PDB atas dasar harga berlaku.'))}
${section('Dari mana PDB berasal, 2024',
  'Industri pengolahan tetap penyumbang terbesar (19,0 persen), diikuti perdagangan (13,0 persen) dan pertanian (12,5 persen).',
  sectorDonut + sourceNote('BPS, distribusi PDB menurut lapangan usaha 2024.'))}
${section('Inflasi terkendali',
  'Inflasi tahun kalender 2024 hanya 1,57 persen — terendah dalam enam tahun — setelah 5,51 persen pada 2022.',
  infLines + sourceNote('BPS, inflasi tahun kalender.'))}
${section('PDB per kapita',
  'Rp78,6 juta (US$4.960) per orang pada 2024, naik dari Rp59,1 juta pada 2019.',
  `<table class="data"><thead><tr><th>Tahun</th><th>PDB (Rp triliun)</th><th>Tumbuh</th><th>Per kapita (Rp juta)</th></tr></thead><tbody>${
    GDP.map((g) => `<tr><td>${g.year}</td><td>${formatId(g.nominal.toLocaleString('id-ID'))}</td><td>${pct(g.growth, 2)}</td><td>${g.perCapita.toFixed(1).replace('.', ',')}</td></tr>`).join('')
  }</tbody></table>` + sourceNote('BPS, 2019-2024.'))}`;
}

// ---- Ketenagakerjaan ---------------------------------------------------------
export function work() {
  const tptLines = lineChart(UNEMPLOYMENT.map((u) => ({ label: String(u.year), value: u.tpt })),
    { valueFmt: (v) => v.toFixed(2).replace('.', ',') + ' %', unit: 'TPT (%)', color: '#0b5d3b' });
  const povLines = lineChart(POVERTY.map((p) => ({ label: p.period.replace(' ', ' '), value: p.rate })),
    { valueFmt: (v) => v.toFixed(2).replace('.', ',') + ' %', unit: 'kemiskinan (%)', color: '#b45309' });
  const workDonut = donutChart(WORK_SECTORS.map((s, i) => ({
    name: s.name, value: s.share,
    color: ['#0b5d3b', '#2e9e6b', '#57b98a', '#d97706', '#8a6d3b', '#c9c2b4'][i],
  })));
  return `
<h1>Ketenagakerjaan</h1>
<p class="lede">147,9 juta orang bekerja pada November 2025. Pengangguran terbuka
4,76 persen (Februari 2025) — di bawah level sebelum pandemi.</p>
${section('Pengangguran terbuka 2019-2025',
  'TPT melonjak ke 6,26 persen pada Februari 2021, lalu turun bertahap ke 4,82 persen (Februari 2024) dan 4,76 persen (Februari 2025).',
  tptLines + sourceNote('BPS, Survei Angkatan Kerja Nasional (Sakernas), Februari.'))}
${section('Kemiskinan turun ke 8,57 persen',
  `Pada September 2024 ada ${POVERTY_LATEST.millions.toFixed(2).replace('.', ',')} juta penduduk miskin — turun dari 10,19 persen pada September 2020.`,
  povLines + sourceNote('BPS, Survei Sosial Ekonomi Nasional (Susenas), Maret dan September.'))}
${section('Di mana orang bekerja',
  'Pertanian masih menyerap tenaga kerja terbanyak (28,3 persen), diikuti perdagangan (18,9 persen) dan industri pengolahan (18,7 persen).',
  workDonut + sourceNote('BPS, Sakernas Februari 2024.'))}
${section('Formal dan informal',
  'Mayoritas pekerja — 59,2 persen — bekerja di sektor informal pada Februari 2024.',
  donutChart(WORK_FORMALITY.map((s, i) => ({ name: s.name, value: s.share, color: ['#0b5d3b', '#d97706'][i] })))
  + sourceNote('BPS, Sakernas Februari 2024.'))}`;
}

// ---- Pendidikan & kesehatan -------------------------------------------------
export function education() {
  const rows = [
    ['Angka harapan hidup', `${PEOPLE.lifeExpectancy.value.toFixed(2).replace('.', ',')} tahun`, '2024', 'BPS'],
    ['Rata-rata lama sekolah', `${PEOPLE.schoolingMean.value.toFixed(2).replace('.', ',')} tahun`, '2024', 'BPS'],
    ['Harapan lama sekolah', `${PEOPLE.schoolingExpected.value.toFixed(2).replace('.', ',')} tahun`, '2024', 'BPS'],
    ['Pengguna internet', `${PEOPLE.internetUsers.value.toFixed(1).replace('.', ',')} % penduduk`, '2024', 'APJII'],
  ];
  return `
<h1>Pendidikan &amp; Kesehatan</h1>
<p class="lede">Orang Indonesia kini rata-rata hidup 74,15 tahun dan bersekolah 9,04
tahun — keduanya naik dibanding satu dekade lalu.</p>
${section('Empat angka kunci',
  'Indikator pembangunan manusia yang paling sering dikutip.',
  `<table class="data"><thead><tr><th>Indikator</th><th>Nilai</th><th>Tahun</th><th>Sumber</th></tr></thead><tbody>${
    rows.map((r) => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')
  }</tbody></table>` + sourceNote('BPS; APJII untuk pengguna internet.'))}
${section('Apa artinya',
  'Harapan lama sekolah 13,31 tahun berarti anak yang mulai sekolah pada 2024 diperkirakan menempuh pendidikan hingga jenjang diploma. Rata-rata lama sekolah 9,04 tahun — setara kelas 3 SMP — menunjukkan masih ada jarak antara harapan dan capaian penduduk dewasa hari ini.',
  `<p>Pengguna internet mencapai 79,5 persen penduduk pada 2024 (APJII): akses digital kini menjadi bagian dari keseharian, dari sekolah sampai layanan publik.</p>`)}
${section('Kesehatan dalam satu kalimat',
  'Angka harapan hidup naik dari 71,9 tahun (2019) ke 74,15 tahun (2024) menurut BPS — cerminan membaiknya gizi, sanitasi dan layanan kesehatan.',
  '')}`;
}

// ---- Provinsi ---------------------------------------------------------------
export function provinces(state) {
  const total = provinceTotal();
  const q = (state.query || '').trim().toLowerCase();
  const island = state.island || 'Semua';
  let list = PROVINCES.filter((p) => {
    if (island !== 'Semua' && p.island !== island) return false;
    if (q && !p.name.toLowerCase().includes(q)) return false;
    return true;
  });
  const dir = state.dir === 'asc' ? 1 : -1;
  const key = state.sort || 'pop';
  list = [...list].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name, 'id');
    if (key === 'island') return dir * (a.island.localeCompare(b.island, 'id') || a.name.localeCompare(b.name, 'id'));
    if (key === 'share') return dir * (a.pop - b.pop);
    if (key === 'density') return dir * ((density(a) ?? -1) - (density(b) ?? -1));
    return dir * (a.pop - b.pop);
  });
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const rows = list.map((p, i) => {
    const d = density(p);
    return `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td>${millions(p.pop)}</td><td>${((p.pop / total) * 100).toFixed(1).replace('.', ',')} %</td><td>${d === null ? '—' : formatId(d)}</td></tr>`;
  }).join('');
  const th = (label, sortKey) => {
    const arrow = state.sort === sortKey ? (state.dir === 'asc' ? ' ▲' : ' ▼') : '';
    return `<th><button type="button" class="th-btn" data-sort="${sortKey}">${label}${arrow}</button></th>`;
  };
  return `
<h1>Provinsi</h1>
<p class="lede">38 provinsi, 281,6 juta jiwa. Jawa Barat terbanyak (50,35 juta),
Papua Selatan paling sedikit (0,56 juta). Cari, saring, dan urutkan tabelnya.</p>
${section('10 provinsi terbanyak',
  'Tiga provinsi di Jawa — Jawa Barat, Jawa Timur, Jawa Tengah — menampung 130,1 juta jiwa, atau 46,2 persen penduduk Indonesia.',
  hbarChart(top10.map((p) => ({ label: p.name, value: p.pop / 1000 })),
    { height: 300, valueFmt: (v) => v.toFixed(1).replace('.', ',') + ' jt' })
  + sourceNote('BPS, penduduk provinsi 2024.'))}
${section('Semua provinsi',
  `Menampilkan ${list.length} dari 38 provinsi. Jumlah kolom penduduk dibulatkan ke 0,1 juta; total tabel 282,5 juta jiwa karena pembulatan, sedangkan total nasional BPS 281,6 juta.`,
  `<form class="prov-tools" id="prov-form">
    <label>Cari provinsi <input type="search" id="prov-search" value="${esc(state.query || '')}" placeholder="mis. Jawa, Papua, Bali"></label>
    <label>Pulau
      <select id="prov-island">${islands.map((s) => `<option${s === island ? ' selected' : ''}>${s}</option>`).join('')}</select>
    </label>
  </form>
  <div class="table-scroll"><table class="data" id="prov-table">
  <thead><tr><th>No</th>${th('Provinsi', 'name')}${th('Pulau', 'island')}${th('Penduduk (juta)', 'pop')}${th('Pangsa', 'share')}${th('Kepadatan (jiwa/km²)', 'density')}</tr></thead>
  <tbody>${rows || '<tr><td colspan="6">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>'}</tbody>
  </table></div>` + sourceNote('BPS, penduduk menurut provinsi 2024; luas wilayah BPS. Tanda — berarti luas wilayah provinsi baru belum dimuat di sini.'))}`;
}

// ---- Metodologi -------------------------------------------------------------
export function methodology() {
  return `
<h1>Metodologi &amp; Sumber</h1>
<p class="lede">NusaStat merangkum angka publik resmi dan menampilkannya apa adanya.
Tidak ada angka yang dibuat-buat, tidak ada data yang diambil dari internet saat halaman dibuka.</p>
${section('Dari mana angkanya',
  'Setiap angka di situs ini berasal dari salah satu sumber di bawah. Tahun yang tertulis di samping angka adalah tahun datanya, bukan tahun halaman ini dibuat.',
  `<table class="data"><thead><tr><th>Penerbit</th><th>Data yang dipakai</th><th>Tahun</th><th>Situs</th></tr></thead><tbody>${
    SOURCES.map((s) => `<tr><td>${esc(s.publisher)}</td><td>${esc(s.what)}</td><td>${s.year}</td><td>${esc(s.url)}</td></tr>`).join('')
  }</tbody></table>`)}
${section('Catatan pembulatan',
  'Angka penduduk provinsi dibulatkan ke ribuan terdekat; karena itu jumlah ke-38 provinsi di tabel (282,5 juta) sedikit di atas total nasional BPS (281,6 juta). Kepadatan dihitung dari penduduk dibagi luas wilayah, lalu dibulatkan ke bilangan bulat. Persentase dihitung dari angka yang tidak dibulatkan, lalu ditampilkan satu desimal.',
  '')}
${section('Tentang NusaStat',
  'NusaStat dibuat untuk lomba situs statistik nasional make.fun 2026. Situs ini statis — semua data tersimpan di berkasnya sendiri, tidak ada permintaan jaringan saat dibuka, dan berjalan di desktop maupun ponsel. NusaStat bukan situs Badan Pusat Statistik dan tidak berafiliasi dengan BPS atau instansi mana pun.',
  `<p>Data situs ini tersimpan di <code>app/data.js</code>; grafik digambar sebagai SVG oleh <code>app/charts.js</code>. Seluruh kode sumber tersedia di repositori publik entri ini.</p>`)}`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat itu. <a href="#/">Kembali ke Beranda</a>.</p>`;
}

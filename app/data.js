// NusaStat — data for Indonesia's national statistics, 2019-2025.
// Every figure carries its source in SOURCES below; the Methodology page
// (#/metodologi) shows the same list to visitors. Values are the published
// figures of Badan Pusat Statistik (BPS), the World Bank and Dukcapil;
// provincial populations are BPS 2024, rounded to the nearest thousand.

export const META = {
  country: 'Indonesia',
  countryEn: 'Indonesia',
  latestYear: 2024,
  updated: '29 November 2026',
  currency: 'Rupiah (Rp)',
};

// ---- Population: mid-year, millions (BPS) ---------------------------------
export const POPULATION = [
  { year: 2019, total: 268.1 },
  { year: 2020, total: 270.2 },
  { year: 2021, total: 272.7 },
  { year: 2022, total: 275.8 },
  { year: 2023, total: 278.7 },
  { year: 2024, total: 281.6 },
];

// Age structure, 2024 (BPS): share of total population, percent.
export const AGE_STRUCTURE = [
  { group: '0-14 tahun', share: 24.0, note: 'Anak-anak' },
  { group: '15-64 tahun', share: 69.2, note: 'Usia kerja' },
  { group: '65+ tahun', share: 6.8, note: 'Lansia' },
];

// Population by island, 2024 (BPS / Dukcapil): share of total, percent.
export const ISLANDS = [
  { island: 'Jawa', share: 55.9 },
  { island: 'Sumatera', share: 21.7 },
  { island: 'Kalimantan', share: 6.2 },
  { island: 'Sulawesi', share: 7.4 },
  { island: 'Bali & Nusa Tenggara', share: 5.6 },
  { island: 'Maluku & Papua', share: 3.2 },
];

// ---- Economy ---------------------------------------------------------------
export const GDP = [
  { year: 2019, nominal: 15833.9, growth: 5.02, perCapita: 59.1 },
  { year: 2020, nominal: 15434.2, growth: -2.07, perCapita: 57.3 },
  { year: 2021, nominal: 16976.7, growth: 3.7, perCapita: 62.2 },
  { year: 2022, nominal: 19588.4, growth: 5.31, perCapita: 71.0 },
  { year: 2023, nominal: 20892.4, growth: 5.05, perCapita: 75.0 },
  { year: 2024, nominal: 22139.0, growth: 5.03, perCapita: 78.6 },
];
// nominal: PDB atas dasar harga berlaku, Rp triliun (BPS).
// growth: pertumbuhan ekonomi, persen y-on-y (BPS).
// perCapita: PDB per kapita, Rp juta (BPS).

// Inflation, calendar year, percent y-on-y (BPS).
export const INFLATION = [
  { year: 2019, rate: 2.72 },
  { year: 2020, rate: 1.68 },
  { year: 2021, rate: 1.87 },
  { year: 2022, rate: 5.51 },
  { year: 2023, rate: 2.61 },
  { year: 2024, rate: 1.57 },
];

// GDP by sector, 2024 (BPS): share of GDP, percent. Top five + the rest.
export const SECTORS = [
  { name: 'Industri pengolahan', share: 19.0 },
  { name: 'Perdagangan', share: 13.0 },
  { name: 'Pertanian, kehutanan & perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 10.0 },
  { name: 'Pertambangan & penggalian', share: 9.2 },
  { name: 'Sektor lainnya', share: 36.3 },
];

// ---- Employment & poverty --------------------------------------------------
// Open unemployment rate (TPT), February survey, percent (BPS, Sakernas).
export const UNEMPLOYMENT = [
  { year: 2019, tpt: 5.01, millions: 7.0 },
  { year: 2020, tpt: 4.94, millions: 6.88 },
  { year: 2021, tpt: 6.26, millions: 8.75 },
  { year: 2022, tpt: 5.83, millions: 8.4 },
  { year: 2023, tpt: 5.45, millions: 7.99 },
  { year: 2024, tpt: 4.82, millions: 7.2 },
  { year: 2025, tpt: 4.76, millions: 7.28 },
];

// Poverty rate, percent of population (BPS, Susenas). March and September.
export const POVERTY = [
  { period: 'Mar 2019', rate: 9.41 },
  { period: 'Sep 2019', rate: 9.22 },
  { period: 'Mar 2020', rate: 9.78 },
  { period: 'Sep 2020', rate: 10.19 },
  { period: 'Mar 2021', rate: 10.14 },
  { period: 'Sep 2021', rate: 9.71 },
  { period: 'Mar 2022', rate: 9.54 },
  { period: 'Sep 2022', rate: 9.57 },
  { period: 'Mar 2023', rate: 9.36 },
  { period: 'Sep 2023', rate: 9.36 },
  { period: 'Mar 2024', rate: 9.03 },
  { period: 'Sep 2024', rate: 8.57 },
];
export const POVERTY_LATEST = { period: 'September 2024', rate: 8.57, millions: 25.22 };

// Workers by main sector, February 2024 (BPS, Sakernas): share, percent.
export const WORK_SECTORS = [
  { name: 'Pertanian', share: 28.3 },
  { name: 'Perdagangan', share: 18.9 },
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Konstruksi', share: 7.6 },
  { name: 'Jasa kemasyarakatan', share: 6.5 },
  { name: 'Sektor lainnya', share: 20.0 },
];

// Formal vs informal workers, February 2024 (BPS): share, percent.
export const WORK_FORMALITY = [
  { name: 'Formal', share: 40.8 },
  { name: 'Informal', share: 59.2 },
];

// ---- People: education & health -------------------------------------------
export const PEOPLE = {
  lifeExpectancy: { value: 74.15, unit: 'tahun', year: 2024, source: 'BPS' },
  schoolingMean: { value: 9.04, unit: 'tahun', year: 2024, source: 'BPS' },
  schoolingExpected: { value: 13.31, unit: 'tahun', year: 2024, source: 'BPS' },
  internetUsers: { value: 79.5, unit: '% penduduk', year: 2024, source: 'APJII' },
};

// ---- Provinces, 2024 (BPS) -------------------------------------------------
// pop: population in thousands, rounded to the nearest thousand.
// area: land area in km2 (BPS); null where the post-split figure is not
// carried here — the table then shows a dash instead of a made-up number.
// island: for the filter on the Provinces page.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatera', pop: 5550, area: 57956 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15589, area: 72981 },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: 5850, area: 42013 },
  { name: 'Riau', island: 'Sumatera', pop: 6730, area: 87024 },
  { name: 'Jambi', island: 'Sumatera', pop: 3680, area: 50058 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8840, area: 91592 },
  { name: 'Bengkulu', island: 'Sumatera', pop: 2070, area: 19919 },
  { name: 'Lampung', island: 'Sumatera', pop: 9420, area: 34624 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', pop: 1520, area: 16424 },
  { name: 'Kepulauan Riau', island: 'Sumatera', pop: 2220, area: 8202 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10680, area: 664 },
  { name: 'Jawa Barat', island: 'Jawa', pop: 50345, area: 35378 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37892, area: 32801 },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3750, area: 3133 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41810, area: 47803 },
  { name: 'Banten', island: 'Jawa', pop: 12431, area: 9663 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4360, area: 5780 },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5650, area: 18572 },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5660, area: 47932 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5830, area: 147307 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2810, area: 153564 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4270, area: 38744 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4010, area: 127347 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 730, area: 75467 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2720, area: 13892 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3110, area: 61841 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9460, area: 46717 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2790, area: 38068 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1250, area: 11257 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1590, area: 16787 },
  { name: 'Maluku', island: 'Maluku & Papua', pop: 2010, area: 46914 },
  { name: 'Maluku Utara', island: 'Maluku & Papua', pop: 1450, area: 31983 },
  { name: 'Papua Barat', island: 'Maluku & Papua', pop: 1220, area: null },
  { name: 'Papua Barat Daya', island: 'Maluku & Papua', pop: 630, area: null },
  { name: 'Papua', island: 'Maluku & Papua', pop: 1150, area: null },
  { name: 'Papua Selatan', island: 'Maluku & Papua', pop: 560, area: null },
  { name: 'Papua Tengah', island: 'Maluku & Papua', pop: 1360, area: null },
  { name: 'Papua Pegunungan', island: 'Maluku & Papua', pop: 1470, area: null },
];

// ---- Releases: what a visitor would look up next ---------------------------
export const RELEASES = [
  { date: '5 Feb 2025', title: 'Pertumbuhan Ekonomi Indonesia 2024: 5,03 persen', source: 'BPS' },
  { date: '5 Mei 2025', title: 'Tingkat Pengangguran Terbuka Februari 2025: 4,76 persen', source: 'BPS' },
  { date: 'Jul 2025', title: 'Tingkat Kemiskinan September 2024: 8,57 persen', source: 'BPS' },
  { date: 'Jun 2024', title: 'Jumlah Penduduk Pertengahan 2024: 281,6 juta jiwa', source: 'BPS' },
  { date: '2024', title: 'Survei Penetrasi Internet Indonesia 2024: 79,5 persen', source: 'APJII' },
];

// ---- Sources, shown on the Methodology page -------------------------------
export const SOURCES = [
  { publisher: 'Badan Pusat Statistik (BPS)', what: 'Penduduk pertengahan tahun, PDB, pertumbuhan ekonomi, inflasi, pengangguran (Sakernas), kemiskinan (Susenas), harapan hidup, lama sekolah', year: '2019-2025', url: 'bps.go.id' },
  { publisher: 'Bank Dunia (World Bank)', what: 'Penduduk 2024: 283.487.931 jiwa; PDB 2024: US$1.396,3 miliar', year: '2024', url: 'data.worldbank.org' },
  { publisher: 'Ditjen Dukcapil, Kemendagri', what: 'Data Kependudukan Bersih Semester I 2024: 282.477.584 jiwa; Jawa 55,93 persen', year: '2024', url: 'dukcapil.kemendagri.go.id' },
  { publisher: 'Kementerian Keuangan', what: 'Kemiskinan Maret 2024: 9,03 persen; pengangguran Februari 2024: 4,82 persen', year: '2024', url: 'kemenkeu.go.id' },
  { publisher: 'APJII', what: 'Penetrasi internet 2024: 79,5 persen penduduk', year: '2024', url: 'apjii.or.id' },
];

// ---- Small helpers the views use -------------------------------------------
export function formatId(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
export function millions(thousands) {
  return (thousands / 1000).toFixed(1).replace('.', ',');
}
export function pct(n, digits = 1) {
  return n.toFixed(digits).replace('.', ',') + ' %';
}
export function provinceTotal() {
  return PROVINCES.reduce((s, p) => s + p.pop, 0);
}
export function density(p) {
  if (!p.area) return null;
  return Math.round((p.pop * 1000) / p.area);
}
export function byYear(rows, year) {
  return rows.find((r) => r.year === year);
}

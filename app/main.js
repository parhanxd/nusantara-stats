// NusaStat — router and controls. Hash routes, no framework, no network:
//   #/                Beranda (with a year picker)
//   #/penduduk        Penduduk
//   #/ekonomi         Ekonomi
//   #/kerja           Ketenagakerjaan
//   #/pendidikan      Pendidikan & Kesehatan
//   #/provinsi        Provinsi (search, island filter, sortable table)
//   #/metodologi      Metodologi & Sumber
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { home, population, economy, work, education, provinces, methodology, missing, nav } from './views.js';

const app = document.getElementById('app');
const headerNav = document.getElementById('site-nav');

// State kept outside the URL: the year on Beranda and the Provinces tools.
const state = {
  year: 2024,
  provQuery: '',
  provIsland: 'Semua',
  provSort: 'pop',
  provDir: 'desc',
};

function route() {
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  if (path === '/' || path === '') return { page: 'home', current: '#/' };
  if (path === '/penduduk') return { page: 'population', current: '#/penduduk' };
  if (path === '/ekonomi') return { page: 'economy', current: '#/ekonomi' };
  if (path === '/kerja') return { page: 'work', current: '#/kerja' };
  if (path === '/pendidikan') return { page: 'education', current: '#/pendidikan' };
  if (path === '/provinsi') return { page: 'provinces', current: '#/provinsi' };
  if (path === '/metodologi') return { page: 'methodology', current: '#/metodologi' };
  return { page: 'missing', current: '' };
}

const TITLES = {
  home: 'NusaStat — Statistik Indonesia',
  population: 'Penduduk | NusaStat',
  economy: 'Ekonomi | NusaStat',
  work: 'Ketenagakerjaan | NusaStat',
  education: 'Pendidikan & Kesehatan | NusaStat',
  provinces: 'Provinsi | NusaStat',
  methodology: 'Metodologi & Sumber | NusaStat',
  missing: 'Tidak ditemukan | NusaStat',
};

function render() {
  window.__shotReady = false;
  const { page, current } = route();
  headerNav.innerHTML = nav(current);
  document.title = TITLES[page];
  if (page === 'home') app.innerHTML = home(state.year);
  else if (page === 'population') app.innerHTML = population();
  else if (page === 'economy') app.innerHTML = economy();
  else if (page === 'work') app.innerHTML = work();
  else if (page === 'education') app.innerHTML = education();
  else if (page === 'provinces') app.innerHTML = provinces({ query: state.provQuery, island: state.provIsland, sort: state.provSort, dir: state.provDir });
  else if (page === 'methodology') app.innerHTML = methodology();
  else app.innerHTML = missing();
  wireControls(page);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls(page) {
  if (page === 'home') {
    const form = document.getElementById('year-form');
    const select = document.getElementById('year-select');
    if (form && select) {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const y = Number(select.value);
        if (y >= 2019 && y <= 2024) {
          state.year = y;
          render();
        }
      });
    }
  }
  if (page === 'provinces') {
    const search = document.getElementById('prov-search');
    const island = document.getElementById('prov-island');
    if (search) {
      search.addEventListener('input', () => {
        state.provQuery = search.value;
        const pos = search.selectionStart;
        render();
        const again = document.getElementById('prov-search');
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      });
    }
    if (island) {
      island.addEventListener('change', () => {
        state.provIsland = island.value;
        render();
      });
    }
    document.querySelectorAll('#prov-table .th-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sort');
        if (state.provSort === key) {
          state.provDir = state.provDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.provSort = key;
          state.provDir = key === 'name' ? 'asc' : 'desc';
        }
        render();
      });
    });
  }
}

window.addEventListener('hashchange', render);
render();

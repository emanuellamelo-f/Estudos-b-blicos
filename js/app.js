// ==========================================
// 1. A API DA BÍBLIA (CLIENT-SIDE)
// ==========================================
class BibleAPI {
  constructor() {
    this.cache = {}; // Guarda os JSONs já transferidos para não transferir novamente
    // Repositório público no GitHub contendo as versões NVI e ACF em JSON
    this.sources = {
      nvi: 'https://raw.githubusercontent.com/thiagobodruk/bible/master/json/pt_nvi.json',
      acf: 'https://raw.githubusercontent.com/thiagobodruk/bible/master/json/pt_acf.json'
    };
  }

  async init(version) {
    // Se a versão já estiver na memória, não transfere de novo
    if (this.cache[version]) return;
    
    try {
      const response = await fetch(this.sources[version]);
      if (!response.ok) throw new Error('Falha na transferência do JSON');
      this.cache[version] = await response.json();
    } catch (error) {
      console.error("Erro na API Interna da Bíblia:", error);
      throw error;
    }
  }

  async getChapter(version, abbrev, chapterIndex) {
    await this.init(version);
    const bible = this.cache[version];
    
    // Encontrar o livro
    const book = bible.find(b => b.abbrev === abbrev);
    if (!book) throw new Error('Livro não encontrado na base de dados.');
    
    // Encontrar os versículos (o array de capítulos começa no índice 0)
    const verses = book.chapters[chapterIndex - 1];
    if (!verses) throw new Error('Capítulo não encontrado.');
    
    // Formatar para exibição
    return verses.map((text, index) => ({
      number: index + 1,
      text: text
    }));
  }
}

const localBibleAPI = new BibleAPI();

// ==========================================
// 2. DADOS E METADADOS
// ==========================================
const books = [
  'Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio',
  'Josué', 'Juízes', 'Rute', '1 Samuel', '2 Samuel', '1 Reis', '2 Reis',
  '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias', 'Tobias', 'Judite', 'Ester',
  '1 Macabeus', '2 Macabeus', 'Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cântico dos Cânticos',
  'Sabedoria', 'Eclesiástico', 'Isaías', 'Jeremias', 'Lamentações', 'Baruc', 'Ezequiel', 'Daniel',
  'Oséias', 'Joel', 'Amós', 'Abdias', 'Jonas', 'Miquéias',
  'Naum', 'Habacuc', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias',
  'Mateus', 'Marcos', 'Lucas', 'João', 'Atos dos Apóstolos',
  'Romanos', '1 Coríntios', '2 Coríntios', 'Gálatas',
  'Efésios', 'Filipenses', 'Colossenses', '1 Tessalonicenses', '2 Tessalonicenses',
  '1 Timóteo', '2 Timóteo', 'Tito', 'Filemon', 'Hebreus',
  'Tiago', '1 Pedro', '2 Pedro', '1 João', '2 João', '3 João', 'Judas', 'Apocalipse'
];

const bibleMetaData = {
  'Gênesis': { abbrev: 'gn', chapters: 50 }, 'Êxodo': { abbrev: 'ex', chapters: 40 },
  'Levítico': { abbrev: 'lv', chapters: 27 }, 'Números': { abbrev: 'nm', chapters: 36 },
  'Deuteronômio': { abbrev: 'dt', chapters: 34 }, 'Josué': { abbrev: 'js', chapters: 24 },
  'Juízes': { abbrev: 'jz', chapters: 21 }, 'Rute': { abbrev: 'rt', chapters: 4 },
  '1 Samuel': { abbrev: '1sm', chapters: 31 }, '2 Samuel': { abbrev: '2sm', chapters: 24 },
  '1 Reis': { abbrev: '1rs', chapters: 22 }, '2 Reis': { abbrev: '2rs', chapters: 25 },
  '1 Crônicas': { abbrev: '1cr', chapters: 29 }, '2 Crônicas': { abbrev: '2cr', chapters: 36 },
  'Esdras': { abbrev: 'ed', chapters: 10 }, 'Neemias': { abbrev: 'ne', chapters: 13 },
  'Tobias': { abbrev: null, chapters: 14 }, 'Judite': { abbrev: null, chapters: 16 },
  'Ester': { abbrev: 'et', chapters: 10 }, '1 Macabeus': { abbrev: null, chapters: 16 },
  '2 Macabeus': { abbrev: null, chapters: 15 }, 'Jó': { abbrev: 'job', chapters: 42 },
  'Salmos': { abbrev: 'sl', chapters: 150 }, 'Provérbios': { abbrev: 'pv', chapters: 31 },
  'Eclesiastes': { abbrev: 'ec', chapters: 12 }, 'Cântico dos Cânticos': { abbrev: 'ct', chapters: 8 },
  'Sabedoria': { abbrev: null, chapters: 19 }, 'Eclesiástico': { abbrev: null, chapters: 51 },
  'Isaías': { abbrev: 'is', chapters: 66 }, 'Jeremias': { abbrev: 'jr', chapters: 52 },
  'Lamentações': { abbrev: 'lm', chapters: 5 }, 'Baruc': { abbrev: null, chapters: 6 },
  'Ezequiel': { abbrev: 'ez', chapters: 48 }, 'Daniel': { abbrev: 'dn', chapters: 12 },
  'Oséias': { abbrev: 'os', chapters: 14 }, 'Joel': { abbrev: 'jl', chapters: 3 },
  'Amós': { abbrev: 'am', chapters: 9 }, 'Abdias': { abbrev: 'ob', chapters: 1 },
  'Jonas': { abbrev: 'jn', chapters: 4 }, 'Miquéias': { abbrev: 'mq', chapters: 7 },
  'Naum': { abbrev: 'na', chapters: 3 }, 'Habacuc': { abbrev: 'hc', chapters: 3 },
  'Sofonias': { abbrev: 'sf', chapters: 3 }, 'Ageu': { abbrev: 'ag', chapters: 2 },
  'Zacarias': { abbrev: 'zc', chapters: 14 }, 'Malaquias': { abbrev: 'ml', chapters: 4 },
  'Mateus': { abbrev: 'mt', chapters: 28 }, 'Marcos': { abbrev: 'mc', chapters: 16 },
  'Lucas': { abbrev: 'lc', chapters: 24 }, 'João': { abbrev: 'jo', chapters: 21 },
  'Atos dos Apóstolos': { abbrev: 'at', chapters: 28 }, 'Romanos': { abbrev: 'rm', chapters: 16 },
  '1 Coríntios': { abbrev: '1co', chapters: 16 }, '2 Coríntios': { abbrev: '2co', chapters: 13 },
  'Gálatas': { abbrev: 'gl', chapters: 6 }, 'Efésios': { abbrev: 'ef', chapters: 6 },
  'Filipenses': { abbrev: 'fp', chapters: 4 }, 'Colossenses': { abbrev: 'cl', chapters: 4 },
  '1 Tessalonicenses': { abbrev: '1ts', chapters: 5 }, '2 Tessalonicenses': { abbrev: '2ts', chapters: 3 },
  '1 Timóteo': { abbrev: '1tm', chapters: 6 }, '2 Timóteo': { abbrev: '2tm', chapters: 4 },
  'Tito': { abbrev: 'tt', chapters: 3 }, 'Filemon': { abbrev: 'fm', chapters: 1 },
  'Hebreus': { abbrev: 'hb', chapters: 13 }, 'Tiago': { abbrev: 'tg', chapters: 5 },
  '1 Pedro': { abbrev: '1pe', chapters: 5 }, '2 Pedro': { abbrev: '2pe', chapters: 3 },
  '1 João': { abbrev: '1jo', chapters: 5 }, '2 João': { abbrev: '2jo', chapters: 1 },
  '3 João': { abbrev: '3jo', chapters: 1 }, 'Judas': { abbrev: 'jd', chapters: 1 },
  'Apocalipse': { abbrev: 'ap', chapters: 22 }
};

// O plano de leitura é carregado do arquivo reading-plan.js
let readingPlan = [];

// Inicializar o plano de leitura quando a página carregar
function initializeReadingPlan() {
  if (typeof window.readingPlan !== 'undefined' && window.readingPlan.length > 0) {
    readingPlan = window.readingPlan;
  } else {
    // Fallback se o arquivo reading-plan.js não for carregado
    for (let i = 1; i <= 365; i++) {
      readingPlan.push({
        id: String(i).padStart(3, '0'),
        day: i,
        period: 'Leitura Diária',
        passage: `Dia ${i}`,
        description: 'Acompanhamento da Leitura Bíblica Cronológica'
      });
    }
  }
}

// ==========================================
// 3. ESTADO E LÓGICA DA APLICAÇÃO
// ==========================================
let completedReadings = new Map();
let devotionals = new Map();
let currentFilter = 'all';
let currentMonth = new Date();
let currentBibleVersion = 'nvi';
let currentUser = null;

// Mock Backend (Guardar os dados localmente no browser)
const localDB = {
  save: () => {
    localStorage.setItem('bible_app_readings', JSON.stringify(Array.from(completedReadings.entries())));
    localStorage.setItem('bible_app_devos', JSON.stringify(Array.from(devotionals.entries())));
  },
  load: () => {
    const reads = JSON.parse(localStorage.getItem('bible_app_readings') || '[]');
    const devos = JSON.parse(localStorage.getItem('bible_app_devos') || '[]');
    completedReadings = new Map(reads);
    devotionals = new Map(devos);
  }
};

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
    btn.className = btn.dataset.tab === tab 
      ? 'tab-btn active px-4 py-2 rounded-lg text-sm font-medium bg-cyan-500 text-slate-900 transition-all whitespace-nowrap'
      : 'tab-btn px-4 py-2 rounded-lg text-sm font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-all whitespace-nowrap';
  });
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  document.getElementById('filter-tabs').style.display = tab === 'readings' ? 'block' : 'none';
  
  // Se clicar no calendário, mostrar mês atual
  if (tab === 'calendar') {
    currentMonth = new Date();
    renderCalendar();
  }
  
  // Se clicar no calendário anual, renderizar
  if (tab === 'calendar-year') {
    renderAnnualCalendar();
  }
}

// ==========================================
// RENDERIZAÇÃO DA BÍBLIA COM API
// ==========================================
function setBibleVersion(version) {
  currentBibleVersion = version;
  document.querySelectorAll('.bible-version-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.version === version);
    btn.className = btn.dataset.version === version
      ? 'bible-version-btn active px-4 py-2 rounded-lg text-sm font-medium bg-cyan-500 text-slate-900 transition-all'
      : 'bible-version-btn px-4 py-2 rounded-lg text-sm font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-all';
  });
  document.getElementById('bible-content').innerHTML = '<p class="text-slate-400 text-center">Selecione um livro para visualizar os capítulos.</p>';
}

function renderBooks() {
  const container = document.getElementById('books-container');
    container.innerHTML = books.map(book => {
      const bookClass = 'bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-4 py-3 rounded-lg text-sm transition-all font-semibold shadow-md hover:shadow-lg transform hover:scale-105';
      return `<button onclick="openBook('${book}')" class="${bookClass}">${book}</button>`;
    }).join('');
}

function openBook(bookName) {
  const biblePage = document.getElementById('bible-content');
  const meta = bibleMetaData[bookName];
    const chapterSelector = document.getElementById('chapter-selector');
    const selectedBookName = document.getElementById('selected-book-name');
  
  if (!meta) {
      biblePage.innerHTML = `<p class="text-red-400 text-center">Informação não encontrada para ${bookName}.</p>`;
      chapterSelector.classList.add('hidden');
    return;
  }
  
    // Mostrar seletor de capítulos
    chapterSelector.classList.remove('hidden');
    selectedBookName.textContent = `${bookName} - Selecione um Capítulo:`;
  
    const chaptersContainer = document.getElementById('chapters-container');
    let html = '';
    
    for(let i = 1; i <= meta.chapters; i++) {
      html += `<button onclick="loadChapter('${bookName}', '${meta.abbrev}', ${i})" class="bg-gradient-to-br from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-2 rounded font-bold text-sm transition-all hover:shadow-lg transform hover:scale-110">${i}</button>`;
  }
    chaptersContainer.innerHTML = html;
  
    biblePage.innerHTML = `<div class="text-center py-8"><p class="text-teal-300 font-semibold text-lg">Selecione um capítulo acima para começar a leitura 📖</p></div>`;
  biblePage.scrollTop = 0;
}

async function loadChapter(bookName, abbrev, chapter) {
  const biblePage = document.getElementById('bible-content');
  if (!biblePage) return;

  if (abbrev === 'null' || !abbrev) {
    biblePage.innerHTML = `
      <div class="mb-4 animate-fade-in">
        <button onclick="openBook('${bookName}')" class="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1 mb-4 transition-colors font-semibold">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          Voltar aos Capítulos
        </button>
        <h2 class="text-2xl font-serif font-bold text-cyan-300 mb-2">${bookName} ${chapter}</h2>
        <div class="p-6 bg-slate-700/80 rounded-xl border border-cyan-400/30 mt-4 shadow-sm">
          <p class="text-cyan-200/80 leading-relaxed text-center">Os livros deuterocanônicos (como ${bookName}) não estão disponíveis na base de dados JSON utilizada por esta API de código aberto.</p>
        </div>
      </div>`;
    return;
  }

  biblePage.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12">
      <div class="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p class="text-cyan-300 text-sm text-center font-semibold">Carregando Bíblia...</p>
    </div>`;

  try {
    const verses = await localBibleAPI.getChapter(currentBibleVersion, abbrev, chapter);

    let html = `
      <div class="mb-6 animate-fade-in">
        <div class="flex items-center justify-between mb-6">
          <button onclick="openBook('${bookName}')" class="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1 transition-colors font-semibold">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            Voltar aos Capítulos
          </button>
          <span class="text-xs text-teal-300 font-medium">${currentBibleVersion.toUpperCase()}</span>
        </div>
        <h2 class="text-3xl font-serif font-bold bg-gradient-to-r from-violet-300 via-cyan-300 to-teal-300 bg-clip-text text-transparent mb-6 border-b border-cyan-400/30 pb-4">${bookName} ${chapter}</h2>
        <div class="space-y-3 bg-slate-800/80 p-8 rounded-xl border border-cyan-400/30 shadow-lg">`;

    verses.forEach(verse => {
      html += `
        <p class="text-slate-100 leading-relaxed text-base flex gap-4 hover:bg-cyan-500/10 p-3 -mx-3 rounded transition-all duration-200">
          <sup class="text-pink-400 font-bold mt-1 shrink-0 text-sm">${verse.number}</sup>
          <span class="text-slate-200">${verse.text}</span>
        </p>`;
    });

    html += `
        </div>
        <div class="mt-6 text-center">
          <p class="text-slate-500 text-xs">Total de versículos: <span class="text-cyan-300 font-bold">${verses.length}</span></p>
        </div>
      </div>`;

    biblePage.innerHTML = html;
    biblePage.scrollTop = 0;
  } catch (error) {
    biblePage.innerHTML = `
      <div class="mb-4 animate-fade-in">
        <button onclick="openBook('${bookName}')" class="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1 mb-4 font-semibold">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          Voltar
        </button>
        <div class="p-6 bg-red-500/20 border border-red-400/50 rounded-xl">
          <p class="text-red-300 text-center font-semibold">Erro ao carregar o capítulo. Verifique a sua ligação à internet.</p>
          <p class="text-red-200/60 text-xs mt-2 text-center">${error.message}</p>
        </div>
      </div>`;
  }
}

// ==========================================
// PROGRESSO E LEITURAS
// ==========================================
function updateProgress() {
  const total = readingPlan.length || 365;
  const completed = completedReadings.size;
  const percent = Math.round((completed / total) * 100) || 0;

  const circle = document.getElementById('progress-circle');
  if (circle) {
    const circumference = 2 * Math.PI * 35;
    circle.style.strokeDashoffset = String(circumference - (percent / 100) * circumference);
  }

  const progressPercent = document.getElementById('progress-percent');
  if (progressPercent) progressPercent.textContent = `${percent}%`;

  const progressText = document.getElementById('progress-text');
  if (progressText) progressText.textContent = `${completed} de ${total}`;

  const currentDate = document.getElementById('current-date');
  if (currentDate) {
    currentDate.textContent = new Date().toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  const statCompleted = document.getElementById('stat-completed');
  if (statCompleted) statCompleted.textContent = String(completed);

  const statRemaining = document.getElementById('stat-remaining');
  if (statRemaining) statRemaining.textContent = String(total - completed);

  const statStreak = document.getElementById('stat-streak');
  if (statStreak) statStreak.textContent = String(calculateStreak());
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.className = btn.dataset.filter === filter
      ? 'filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-cyan-500 text-slate-900 transition-all whitespace-nowrap'
      : 'filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-all whitespace-nowrap';
  });
  renderReadings();
}

function renderReadings() {
  const container = document.getElementById('readings-container');
  if (!container) return;

  let filtered = readingPlan;
  if (currentFilter === 'pending') filtered = readingPlan.filter(r => !completedReadings.has(r.id));
  else if (currentFilter === 'completed') filtered = readingPlan.filter(r => completedReadings.has(r.id));

  const periods = {};
  filtered.forEach(r => {
    if (!periods[r.period]) periods[r.period] = [];
    periods[r.period].push(r);
  });

  container.innerHTML = '';
  if (Object.keys(periods).length === 0) {
    container.innerHTML = '<div class="text-center py-12"><p class="text-slate-400 text-lg">Nenhuma leitura encontrada</p></div>';
    return;
  }

  Object.entries(periods).forEach(([period, readings]) => {
    const totalInPeriod = readingPlan.filter(r => r.period === period).length;
    const completedInPeriod = readingPlan.filter(r => r.period === period && completedReadings.has(r.id)).length;

    const periodDiv = document.createElement('div');
    periodDiv.className = 'animate-fade-in mb-8';
    periodDiv.innerHTML = `
      <div class="period-header bg-slate-800/90 rounded-xl p-4 mb-4 border border-slate-700 shadow-sm">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-semibold text-cyan-200 font-serif">${period}</h2>
          <span class="text-sm text-slate-400">${completedInPeriod}/${totalInPeriod} completas</span>
        </div>
        <div class="h-2 bg-slate-700 rounded-full mt-3 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full transition-all duration-500" style="width: ${(completedInPeriod / totalInPeriod) * 100}%"></div>
        </div>
      </div>
      <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        ${readings.map(r => {
          const done = completedReadings.has(r.id);
          return `
            <div class="reading-card ${done ? 'completed' : ''} bg-slate-800 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 cursor-pointer" onclick="toggleReading('${r.id}')">
              <div class="flex items-start gap-3">
                <div class="card-check w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-emerald-500' : 'bg-slate-700'}">
                  ${done
                    ? '<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>'
                    : `<span class="text-xs text-slate-300 font-medium">${r.day}</span>`}
                </div>
                <div>
                  <p class="text-cyan-300 font-semibold text-sm truncate">${r.passage}</p>
                  <p class="text-slate-300 text-sm mt-1">${r.description}</p>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>`;

    container.appendChild(periodDiv);
  });
}

function toggleReading(readingId) {
  if (completedReadings.has(readingId)) completedReadings.delete(readingId);
  else completedReadings.set(readingId, { completed_at: new Date().toISOString() });

  localDB.save();
  updateProgress();
  updateDashboardStats();
  renderReadings();
  renderCalendar();
  renderAnnualCalendar();
}

// ==========================================
// CALENDÁRIOS
// ==========================================
function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  document.getElementById('calendar-month').textContent = `${monthNames[month]} ${year}`;

  grid.innerHTML = '';

  for (let i = 0; i < new Date(year, month, 1).getDay(); i++) {
    grid.appendChild(document.createElement('div'));
  }

  const today = new Date();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEl = document.createElement('div');
    const dayId = String(day).padStart(3, '0');
    const hasReading = completedReadings.has(dayId);
    const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
    dayEl.className = `calendar-day p-3 text-center rounded-lg cursor-pointer ${hasReading ? 'completed' : 'bg-slate-700'} ${isToday ? 'today border border-cyan-400' : ''}`;
    dayEl.textContent = String(day);
    grid.appendChild(dayEl);
  }
}

function previousMonth() {
  currentMonth.setMonth(currentMonth.getMonth() - 1);
  renderCalendar();
}

function nextMonth() {
  currentMonth.setMonth(currentMonth.getMonth() + 1);
  renderCalendar();
}

function renderAnnualCalendar() {
  const grid = document.getElementById('months-grid');
  const yearDisplay = document.getElementById('calendar-year-display');
  if (!grid || !yearDisplay) return;

  yearDisplay.textContent = String(currentYear);
  grid.innerHTML = '';

  const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const today = new Date();

  for (let month = 0; month < 12; month++) {
    const monthDiv = document.createElement('div');
    monthDiv.className = 'bg-slate-700/50 rounded-lg p-4 border border-cyan-400/30';

    let monthHTML = `
      <h3 class="text-lg font-bold text-cyan-300 mb-3">${monthNames[month]} ${currentYear}</h3>
      <div class="grid grid-cols-7 gap-1">
        <div class="text-center text-xs font-semibold text-slate-400">D</div>
        <div class="text-center text-xs font-semibold text-slate-400">S</div>
        <div class="text-center text-xs font-semibold text-slate-400">T</div>
        <div class="text-center text-xs font-semibold text-slate-400">Q</div>
        <div class="text-center text-xs font-semibold text-slate-400">Q</div>
        <div class="text-center text-xs font-semibold text-slate-400">S</div>
        <div class="text-center text-xs font-semibold text-slate-400">S</div>`;

    const firstDay = new Date(currentYear, month, 1).getDay();
    for (let i = 0; i < firstDay; i++) monthHTML += '<div></div>';

    const daysInMonth = new Date(currentYear, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentYear}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isCompleted = Array.from(completedReadings.values()).some(r => r.completed_at && String(r.completed_at).startsWith(dateStr));
      const isToday = today.getFullYear() === currentYear && today.getMonth() === month && today.getDate() === day;

      let dayClass = 'text-center text-xs py-1 rounded ';
      if (isCompleted) dayClass += 'bg-green-500 text-white font-bold';
      else if (isToday) dayClass += 'bg-cyan-500/30 border border-cyan-400 text-cyan-300 font-bold';
      else dayClass += 'text-slate-300 hover:bg-slate-600';

      monthHTML += `<div class="${dayClass}">${day}</div>`;
    }

    monthHTML += '</div>';
    monthDiv.innerHTML = monthHTML;
    grid.appendChild(monthDiv);
  }
}

function previousYear() {
  currentYear--;
  renderAnnualCalendar();
}

function nextYear() {
  currentYear++;
  renderAnnualCalendar();
}

// ==========================================
// DEVOCIONAL
// ==========================================
function saveDevocional() {
  const date = document.getElementById('devocional-date')?.value;
  const text = document.getElementById('devocional-text')?.value;
  const msg = document.getElementById('devocional-message');

  if (!date || !text || !text.trim()) {
    if (msg) {
      msg.textContent = 'Preencha todos os campos';
      msg.className = 'text-sm text-red-400 font-medium';
      setTimeout(() => { msg.textContent = ''; }, 3000);
    }
    return;
  }

  devotionals.set(`dev_${date}`, { devocional_date: date, devocional_content: text.trim() });
  localDB.save();
  renderDevocionals();

  if (msg) {
    msg.textContent = 'Guardado com sucesso! ✓';
    msg.className = 'text-sm text-emerald-400 font-medium';
    setTimeout(() => { msg.textContent = ''; }, 3000);
  }

  const area = document.getElementById('devocional-text');
  if (area) area.value = '';
}

function renderDevocionals() {
  const container = document.getElementById('devocionals-list');
  if (!container) return;
  if (devotionals.size === 0) {
    container.innerHTML = '<p class="text-slate-400 text-center py-8">Nenhum devocional guardado ainda.</p>';
    return;
  }

  container.innerHTML = Array.from(devotionals.values())
    .sort((a, b) => new Date(b.devocional_date) - new Date(a.devocional_date))
    .map(dev => `
      <div class="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-semibold text-violet-300">${dev.devocional_date.split('-').reverse().join('/')}</h3>
          <button onclick="deleteDevocional('dev_${dev.devocional_date}')" class="text-red-400 hover:text-red-300 text-sm">Eliminar</button>
        </div>
        <p class="text-slate-300 text-sm whitespace-pre-wrap">${dev.devocional_content}</p>
      </div>
    `).join('');
}

function deleteDevocional(id) {
  if (!confirm('Eliminar devocional?')) return;
  devotionals.delete(id);
  localDB.save();
  renderDevocionals();
}

// ==========================================
// DASHBOARD
// ==========================================
function initializeDashboard() {
  updateDailyReading();
  updateDashboardStats();
  renderUpcomingReadings();
}

function getCurrentDay() {
  const startDate = new Date('2026-01-01T00:00:00');
  const today = new Date();
  const diffMs = today.setHours(0, 0, 0, 0) - startDate.getTime();
  const day = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(day, 365));
}

function updateDailyReading() {
  const day = getCurrentDay();
  const reading = readingPlan[day - 1];
  if (!reading) return;

  const today = new Date().toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  document.getElementById('today-date').textContent = `${today} (Dia ${day} de 365)`;
  document.getElementById('reading-day').textContent = `Dia ${day}`;
  document.getElementById('reading-period').textContent = `Período: ${reading.period}`;
  document.getElementById('reading-passage').textContent = reading.passage;
  document.getElementById('reading-description').textContent = reading.description;

  const completeBtn = document.getElementById('complete-btn');
  const isCompleted = completedReadings.has(reading.id);
  completeBtn.textContent = isCompleted ? '✓ Lido Hoje' : '✓ Marcar como Lido';
  completeBtn.classList.toggle('opacity-70', isCompleted);
  completeBtn.disabled = isCompleted;
}

function renderUpcomingReadings() {
  const day = getCurrentDay();
  const container = document.getElementById('upcoming-readings');
  if (!container) return;

  const upcomingDays = readingPlan.slice(day, Math.min(day + 5, readingPlan.length));
  container.innerHTML = upcomingDays.map((reading, index) => `
    <div class="bg-slate-700/40 rounded-lg p-3 border border-cyan-400/20">
      <div class="flex justify-between items-start">
        <div>
          <p class="text-cyan-300 font-semibold text-sm">Dia ${day + index + 1}</p>
          <p class="text-slate-300 text-sm">${reading.passage}</p>
        </div>
        <span class="text-xs text-slate-500">${reading.period}</span>
      </div>
    </div>
  `).join('');
}

function markTodayAsComplete() {
  const day = getCurrentDay();
  const reading = readingPlan[day - 1];
  if (!reading) return;

  completedReadings.set(reading.id, { completed_at: new Date().toISOString() });
  localDB.save();

  updateProgress();
  updateDailyReading();
  updateDashboardStats();
  renderReadings();
  renderCalendar();
  renderAnnualCalendar();
}

function updateDashboardStats() {
  const completed = completedReadings.size;
  const percent = Math.round((completed / (readingPlan.length || 365)) * 100);
  const streak = calculateStreak();

  document.getElementById('days-completed').textContent = String(completed);
  document.getElementById('percent-complete').textContent = `${percent}%`;
  document.getElementById('streak-count').textContent = String(streak);

  const progressBar = document.getElementById('progress-bar');
  if (progressBar) progressBar.style.width = `${percent}%`;
}

function calculateStreak() {
  let streak = 0;
  const total = readingPlan.length || 365;
  for (let i = total; i >= 1; i--) {
    const id = String(i).padStart(3, '0');
    if (completedReadings.has(id)) streak++;
    else if (streak > 0) break;
  }
  return streak;
}

function resetProgress() {
  if (!confirm('⚠️ Tem certeza que quer reiniciar o progresso?')) return;
  completedReadings.clear();
  localDB.save();
  updateProgress();
  updateDailyReading();
  updateDashboardStats();
  renderReadings();
  renderCalendar();
  renderAnnualCalendar();
}

function readBibleToday() {
  switchTab('biblia');
  setTimeout(() => {
    const booksContainer = document.getElementById('books-container');
    if (booksContainer) booksContainer.scrollIntoView({ behavior: 'smooth' });
  }, 300);
}

// ==========================================
// APRENDIZADOS
// ==========================================
let currentTag = '';
let currentAprendizadoFilter = 'todos';
let aprendizados = new Map(JSON.parse(localStorage.getItem('bible_app_aprendizados') || '[]'));

function populateAprendizadoDays() {
  const select = document.getElementById('aprendizado-dia');
  if (!select) return;
  const prev = select.value;
  select.innerHTML = '<option value="">Selecione um dia...</option>';
  for (let i = 1; i <= (readingPlan.length || 365); i++) {
    const option = document.createElement('option');
    option.value = String(i);
    option.textContent = `Dia ${i}`;
    select.appendChild(option);
  }
  select.value = prev;
}

function setMarkTag(tag) {
  currentTag = tag;
  document.querySelectorAll('.mark-tag-btn').forEach(btn => {
    const active = btn.dataset.tag === tag;
    btn.classList.toggle('ring-2', active);
    btn.classList.toggle('ring-white', active);
  });
}

function saveAprendizado() {
  const dia = document.getElementById('aprendizado-dia')?.value;
  const titulo = document.getElementById('aprendizado-titulo')?.value.trim();
  const texto = document.getElementById('aprendizado-texto')?.value.trim();
  const msg = document.getElementById('aprendizado-message');

  if (!dia || !titulo || !texto || !currentTag) {
    if (msg) {
      msg.textContent = 'Preencha dia, título, texto e etiqueta.';
      msg.className = 'text-sm text-red-400 font-medium';
      setTimeout(() => { msg.textContent = ''; }, 3000);
    }
    return;
  }

  const id = `apr_${Date.now()}`;
  aprendizados.set(id, { id, dia, titulo, texto, tag: currentTag, created_at: new Date().toISOString() });
  localStorage.setItem('bible_app_aprendizados', JSON.stringify(Array.from(aprendizados.entries())));
  renderAprendizados();

  if (msg) {
    msg.textContent = 'Aprendizado guardado! ✓';
    msg.className = 'text-sm text-emerald-400 font-medium';
    setTimeout(() => { msg.textContent = ''; }, 3000);
  }

  document.getElementById('aprendizado-titulo').value = '';
  document.getElementById('aprendizado-texto').value = '';
  currentTag = '';
  document.querySelectorAll('.mark-tag-btn').forEach(btn => btn.classList.remove('ring-2', 'ring-white'));
}

function filterAprendizados(filter) {
  currentAprendizadoFilter = filter;
  document.querySelectorAll('.filter-aprendizado').forEach(btn => {
    btn.className = btn.dataset.filter === filter
      ? 'filter-aprendizado px-3 py-2 rounded-lg text-sm font-medium bg-cyan-500 text-slate-900 transition-all'
      : 'filter-aprendizado px-3 py-2 rounded-lg text-sm font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-all';
  });
  renderAprendizados();
}

function renderAprendizados() {
  const list = document.getElementById('aprendizados-list');
  if (!list) return;

  let items = Array.from(aprendizados.values()).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  if (currentAprendizadoFilter !== 'todos') items = items.filter(item => item.tag === currentAprendizadoFilter);

  if (items.length === 0) {
    list.innerHTML = '<p class="text-slate-400 text-center py-8">Nenhum aprendizado encontrado.</p>';
    return;
  }

  const labels = {
    importante: '🔴 Importante',
    verso: '📖 Versículo',
    promessa: '✨ Promessa',
    pergunta: '❓ Dúvida',
    oracao: '🙏 Oração'
  };

  list.innerHTML = items.map(item => `
    <div class="bg-slate-800 rounded-xl p-5 border border-pink-400/20">
      <div class="flex items-start justify-between gap-4 mb-3">
        <div>
          <p class="text-xs text-slate-400">Dia ${item.dia}</p>
          <h4 class="text-pink-300 font-semibold">${item.titulo}</h4>
        </div>
        <span class="text-xs px-2 py-1 rounded bg-slate-700 text-cyan-300">${labels[item.tag] || item.tag}</span>
      </div>
      <p class="text-slate-300 text-sm whitespace-pre-wrap mb-4">${item.texto}</p>
      <div class="flex justify-end">
        <button onclick="deleteAprendizado('${item.id}')" class="text-red-400 hover:text-red-300 text-sm">Eliminar</button>
      </div>
    </div>
  `).join('');
}

function deleteAprendizado(id) {
  if (!confirm('Eliminar aprendizado?')) return;
  aprendizados.delete(id);
  localStorage.setItem('bible_app_aprendizados', JSON.stringify(Array.from(aprendizados.entries())));
  renderAprendizados();
}

// ==========================================
// BOOTSTRAP
// ==========================================
function initializeMainAppUI() {
  updateProgress();
  renderReadings();
  renderCalendar();
  renderAnnualCalendar();
  renderDevocionals();
  renderBooks();
  initializeDashboard();
  populateAprendizadoDays();
  renderAprendizados();
}

function goToLogin() {
  document.getElementById('landing-page').style.display = 'none';
  document.getElementById('login-page').classList.remove('hidden');
  document.getElementById('login-page').style.display = 'flex';
}

function handleLogin() {
  const name = document.getElementById('login-name').value.trim();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();

  if (!name || !email || !password) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  const users = JSON.parse(localStorage.getItem('cronograma-users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert('Email ou senha incorretos.');
    return;
  }

  currentUser = { name: user.name, email: user.email };
  localStorage.setItem('cronograma-current-user', JSON.stringify(currentUser));
  showMainApp();
}

function handleRegister() {
  const name = document.getElementById('login-name').value.trim();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();

  if (!name || !email || !password) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  if (!email.includes('@')) {
    alert('Email inválido.');
    return;
  }

  if (password.length < 4) {
    alert('A senha deve ter no mínimo 4 caracteres.');
    return;
  }

  const users = JSON.parse(localStorage.getItem('cronograma-users') || '[]');
  if (users.some(u => u.email === email)) {
    alert('Este email já está registrado.');
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem('cronograma-users', JSON.stringify(users));

  currentUser = { name, email };
  localStorage.setItem('cronograma-current-user', JSON.stringify(currentUser));
  showMainApp();
}

function logout() {
  if (!confirm('Tem certeza que deseja sair?')) return;
  localStorage.removeItem('cronograma-current-user');
  currentUser = null;
  location.reload();
}

function initializeApp() {
  if (currentUser && document.getElementById('user-greeting')) {
    document.getElementById('user-greeting').textContent = `Bem-vindo, ${currentUser.name}! 👋`;
  }
  initializeReadingPlan();
  localDB.load();
  document.getElementById('devocional-date').value = new Date().toISOString().split('T')[0];
  if (document.getElementById('year')) document.getElementById('year').textContent = String(new Date().getFullYear());
  initializeMainAppUI();
}

function showMainApp() {
  document.getElementById('landing-page').style.display = 'none';
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('main-app').classList.remove('hidden');
  document.getElementById('main-app').style.display = 'block';
  initializeApp();
}

function checkAuth() {
  const savedUser = localStorage.getItem('cronograma-current-user');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    showMainApp();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
});

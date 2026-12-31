const BASE_CATEGORIES = [
  {id:'inversion', name:'Inversión', icon:'📈', base:true},
  {id:'pasajes',   name:'Pasajes',   icon:'🚌', base:true},
  {id:'ads',       name:'Ads',       icon:'📣', base:true},
  {id:'salidas',   name:'Salidas',   icon:'🎉', base:true},
  {id:'comida',    name:'Comida',    icon:'🍔', base:true},
  {id:'servicios', name:'Servicios', icon:'💡', base:true},
  {id:'ropa',      name:'Ropa',      icon:'👟', base:true},
  {id:'otros',     name:'Otros',     icon:'🗂️', base:true},
];

const THEMES = {
  negro:   {label:'Negro',   bg:'#141414', card:'#1c1c1c', line:'#2c2c2c', bone:'#f2f0ea', muted:'#8a8680', accent:'#e8442c', accentDim:'#5c2016', chip:'#111111', swatch:'#141414'},
  azul:    {label:'Azul',    bg:'#0d1420', card:'#141d2b', line:'#233047', bone:'#eef3fa', muted:'#7c93ad', accent:'#2f7dd8', accentDim:'#173a63', chip:'#0f1621', swatch:'#2f7dd8'},
  celeste: {label:'Celeste', bg:'#0c1a1f', card:'#12242b', line:'#1f3843', bone:'#eaf6f9', muted:'#7fa8b3', accent:'#22b8e8', accentDim:'#0f4a5c', chip:'#0e1c21', swatch:'#22b8e8'},
  morado:  {label:'Morado',  bg:'#160f22', card:'#201533', line:'#33234c', bone:'#f2ecfa', muted:'#9c85bd', accent:'#9b4de0', accentDim:'#3f2064', chip:'#180f24', swatch:'#9b4de0'},
  rojo:    {label:'Rojo',    bg:'#1c0f0f', card:'#2a1414', line:'#432020', bone:'#faeeee', muted:'#c08a8a', accent:'#e8302f', accentDim:'#5c1414', chip:'#1e1010', swatch:'#e8302f'},
  rosado:  {label:'Rosado',  bg:'#1f0f18', card:'#2b1421', line:'#472034', bone:'#faeef5', muted:'#c98aae', accent:'#ec4899', accentDim:'#5c1d3c', chip:'#20101a', swatch:'#ec4899'},
  verde:   {label:'Verde',   bg:'#0f1a11', card:'#16261a', line:'#26402c', bone:'#eefaf0', muted:'#8fb897', accent:'#4ade80', accentDim:'#1c4d2c', chip:'#101c13', swatch:'#4ade80'},
  turquesa:{label:'Turquesa',bg:'#08201f', card:'#0e2c2a', line:'#1d443f', bone:'#e9faf7', muted:'#7db8ae', accent:'#1de9b6', accentDim:'#0c4d43', chip:'#0a2321', swatch:'#1de9b6'},
  naranja: {label:'Naranja', bg:'#1f130a', card:'#2c1c0e', line:'#472c15', bone:'#faf0e6', muted:'#c9986b', accent:'#f5851f', accentDim:'#5c360f', chip:'#20140a', swatch:'#f5851f'},
  amarillo:{label:'Amarillo',bg:'#1c1808', card:'#282011', line:'#43371a', bone:'#faf6e6', muted:'#c7b071', accent:'#f5c518', accentDim:'#5c4810', chip:'#1e1a0a', swatch:'#f5c518'},
  gris:    {label:'Gris',    bg:'#16181c', card:'#20242b', line:'#333a44', bone:'#eef1f5', muted:'#8a94a3', accent:'#aab4c2', accentDim:'#3a424e', chip:'#181b20', swatch:'#aab4c2'},
  marino:  {label:'Azul Marino', bg:'#080c1a', card:'#0f1730', line:'#1e2a52', bone:'#e9eefc', muted:'#7b88b5', accent:'#3b56f0', accentDim:'#16205c', chip:'#0a0f22', swatch:'#3b56f0'},
  blanco:  {label:'Blanco',  bg:'#f7f5f1', card:'#ffffff', line:'#e3e0d8', bone:'#181614', muted:'#8a8680', accent:'#e8442c', accentDim:'#fbdad4', chip:'#efece6', swatch:'#ffffff'},
};

// Paleta de colores distintivos para el gráfico circular (independiente del tema)
const CAT_PALETTE = [
  '#e8442c', '#2f7dd8', '#22b8e8', '#9b4de0', '#4ade80',
  '#f5851f', '#f2c94c', '#ec4899', '#14b8a6', '#a3623b',
  '#64d2ff', '#c084fc', '#84cc16', '#fb7185', '#38bdf8',
];

let expenses = [];
let customCategories = [];
let selectedCat = null;
let activeDonutCat = null;
let viewYear = new Date().getFullYear();  // mes que se está viendo en la pantalla principal
let viewMonth = new Date().getMonth();    // (no siempre es el mes real de hoy: se puede navegar)
const STORAGE_KEY = 'timeless_expenses_log';
const THEME_KEY = 'timeless_expenses_theme';
const CUSTOM_CAT_KEY = 'timeless_custom_categories';
const ACCENT_THEME_KEY = 'timeless_accent_theme';
const CAT_COLOR_KEY = 'timeless_category_colors';
const BUDGET_KEY = 'timeless_category_budgets';
const GROUPS_KEY = 'timeless_cat_groups';
const RECURRING_KEY = 'timeless_recurring';
const GENERAL_BUDGET_KEY = 'timeless_general_budget'; // legado: presupuesto recurrente (pre-migración a por-mes)
const GROUP_BUDGET_KEY = 'timeless_group_budgets'; // legado: igual que arriba, por grupo
const MONTH_BUDGET_KEY = 'timeless_month_budgets';
const REMINDERS_KEY = 'timeless_reminders';
const CAT_OVERRIDE_KEY = 'timeless_cat_overrides';
const DELETED_BASE_KEY = 'timeless_deleted_base_cats';
const CAT_ORDER_KEY = 'timeless_cat_order'; // orden personalizado de la grilla de categorías (ids)
const SHOW_CAT_COMPARE_KEY = 'timeless_show_cat_compare';
const CASHBACK_KEY = 'timeless_cashback';
const CASHBACK_EXCLUDE_KEY = 'timeless_cashback_exclude'; // id del grupo "negocio" que NO recibe cashback
const AVOIDABLE_KEY = 'timeless_avoidable'; // ids de gastos marcados "evitables" para el simulador de ahorro
const SIM_AUTO_AVOID_KEY = 'timeless_sim_auto_avoid_cats'; // categorías "siempre innecesaria" (simulador)
const AVOIDABLE_EXCEPT_KEY = 'timeless_avoidable_exceptions'; // gastos marcados a mano como necesarios pese a la regla
const RANGE_GOAL_KEY = 'timeless_range_goal'; // meta puntual de gasto entre dos fechas (puede cruzar de un mes a otro)
const FREQ_NOTE_KEY = 'timeless_freq_notes'; // notas frecuentes por categoría, para llenar la Nota de un toque
const RANGE_VIEW_KEY = 'timeless_range_view'; // vista de la barrita del límite con periodos: 'periodo' (por defecto) o 'rango'
const RANGE_REMAINING_KEY = 'timeless_range_show_remaining'; // la barrita muestra "cuánto te queda" en vez de "gastado de total" ('1' = sí)
const RANGE_BUTTONS_KEY = 'timeless_range_buttons'; // qué botones salen en la barrita: {eye, view, edit}
const RANGE_ADV_OPEN_KEY = 'timeless_range_adv_open'; // "Ajustes adicionales" del límite (abierto por defecto; '0' = plegado)
const ATAJO_DONE_KEY = 'timeless_atajo_procesados'; // marcas (t) / firmas de gastos que ya entraron por el atajo del iPhone
const RANGE_BAR_HIDDEN_KEY = 'timeless_range_bar_hidden'; // barrita del límite por rango oculta en la pantalla principal
const CONTEXT_LAST_SYNC_KEY = 'timeless_context_last_sync'; // último envío completo del contexto a Sheets (transitorio)
// En la app PERSONAL se pre-crean los grupos "Timeless" y "Personal".
// (En el repo de amigos este flag va en false — diferencia intencional.)
const PRECREATE_GROUPS = true;
const EYEBROW_KEY = 'timeless_eyebrow_text';
const EYEBROW_DEFAULT = 'Timeless · Control personal';

// ---------- Sincronización con Google Sheets (opcional) ----------
// URL del Web App de Apps Script (termina en /exec). Mientras esté el texto
// de relleno, la app funciona exactamente igual que siempre: solo localStorage.
const SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyrBdHPotM_u1YiXfc3glhlz3aIZM6_GYsPxl4YLFAQeUpzla17j5YGRspCkd7cRix_/exec';
/* ---------- Clave de acceso al Apps Script ----------
 * El Apps Script puede exigir una clave para escribir. Se escribe UNA VEZ
 * POR APARATO y se guarda solo en este navegador: no esta en el repo ni
 * viaja a ningun lado que no sea el propio Apps Script.
 *
 * Para escribirla: abrir la app con #clave al final de la direccion.
 *
 * Desde el 17-oct-2026 la app SI lee la respuesta del Apps Script, asi que si
 * la clave esta mal se entera: el gasto se queda en la cola y sale una franja
 * roja arriba. Antes iba con mode:'no-cors' y fallaba en silencio.
 */
const CLAVE_API_KEY = 'timeless_clave_api';
function claveApi(){
  try{ return localStorage.getItem(CLAVE_API_KEY) || ''; }catch(e){ return ''; }
}
function cuerpoApi(obj){
  const k = claveApi();
  const o = Object.assign({}, obj || {});
  if(k) o.k = k;
  return JSON.stringify(o);
}
if(typeof location !== 'undefined' && location.hash === '#clave'){
  setTimeout(() => {
    let actual = ''; try{ actual = localStorage.getItem(CLAVE_API_KEY) || ''; }catch(e){}
    const v = prompt('Clave de acceso de Timeless para este aparato:' +
                     (actual ? '\n\n(ya hay una guardada — escribe la nueva, o cancela para dejarla)' : ''), actual);
    if(v !== null){
      try{ localStorage.setItem(CLAVE_API_KEY, String(v).trim()); }catch(e){}
      history.replaceState(null,'',location.pathname);
      location.reload();
    }
  }, 300);
}

const SHEETS_PENDING_KEY = 'timeless_sheets_pending';

// Temas "neutros": solo cambian fondo/tarjetas, conservan el ultimo acento elegido.
const NEUTRAL_THEMES = ['negro', 'blanco'];
let lastAccentTheme = 'azul';

let catOverrides = {};   // {catId: {name, icon}} — ediciones sobre categorías base o personalizadas
let deletedBaseCats = []; // ids de BASE_CATEGORIES que el usuario eliminó en este dispositivo
let catFrequentNotes = {}; // {catId: [texto, ...]} — notas frecuentes por categoría (botones rápidos al agregar un gasto)

function loadFrequentNotes(){
  try{ catFrequentNotes = JSON.parse(localStorage.getItem(FREQ_NOTE_KEY)) || {}; }
  catch(e){ catFrequentNotes = {}; }
  // Formato viejo: una sola nota por categoría como texto. Se migra a lista.
  let migrado = false;
  Object.keys(catFrequentNotes).forEach(id=>{
    const v = catFrequentNotes[id];
    if(typeof v === 'string'){
      if(v.trim()) catFrequentNotes[id] = [v.trim()]; else delete catFrequentNotes[id];
      migrado = true;
    } else if(!Array.isArray(v)){
      delete catFrequentNotes[id]; migrado = true;
    } else if(v.length === 0){
      delete catFrequentNotes[id]; migrado = true;
    }
  });
  if(migrado) saveFrequentNotes();
}
// Notas de una categoría (copia, para poder editarla sin tocar el original).
function freqNotesOf(catId){
  const v = catFrequentNotes[catId];
  if(Array.isArray(v)) return v.slice();
  if(typeof v === 'string' && v.trim()) return [v.trim()];
  return [];
}
// Guarda la lista de una categoría: limpia vacíos y repetidos; si queda vacía, borra la entrada.
function setFreqNotes(catId, list){
  const limpias = [];
  (list || []).forEach(t=>{
    const txt = String(t).trim();
    if(txt && limpias.indexOf(txt) === -1) limpias.push(txt);
  });
  if(limpias.length) catFrequentNotes[catId] = limpias; else delete catFrequentNotes[catId];
  saveFrequentNotes();
}
function saveFrequentNotes(){
  try{ localStorage.setItem(FREQ_NOTE_KEY, JSON.stringify(catFrequentNotes)); }catch(e){}
}

function loadCatOverrides(){
  try{ catOverrides = JSON.parse(localStorage.getItem(CAT_OVERRIDE_KEY)) || {}; }
  catch(e){ catOverrides = {}; }
}
function saveCatOverrides(){
  try{ localStorage.setItem(CAT_OVERRIDE_KEY, JSON.stringify(catOverrides)); }catch(e){}
}
function loadDeletedBaseCats(){
  try{ deletedBaseCats = JSON.parse(localStorage.getItem(DELETED_BASE_KEY)) || []; }
  catch(e){ deletedBaseCats = []; }
}
function saveDeletedBaseCats(){
  try{ localStorage.setItem(DELETED_BASE_KEY, JSON.stringify(deletedBaseCats)); }catch(e){}
}

let catOrder = []; // ids en el orden que el usuario acomodó (arrastrando en modo Editar)
function loadCatOrder(){
  try{ catOrder = JSON.parse(localStorage.getItem(CAT_ORDER_KEY)) || []; }
  catch(e){ catOrder = []; }
}
function saveCatOrder(){
  try{ localStorage.setItem(CAT_ORDER_KEY, JSON.stringify(catOrder)); }catch(e){}
}

let showCatCompare = false; // oculto por defecto; el botón 📊 activa los indicadores ▲/▼ vs. mes anterior
function loadShowCatCompare(){
  try{ showCatCompare = localStorage.getItem(SHOW_CAT_COMPARE_KEY) === '1'; }
  catch(e){ showCatCompare = false; }
}
function saveShowCatCompare(){
  try{ localStorage.setItem(SHOW_CAT_COMPARE_KEY, showCatCompare ? '1' : '0'); }catch(e){}
}

function allCategories(){
  const base = BASE_CATEGORIES.filter(c => deletedBaseCats.indexOf(c.id) === -1);
  const list = base.concat(customCategories).map(c=>{
    const ov = catOverrides[c.id];
    return ov ? Object.assign({}, c, ov) : c;
  });
  // Aplica el orden personalizado si existe; lo que no esté en catOrder queda al
  // final en su orden natural (Array.sort es estable). Así categorías nuevas
  // aparecen al final hasta que las muevas.
  if(catOrder.length){
    list.sort((a,b)=>{
      let ia = catOrder.indexOf(a.id); if(ia === -1) ia = Infinity;
      let ib = catOrder.indexOf(b.id); if(ib === -1) ib = Infinity;
      return ia - ib;
    });
  }
  return list;
}
function catById(id){ return allCategories().find(c=>c.id===id); }
function fmt(n){ return Number(n).toLocaleString('es-PE', {minimumFractionDigits:2, maximumFractionDigits:2}); }

// Color estable por id de categoría (hash simple -> índice de paleta)
function catColor(id){
  let h = 0;
  for(let i=0;i<id.length;i++){ h = (h*31 + id.charCodeAt(i)) >>> 0; }
  return CAT_PALETTE[h % CAT_PALETTE.length];
}

// Color del punto/bolita de una categoría: usa su color personalizado si tiene,
// si no, el color estable por hash. (categoryColors se define más abajo.)
function categoryDotColor(id){
  const key = (typeof categoryColors !== 'undefined') ? categoryColors[id] : null;
  if(key && THEMES[key]) return THEMES[key].accent;
  return catColor(id);
}

function applyTheme(name){
  const t = THEMES[name] || THEMES.negro;

  // Color de acento: si el tema es neutro (Negro/Blanco), conservamos el ultimo
  // acento no-neutro elegido; si no, este tema pasa a ser el acento de referencia.
  let accentSrc = t;
  if(NEUTRAL_THEMES.indexOf(name) !== -1){
    accentSrc = THEMES[lastAccentTheme] || THEMES.azul;
  } else {
    lastAccentTheme = name;
    try{ localStorage.setItem(ACCENT_THEME_KEY, name); }catch(e){}
  }

  const root = document.documentElement.style;
  root.setProperty('--bg', t.bg);
  root.setProperty('--card', t.card);
  root.setProperty('--line', t.line);
  root.setProperty('--bone', t.bone);
  root.setProperty('--muted', t.muted);
  root.setProperty('--accent', accentSrc.accent);
  root.setProperty('--accent-dim', accentSrc.accentDim);
  root.setProperty('--chip', t.chip);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', t.bg);
  try{ localStorage.setItem(THEME_KEY, name); }catch(e){}
  renderSwatches(name);
}

function renderSwatches(activeName){
  const box = document.getElementById('swatches');
  box.innerHTML = '';
  Object.keys(THEMES).forEach(key=>{
    const t = THEMES[key];
    const el = document.createElement('div');
    el.className = 'swatch' + (key===activeName ? ' active' : '');
    el.innerHTML = '<div class="dot" style="background:' + t.swatch + '"></div><div class="lbl">' + t.label + '</div>';
    el.onclick = ()=> applyTheme(key);
    box.appendChild(el);
  });
}

document.getElementById('gearBtn').addEventListener('click', ()=>{
  document.getElementById('themeDrawer').classList.toggle('open');
});
// ---------- Respaldo de datos: exportar / importar ----------
// Descarga/restaura gastos, categorías personalizadas y preferencias.
// No incluye la cola de sincronización a Sheets (es solo un estado transitorio).
const BACKUP_KEYS = [STORAGE_KEY, THEME_KEY, CUSTOM_CAT_KEY, ACCENT_THEME_KEY, CAT_COLOR_KEY, EYEBROW_KEY, BUDGET_KEY, GROUPS_KEY, RECURRING_KEY, GENERAL_BUDGET_KEY, GROUP_BUDGET_KEY, MONTH_BUDGET_KEY, REMINDERS_KEY, CAT_OVERRIDE_KEY, DELETED_BASE_KEY, SHOW_CAT_COMPARE_KEY, CASHBACK_KEY, CASHBACK_EXCLUDE_KEY, AVOIDABLE_KEY, CAT_ORDER_KEY, SIM_AUTO_AVOID_KEY, AVOIDABLE_EXCEPT_KEY, RANGE_GOAL_KEY, FREQ_NOTE_KEY, RANGE_BAR_HIDDEN_KEY, RANGE_VIEW_KEY, RANGE_REMAINING_KEY, RANGE_BUTTONS_KEY, RANGE_ADV_OPEN_KEY];

function exportBackup(){
  const data = {};
  BACKUP_KEYS.forEach(k=>{
    const v = localStorage.getItem(k);
    if(v !== null) data[k] = v;
  });
  const payload = { app: 'mis-gastos', exportedAt: new Date().toISOString(), data: data };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mis-gastos-backup-' + new Date().toISOString().slice(0,10) + '.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
}

function importBackupFile(file){
  const reader = new FileReader();
  reader.onload = ()=>{
    let parsed;
    try{ parsed = JSON.parse(reader.result); }
    catch(e){ alert('El archivo no es un respaldo válido.'); return; }
    const data = (parsed && typeof parsed.data === 'object') ? parsed.data : parsed;
    if(!data || typeof data !== 'object'){ alert('El archivo no es un respaldo válido.'); return; }

    const ok = window.confirm('Esto reemplazará los gastos, categorías y preferencias actuales de este dispositivo con los del archivo.\n\n¿Continuar?');
    if(!ok) return;

    BACKUP_KEYS.forEach(k=>{
      if(Object.prototype.hasOwnProperty.call(data, k)){
        try{ localStorage.setItem(k, data[k]); }catch(e){}
      }
    });
    location.reload();
  };
  reader.readAsText(file);
}

document.getElementById('exportBtn').addEventListener('click', exportBackup);
document.getElementById('importBtn').addEventListener('click', ()=>{
  document.getElementById('importFile').click();
});
document.getElementById('importFile').addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(file) importBackupFile(file);
  e.target.value = '';
});

// ---------- Titulo (eyebrow) editable, persistido en localStorage ----------
function initEyebrow(){
  const box = document.getElementById('eyebrow');
  const txt = document.getElementById('eyebrowText');
  if(!box || !txt) return;

  try{ const s = localStorage.getItem(EYEBROW_KEY); if(s) txt.textContent = s; }catch(e){}

  let editing = false;

  function startEdit(){
    if(editing) return;
    editing = true;
    txt.setAttribute('contenteditable', 'true');
    txt.spellcheck = false;
    txt.focus();
    const range = document.createRange();
    range.selectNodeContents(txt);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function commit(){
    if(!editing) return;
    editing = false;
    txt.setAttribute('contenteditable', 'false');
    let v = txt.textContent.replace(/\s+/g, ' ').trim();
    if(!v){ v = EYEBROW_DEFAULT; }
    txt.textContent = v;
    try{ localStorage.setItem(EYEBROW_KEY, v); }catch(e){}
  }

  box.addEventListener('click', startEdit);
  txt.addEventListener('blur', commit);
  txt.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){ e.preventDefault(); txt.blur(); }
    else if(e.key === 'Escape'){
      e.preventDefault();
      try{ txt.textContent = localStorage.getItem(EYEBROW_KEY) || EYEBROW_DEFAULT; }catch(err){ txt.textContent = EYEBROW_DEFAULT; }
      txt.blur();
    }
  });
}

function loadCustomCategories(){
  try{
    const raw = localStorage.getItem(CUSTOM_CAT_KEY);
    customCategories = raw ? JSON.parse(raw) : [];
  }catch(e){
    customCategories = [];
  }
}

function saveCustomCategories(){
  try{
    localStorage.setItem(CUSTOM_CAT_KEY, JSON.stringify(customCategories));
  }catch(e){}
}

let catFormEditId = null; // null = modo crear categoría; id = editando esa categoría
let catFormFreqNotes = []; // borrador de notas frecuentes mientras se crea/edita la categoría
let catsEditMode = false; // true = muestra ✎/✕ en cada categoría (evita ruido/misclicks al agregar gastos)

function renderCats(){
  const grid = document.getElementById('catGrid');
  grid.innerHTML = '';
  grid.classList.toggle('editing', catsEditMode);

  allCategories().forEach(cat=>{
    const btn = document.createElement('div');
    btn.className = 'cat-btn' + (selectedCat===cat.id ? ' selected' : '');
    btn.dataset.id = cat.id;
    btn.innerHTML = '<span class="icon">' + cat.icon + '</span>' + cat.name;
    // Toggle: un toque selecciona, otro toque sobre la misma la deselecciona.
    // Deshabilitado mientras se editan categorías, para no mezclar "elegir categoría del gasto" con "gestionar categorías".
    btn.onclick = ()=>{
      if(catsEditMode) return;
      selectedCat = (selectedCat === cat.id) ? null : cat.id;
      renderCats();
      validateForm();
    };

    const edit = document.createElement('div');
    edit.className = 'cat-edit';
    edit.textContent = '✎';
    edit.onclick = (ev)=>{ ev.stopPropagation(); openCatForm(cat); };
    btn.appendChild(edit);

    const del = document.createElement('div');
    del.className = 'cat-del';
    del.textContent = '✕';
    del.onclick = (ev)=>{
      ev.stopPropagation();
      // "Otros" es el destino de respaldo para gastos reasignados: no se puede borrar.
      if(cat.id === 'otros'){ alert('"Otros" no se puede eliminar: es la categoría de respaldo para gastos reasignados.'); return; }
      // Confirmación antes de borrar; si tiene gastos, ofrecer moverlos a "Otros".
      const catExpenses = expenses.filter(e=>e.category === cat.id);
      if(catExpenses.length > 0){
        const ok = window.confirm('⚠️ "' + cat.name + '" tiene ' + catExpenses.length + ' gasto(s) registrado(s).\n\nAceptar: eliminar la categoría y mover esos gastos a "Otros" (no se pierden).\nCancelar: no borrar nada.');
        if(!ok) return;
        expenses.forEach(e=>{ if(e.category === cat.id) e.category = 'otros'; });
        saveExpenses();
      } else {
        const ok = window.confirm('¿Eliminar la categoría "' + cat.name + '"?');
        if(!ok) return;
      }
      if(cat.base){
        if(deletedBaseCats.indexOf(cat.id) === -1) deletedBaseCats.push(cat.id);
        saveDeletedBaseCats();
        if(catOverrides[cat.id]){ delete catOverrides[cat.id]; saveCatOverrides(); }
      } else {
        customCategories = customCategories.filter(c=>c.id !== cat.id);
        saveCustomCategories();
      }
      if(selectedCat === cat.id) selectedCat = null;
      renderCats();
      validateForm();
      renderAll(); // refleja los gastos movidos a "Otros"
    };
    btn.appendChild(del);

    if(catsEditMode) attachCatDrag(btn, cat.id);
    grid.appendChild(btn);
  });

  const addBtn = document.createElement('div');
  addBtn.className = 'cat-btn add-new';
  addBtn.innerHTML = '<span class="icon">➕</span>Nueva';
  addBtn.onclick = ()=> openCatForm(null);
  grid.appendChild(addBtn);

  const toggleBtn = document.getElementById('catsEditToggle');
  toggleBtn.textContent = catsEditMode ? '✓ Listo' : '✎ Editar';
  toggleBtn.classList.toggle('active', catsEditMode);

  const dragHint = document.getElementById('catsDragHint');
  if(dragHint) dragHint.style.display = catsEditMode ? '' : 'none';

  updateCatNoteHint();
  renderFreqNoteBtn();
}

/* ---------- Arrastrar para reordenar categorías (solo en modo Editar) ----------
   Mantén presionada una categoría ~0.3s para "agarrarla", luego arrástrala a su
   nuevo lugar y suelta. El orden se guarda en CAT_ORDER_KEY. Usa Pointer Events
   (sirve para toque y mouse). En modo Editar los tiles llevan touch-action:none
   para que arrastrar no haga scroll de la página. */
let catDrag = null; // {node, clone, offsetX, offsetY}

function attachCatDrag(node, id){
  node.addEventListener('pointerdown', (e)=>{
    // No arrancar arrastre si tocaste el lápiz o la X (esos son tap).
    if(e.target.closest('.cat-edit') || e.target.closest('.cat-del')) return;
    const startX = e.clientX, startY = e.clientY;
    let grabbed = false;
    const timer = setTimeout(()=>{ grabbed = true; beginCatDrag(node, startX, startY); }, 300);
    const move = (ev)=>{
      if(!grabbed){
        // Si mueve el dedo antes de "agarrar", cancela (fue un toque/deslizar).
        if(Math.abs(ev.clientX - startX) > 10 || Math.abs(ev.clientY - startY) > 10){ clearTimeout(timer); end(); }
        return;
      }
      ev.preventDefault();
      dragCatMove(ev);
    };
    const up = ()=>{ clearTimeout(timer); if(grabbed) endCatDrag(); end(); };
    const end = ()=>{
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  });
}

let catDragPrevOrder = null; // orden ANTES de este arrastre, para poder deshacer
function beginCatDrag(node, x, y){
  catDragPrevOrder = allCategories().map(c=> c.id);
  const rect = node.getBoundingClientRect();
  const clone = node.cloneNode(true);
  clone.className = 'cat-btn cat-drag-clone';
  clone.style.width = rect.width + 'px';
  clone.style.height = rect.height + 'px';
  clone.style.left = rect.left + 'px';
  clone.style.top = rect.top + 'px';
  document.body.appendChild(clone);
  node.classList.add('dragging');
  catDrag = { node: node, clone: clone, offsetX: x - rect.left, offsetY: y - rect.top };
  if(navigator.vibrate) { try{ navigator.vibrate(15); }catch(e){} }
}

function dragCatMove(ev){
  if(!catDrag) return;
  catDrag.clone.style.left = (ev.clientX - catDrag.offsetX) + 'px';
  catDrag.clone.style.top = (ev.clientY - catDrag.offsetY) + 'px';
  const el = document.elementFromPoint(ev.clientX, ev.clientY);
  if(!el) return;
  const tile = el.closest('.cat-btn');
  if(!tile || tile === catDrag.node) return;
  const grid = catDrag.node.parentNode;
  if(tile.parentNode !== grid) return;
  if(tile.classList.contains('add-new')){
    grid.insertBefore(catDrag.node, tile); // soltar al final (antes del botón "Nueva")
    return;
  }
  const nodes = Array.from(grid.children);
  if(nodes.indexOf(tile) < nodes.indexOf(catDrag.node)) grid.insertBefore(catDrag.node, tile);
  else grid.insertBefore(catDrag.node, tile.nextSibling);
}

function endCatDrag(){
  if(!catDrag) return;
  const grid = catDrag.node.parentNode;
  if(catDrag.clone && catDrag.clone.parentNode) catDrag.clone.parentNode.removeChild(catDrag.clone);
  catDrag.node.classList.remove('dragging');
  catDrag = null;
  // Guarda el nuevo orden a partir del DOM (los tiles reales tienen data-id; "Nueva" no).
  const newOrder = Array.from(grid.querySelectorAll('.cat-btn[data-id]')).map(el=> el.dataset.id);
  const prev = catDragPrevOrder;
  const changed = !prev || prev.join('|') !== newOrder.join('|');
  catOrder = newOrder;
  saveCatOrder();
  renderCats();
  // Botón "Deshacer" para volver al orden anterior (solo si de verdad cambió).
  if(changed && prev){
    showUndoToast('Categoría movida', ()=>{
      catOrder = prev.slice();
      saveCatOrder();
      renderCats();
    });
  }
}

// Quita tildes/mayúsculas para comparar nombres de categoría sin depender del acento exacto.
function normalizeCatName(s){
  return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// Marca visualmente cuál pill está elegida ('product'/'other') en un selector
// Producto/Otro (reutilizado por el form de agregar y el de editar).
function renderStockOnlyOpts(containerId, value){
  const box = document.getElementById(containerId);
  if(!box) return;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.classList.toggle('selected', el.getAttribute('data-v') === value);
  });
}

let selectedStockOnly = null; // 'product' | 'other' — solo aplica si la categoría es Canjes/Reposición
let lastNoteHintCat = undefined; // detecta cambio real de categoría para no pisar la elección del usuario

// Aviso sobre cómo escribir la Nota + selector Producto/Otro cuando la categoría
// elegida es "Canjes" o "Reposición": el dashboard de Timeless usa esa Nota para
// calcular qué queda pendiente por llegar de cada producto (ver timeless-crm-proyecto),
// y "Producto" hace que este gasto no cuente en ningún total de esta app (no es
// plata real, es stock que sale) — ver [[timeless-crm-proyecto]].
function updateCatNoteHint(){
  const hint = document.getElementById('catNoteHint');
  if(!hint) return;
  const cat = selectedCat ? catById(selectedCat) : null;
  const isStockCat = cat ? isCashbackExemptCategory(cat.id) : false;
  hint.style.display = isStockCat ? '' : 'none';
  if(selectedCat !== lastNoteHintCat){
    lastNoteHintCat = selectedCat;
    selectedStockOnly = isStockCat ? 'product' : null;
  }
  renderStockOnlyOpts('stockOnlyOpts', selectedStockOnly);
}
document.querySelectorAll('#stockOnlyOpts .gt-opt').forEach(el=>{
  el.addEventListener('click', (ev)=>{
    ev.stopPropagation();
    selectedStockOnly = el.getAttribute('data-v');
    renderStockOnlyOpts('stockOnlyOpts', selectedStockOnly);
  });
});

// Botón rápido para llenar la Nota con el texto frecuente de la categoría
// elegida (ej: "ISIL" en Pasajes) — se configura en "editar categoría".
function renderFreqNoteBtn(){
  const row = document.getElementById('freqNoteRow');
  if(!row) return;
  const notas = selectedCat ? freqNotesOf(selectedCat) : [];
  row.innerHTML = '';
  if(notas.length === 0){ row.style.display = 'none'; return; }
  row.style.display = '';
  notas.forEach(txt=>{
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'freq-note-btn';
    b.textContent = '🕘 ' + txt;
    b.addEventListener('click', ()=>{
      document.getElementById('noteInput').value = txt;
      validateForm();
    });
    row.appendChild(b);
  });
}
// Editor de notas frecuentes: una fila por nota (editable + ✕ para quitarla) y
// una fila al final para agregar otra. Se usa igual en "editar categoría" (sobre
// un borrador que se guarda al confirmar) y en el engranaje (guarda al toque).
function renderFreqNoteEditor(boxId, getList, setList){
  const box = document.getElementById(boxId);
  if(!box) return;
  const lista = getList();
  box.innerHTML = '';
  lista.forEach((txt, i)=>{
    const fila = document.createElement('div');
    fila.className = 'fn-row';
    const inp = document.createElement('input');
    inp.type = 'text'; inp.maxLength = 60; inp.className = 'fn-input'; inp.value = txt;
    inp.addEventListener('change', ()=>{
      const l = getList(); l[i] = inp.value;
      setList(l);
      renderFreqNoteEditor(boxId, getList, setList);
    });
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'fn-del'; del.textContent = '✕';
    del.setAttribute('aria-label', 'Quitar esta nota');
    del.addEventListener('click', ()=>{
      const l = getList(); l.splice(i, 1);
      setList(l);
      renderFreqNoteEditor(boxId, getList, setList);
    });
    fila.appendChild(inp); fila.appendChild(del);
    box.appendChild(fila);
  });
  const addFila = document.createElement('div');
  addFila.className = 'fn-row fn-add';
  const addInp = document.createElement('input');
  addInp.type = 'text'; addInp.maxLength = 60; addInp.className = 'fn-input';
  addInp.placeholder = lista.length ? 'Otra nota — ej: Temu' : 'ej: Shein';
  const addBtn = document.createElement('button');
  addBtn.type = 'button'; addBtn.className = 'cd-budget-btn fn-add-btn'; addBtn.textContent = 'Agregar';
  const agregar = ()=>{
    if(!addInp.value.trim()) return;
    const l = getList(); l.push(addInp.value);
    setList(l);
    renderFreqNoteEditor(boxId, getList, setList);
    const nuevo = box.querySelector('.fn-add .fn-input');
    if(nuevo) nuevo.focus();
  };
  addBtn.addEventListener('click', agregar);
  addInp.addEventListener('keydown', e=>{ if(e.key === 'Enter'){ e.preventDefault(); agregar(); } });
  addFila.appendChild(addInp); addFila.appendChild(addBtn);
  box.appendChild(addFila);
}

document.getElementById('catsEditToggle').addEventListener('click', ()=>{
  catsEditMode = !catsEditMode;
  renderCats();
});

// Grupo elegido en el form de categoría (crear/editar). Selección ÚNICA (a
// diferencia del "Grupo" de un gasto, que permite varios): una categoría vive
// en un solo grupo desde acá. null = Ninguno.
let catFormGroupId = null;
function renderCatFormGroupTag(){
  renderGroupTagOpts('catGroupTagOpts', 'catGroupTagRow', catFormGroupId ? [catFormGroupId] : [], (g)=>{
    catFormGroupId = g; // siempre reemplaza (no alterna) para que sea selección única
    renderCatFormGroupTag();
  });
}

function renderCatFormFreqNotes(){
  renderFreqNoteEditor('catFormFreqNotes',
    ()=> catFormFreqNotes.slice(),
    l=>{ catFormFreqNotes = l; });
}
function openCatForm(editCat){
  const form = document.getElementById('newCatForm');
  const nameInp = document.getElementById('newCatName');
  const emojiInp = document.getElementById('newCatEmoji');
  const confirmBtn = document.getElementById('confirmNewCat');
  if(editCat){
    catFormEditId = editCat.id;
    nameInp.value = editCat.name;
    emojiInp.value = editCat.icon;
    catFormFreqNotes = freqNotesOf(editCat.id);
    confirmBtn.textContent = 'Guardar cambios';
    const g = catGroups.find(x=> x.cats.indexOf(editCat.id) !== -1);
    catFormGroupId = g ? g.id : null;
  } else {
    catFormEditId = null;
    nameInp.value = '';
    emojiInp.value = '';
    catFormFreqNotes = [];
    confirmBtn.textContent = 'Crear categoría';
    catFormGroupId = null;
  }
  renderCatFormFreqNotes();
  renderCatFormGroupTag();
  form.classList.add('open');
  nameInp.focus();
}

function closeCatForm(){
  catFormEditId = null;
  catFormGroupId = null;
  document.getElementById('newCatForm').classList.remove('open');
  document.getElementById('newCatName').value = '';
  document.getElementById('newCatEmoji').value = '';
  catFormFreqNotes = [];
  renderCatFormFreqNotes();
  document.getElementById('confirmNewCat').textContent = 'Crear categoría';
}

document.getElementById('cancelNewCat').addEventListener('click', closeCatForm);

document.getElementById('confirmNewCat').addEventListener('click', ()=>{
  const name = document.getElementById('newCatName').value.trim();
  const emoji = document.getElementById('newCatEmoji').value.trim() || '🏷️';
  if(!name) return;

  let catId = catFormEditId;
  if(catFormEditId){
    const cat = allCategories().find(c=>c.id === catFormEditId);
    if(cat && cat.base){
      catOverrides[catFormEditId] = {name: name, icon: emoji};
      saveCatOverrides();
    } else {
      const idx = customCategories.findIndex(c=>c.id === catFormEditId);
      if(idx !== -1){
        customCategories[idx].name = name;
        customCategories[idx].icon = emoji;
        saveCustomCategories();
      }
    }
  } else {
    const newCat = { id: 'custom_' + Date.now(), name: name, icon: emoji, base: false };
    customCategories.push(newCat);
    saveCustomCategories();
    catId = newCat.id;
  }

  // Sincroniza el grupo de la categoría: la saca de cualquier grupo donde
  // estuviera y la mete en el elegido (si eligió alguno) — así también se
  // puede cambiar de grupo desde acá, sin tener que ir al editor del grupo.
  let groupsChanged = false;
  catGroups.forEach(g=>{
    const i = g.cats.indexOf(catId);
    if(i !== -1 && g.id !== catFormGroupId){ g.cats.splice(i, 1); groupsChanged = true; }
  });
  if(catFormGroupId){
    const g = catGroups.find(x=>x.id === catFormGroupId);
    if(g && g.cats.indexOf(catId) === -1){ g.cats.push(catId); groupsChanged = true; }
  }
  if(groupsChanged) saveCatGroups();

  setFreqNotes(catId, catFormFreqNotes);
  renderFreqNoteBtn();

  closeCatForm();
  renderCats();
  renderAll(); // refleja el nombre/ícono editado en otras vistas (donut, movimientos, etc.)
});

function validateForm(){
  const amount = parseFloat(document.getElementById('amountInput').value);
  document.getElementById('saveBtn').disabled = !(amount > 0 && selectedCat);
}

function loadExpenses(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    expenses = raw ? JSON.parse(raw) : [];
  }catch(e){
    expenses = [];
  }
  renderAll();
}

function saveExpenses(){
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }catch(e){}
}

/* ---------- Envío de gastos a Google Sheets ----------
   Cada gasto se guarda primero en localStorage (como siempre) y además se
   encola para enviarse a la pestaña "Gastos" del Sheets. Si no hay internet,
   queda pendiente y se reintenta al abrir la app o al volver la conexión.
   Nada de esto bloquea ni rompe la app: los errores se ignoran en silencio. */

function sheetsSyncEnabled(){
  return typeof SHEETS_WEBHOOK_URL === 'string' && SHEETS_WEBHOOK_URL.indexOf('https://') === 0;
}

function loadSheetsQueue(){
  try{ return JSON.parse(localStorage.getItem(SHEETS_PENDING_KEY)) || []; }
  catch(e){ return []; }
}

function saveSheetsQueue(q){
  try{ localStorage.setItem(SHEETS_PENDING_KEY, JSON.stringify(q)); }catch(e){}
}

// Id interno de cola (no confundir con el id del gasto): permite tener más de
// un pendiente para el MISMO gasto (ej. crear y luego borrar offline) sin que
// al confirmarse uno se descarte por error el otro.
function newQueueId(){ return 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2); }

function queueForSheets(exp){
  if(!sheetsSyncEnabled()) return;
  const cat = catById(exp.category);
  const q = loadSheetsQueue();
  const item = {
    _qid: newQueueId(),
    id: exp.id,
    date: exp.date,
    amount: exp.amount,
    category: cat ? cat.name : exp.category,
    note: exp.note || ''
  };
  q.push(item);
  saveSheetsQueue(q);
  const habiaEnVuelo = sheetsFlushing; // si ya había una petición, este ítem no espera su turno
  flushSheetsQueue();
  if(habiaEnVuelo) sheetsAdelantar(item);
}

// Encola el borrado de un gasto en Sheets (mismo webhook, type 'gastoEliminar').
function queueDeleteForSheets(id){
  if(!sheetsSyncEnabled()) return;
  const q = loadSheetsQueue();
  const item = { _qid: newQueueId(), type: 'gastoEliminar', id: id };
  q.push(item);
  saveSheetsQueue(q);
  const habiaEnVuelo = sheetsFlushing;
  flushSheetsQueue();
  if(habiaEnVuelo) sheetsAdelantar(item);
}

let sheetsFlushing = false;

// Ítems que el servidor rechazó (no son error de clave). Se apartan para no
// trabar la cola; el usuario puede devolverlos a la cola desde ⚙️.
const SYNC_RECHAZADOS_KEY = 'timeless_sync_rechazados';
const SYNC_RECHAZADOS_MAX = 300;
function loadRechazados(){
  try{ const r = JSON.parse(localStorage.getItem(SYNC_RECHAZADOS_KEY)); return Array.isArray(r) ? r : []; }
  catch(e){ return []; }
}
function saveRechazados(r){
  try{ localStorage.setItem(SYNC_RECHAZADOS_KEY, JSON.stringify(r)); }catch(e){}
}
function agregarRechazado(item, error){
  const r = loadRechazados();
  r.push(Object.assign({}, item, {error: error, cuando: Date.now()}));
  saveRechazados(r.slice(-SYNC_RECHAZADOS_MAX));
}
// Errores pasajeros del servidor (otro proceso tenía el candado, cuota, timeout).
const SYNC_OCUPADO_MAX = 30;
function esErrorTransitorioServidor(texto){
  const t = String(texto == null ? '' : texto).toLowerCase();
  return ['candado', 'lock timeout', 'obtain lock', 'holding the lock', 'service invoked too many times',
    'demasiadas veces', 'timed out', 'tiempo de espera', 'try again later'].some(k => t.indexOf(k) !== -1);
}
// Rescate: los rechazados cuyo error fue pasajero vuelven solos al FINAL de la cola
// (sin _intentos ni _ocupado). Los demás se quedan. Devuelve cuántos rescató.
function rescatarRechazadosTransitorios(){
  const r = loadRechazados();
  const buenos = r.filter(x => esErrorTransitorioServidor(x.error));
  if(buenos.length === 0) return 0;
  const q = loadSheetsQueue();
  buenos.forEach(x => {
    const it = Object.assign({}, x);
    delete it.error; delete it.cuando; delete it._intentos; delete it._ocupado;
    it._qid = newQueueId();
    q.push(it);
  });
  saveSheetsQueue(q);
  saveRechazados(r.filter(x => !esErrorTransitorioServidor(x.error)));
  return buenos.length;
}
// Devuelve los rechazados al FINAL de la cola, sin _intentos, y reintenta.
function reintentarRechazados(){
  const r = loadRechazados();
  if(r.length === 0) return 0;
  const q = loadSheetsQueue();
  r.forEach(x => {
    const it = Object.assign({}, x);
    delete it.error; delete it.cuando; delete it._intentos; delete it._ocupado;
    it._qid = newQueueId();
    q.push(it);
  });
  saveSheetsQueue(q);
  saveRechazados([]);
  guardarSyncEstado({ok: true, cuando: Date.now()});
  pintarAvisoSync();
  flushSheetsQueue();
  return r.length;
}

// 17-oct-2026: ANTES esto iba con mode:'no-cors'. Una respuesta opaca SIEMPRE
// cae en .then(), aunque el servidor haya rechazado el envío, así que el gasto
// se borraba de la cola igual y se perdía para siempre sin un solo aviso. Pasó
// de verdad: del 9 al 17 de octubre ni un gasto llegó al Sheets (la clave de
// este aparato había quedado vieja) y en la app todo se veía normal.
//
// El /exec sí deja leer la respuesta desde otro origen (comprobado el 17-oct
// con Content-Type text/plain, que no dispara preflight). Así que ahora se lee
// el {ok:...} y SOLO se borra de la cola cuando el servidor confirma.
// --- Robustez del envío (27-nov-2026): timeout, reintento con espera y diagnóstico ---
// En iOS una petición puede quedar colgada para siempre si la app pasa a segundo
// plano; sin timeout, sheetsFlushing quedaba en true y nada volvía a enviarse.
const SYNC_FETCH_TIMEOUT_MS = 30000;
const SYNC_FLUSH_COLGADO_MS = 45000;
const SYNC_PAUSA_MS = 400;
const SYNC_REINTENTOS_MS = [10000, 30000, 120000, 300000];
const SYNC_ULTIMO_KEY = 'timeless_sync_ultimo';
const SYNC_HOY_KEY = 'timeless_sync_hoy';
const SYNC_AVANZANDO_MS = 10 * 60 * 1000;
let sheetsFlushDesde = 0;
let sheetsFlushToken = 0;
let sheetsReintentoTimer = null;
let sheetsReintentoN = 0;

function diaLocalISO(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function leerSyncUltimo(){
  try{ return JSON.parse(localStorage.getItem(SYNC_ULTIMO_KEY)) || null; }catch(e){ return null; }
}
function leerEnviadosHoy(){
  try{
    const o = JSON.parse(localStorage.getItem(SYNC_HOY_KEY));
    if(o && o.dia === diaLocalISO()) return Number(o.n) || 0;
  }catch(e){}
  return 0;
}
function registrarIntentoSync(resultado){
  try{ localStorage.setItem(SYNC_ULTIMO_KEY, JSON.stringify({cuando: Date.now(), resultado: resultado})); }catch(e){}
  if(resultado === 'ok'){
    try{ localStorage.setItem(SYNC_HOY_KEY, JSON.stringify({dia: diaLocalISO(), n: leerEnviadosHoy() + 1})); }catch(e){}
    sheetsReintentoN = 0;
    if(sheetsReintentoTimer){ clearTimeout(sheetsReintentoTimer); sheetsReintentoTimer = null; }
  }
}
// Un solo timer a la vez: 10 s, 30 s, 2 min y luego cada 5 min.
function programarReintentoSync(){
  if(sheetsReintentoTimer) clearTimeout(sheetsReintentoTimer);
  const ms = SYNC_REINTENTOS_MS[Math.min(sheetsReintentoN, SYNC_REINTENTOS_MS.length - 1)];
  sheetsReintentoN++;
  sheetsReintentoTimer = setTimeout(() => { sheetsReintentoTimer = null; flushSheetsQueue(); }, ms);
}

// --- Envío en paralelo + keepalive (1-dic-2026) ---
// Caso real: gasto A en vuelo, B encolado 3 s después, app cerrada: B esperó su turno
// y iOS congeló la app (llegó 4 h después). Ahora un ítem nuevo sale de inmediato en
// su propia petición, y al pasar a segundo plano se disparan hasta 3 pendientes.
// keepalive deja terminar la petición aunque la página se cierre; si la respuesta no
// se lee, el ítem sigue en la cola y se reenvía al abrir (el servidor hace upsert por id).
const SYNC_KEEPALIVE_MAX_CHARS = 60000;
const SYNC_HIDDEN_MAX = 3;
const sheetsEnVuelo = new Set(); // _qid (o id) de ítems con petición en curso

function claveItemSheets(x){ return x._qid || x.id; }

// Envía UN ítem y maneja la respuesta. Devuelve una promesa que SIEMPRE resuelve con:
// 'ok' | 'rechazo' | 'clave' | 'reintento' | 'red' | 'obsoleto'
// opts.token: si se pasa, la respuesta se ignora cuando sheetsFlushToken ya cambió.
function enviarItemSheets(item, opts){
  opts = opts || {};
  const miToken = opts.token;
  const clave = claveItemSheets(item);
  sheetsEnVuelo.add(clave);
  let status = '?';
  let agotado = false;
  const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  const timer = setTimeout(() => { agotado = true; if(ctrl) ctrl.abort(); }, SYNC_FETCH_TIMEOUT_MS);
  const body = cuerpoApi(item);
  const fo = {
    method: 'POST',
    headers: {'Content-Type': 'text/plain;charset=utf-8'},
    body: body
  };
  if(String(body).length <= SYNC_KEEPALIVE_MAX_CHARS) fo.keepalive = true;
  if(ctrl) fo.signal = ctrl.signal;
  const obsoleto = () => miToken !== undefined && miToken !== sheetsFlushToken;
  return fetch(SHEETS_WEBHOOK_URL, fo).then(r => { status = r.status; return r.text(); }).then(txt => {
    clearTimeout(timer);
    sheetsEnVuelo.delete(clave);
    if(obsoleto()) return 'obsoleto';
    let resp = null;
    try{ resp = JSON.parse(txt); }catch(e){}
    const quitarItem = () => saveSheetsQueue(loadSheetsQueue().filter(x=> claveItemSheets(x) !== clave));
    if(resp && resp.ok){
      quitarItem();
      registrarIntentoSync('ok');
      marcarSyncOk();
      rescatarRechazadosTransitorios();
      return 'ok';
    }
    // Borrar un gasto que nunca llegó al Sheets: ya "no está", que es lo que se quería.
    if(resp && item.type === 'gastoEliminar' && resp.error === 'No existe ese ID'){
      quitarItem();
      registrarIntentoSync('ok');
      marcarSyncOk();
      rescatarRechazadosTransitorios();
      return 'ok';
    }
    // Clave mala: NO se saca nada de la cola; se detiene hasta que se arregle la clave.
    if(resp && resp.error === 'clave'){
      registrarIntentoSync('clave no coincide');
      marcarSyncError('clave', 'clave');
      return 'clave';
    }
    // Respuesta que no es JSON (p.ej. página de error de Google): puede ser un fallo
    // temporal. Se cuenta por ítem y recién al 3er fallo va a rechazados.
    if(!resp){
      registrarIntentoSync('respuesta no válida (HTTP ' + status + ')');
      const intentos = (item._intentos || 0) + 1;
      if(intentos < 3){
        saveSheetsQueue(loadSheetsQueue().map(x => claveItemSheets(x) === clave ? Object.assign({}, x, {_intentos: intentos}) : x));
        pintarAvisoSync();
        programarReintentoSync();
        return 'reintento';
      }
      quitarItem();
      agregarRechazado(item, 'respuesta no válida: ' + String(txt || '').slice(0, 150));
      marcarSyncError('rechazo', 'respuesta no válida: ' + String(txt || '').slice(0, 150));
      return 'rechazo';
    }
    // Error PASAJERO del servidor (candado ocupado, cuota, timeout): el ítem se queda en la
    // cola y se reintenta solo con espera creciente; sin "!" rojo. A los 30 seguidos se rinde.
    if(resp.error && esErrorTransitorioServidor(resp.error)){
      const ocupado = (item._ocupado || 0) + 1;
      if(ocupado < SYNC_OCUPADO_MAX){
        registrarIntentoSync('servidor ocupado (se reintenta solo)');
        saveSheetsQueue(loadSheetsQueue().map(x => claveItemSheets(x) === clave ? Object.assign({}, x, {_ocupado: ocupado}) : x));
        pintarAvisoSync();
        programarReintentoSync();
        return 'ocupado';
      }
    }
    // Rechazo "de verdad" del servidor: un solo ítem malo NO debe trabar toda la cola.
    quitarItem();
    const err = resp.error ? String(resp.error) : 'respuesta sin ok: ' + String(txt || '').slice(0, 150);
    registrarIntentoSync('rechazado: ' + err);
    agregarRechazado(item, err);
    marcarSyncError('rechazo', err);
    return 'rechazo';
  }).catch(e => {
    clearTimeout(timer);
    sheetsEnVuelo.delete(clave);
    if(obsoleto()) return 'obsoleto';
    registrarIntentoSync(agotado ? 'tiempo agotado (30 s)' : 'error de red: ' + ((e && e.message) || e));
    pintarAvisoSync();
    programarReintentoSync(); // el gasto sigue en la cola; se reintenta solo mientras la app esté abierta
    return 'red';
  });
}

// Después de un envío paralelo: si no hay flush en marcha, sigue con lo pendiente.
function despuesDeEnvioParalelo(res){
  if(res === 'obsoleto' || res === 'clave' || res === 'red' || res === 'reintento' || res === 'ocupado') return;
  if(sheetsFlushing) return; // el flush en curso seguirá solo al terminar
  if(loadSheetsQueue().length > 0) setTimeout(flushSheetsQueue, SYNC_PAUSA_MS);
  else pintarAvisoSync();
}

// ¿Se puede mandar ya este ítem recién encolado sin invertir el orden?
// No si hay otro ítem en la cola con el mismo id de gasto.
function sheetsAdelantar(item){
  if(!sheetsSyncEnabled()) return;
  if(typeof navigator !== 'undefined' && navigator.onLine === false) return;
  const k = claveItemSheets(item);
  if(sheetsEnVuelo.has(k)) return;
  const otros = loadSheetsQueue().filter(x => claveItemSheets(x) !== k && x.id === item.id);
  if(otros.length > 0) return;
  enviarItemSheets(item).then(despuesDeEnvioParalelo);
}

// Al ocultar la app: dispara hasta 3 pendientes (no en vuelo) en paralelo.
function sheetsEnviarAlOcultar(){
  if(!sheetsSyncEnabled()) return;
  if(typeof navigator !== 'undefined' && navigator.onLine === false) return;
  const vistos = new Set();
  let n = 0;
  loadSheetsQueue().forEach(x => {
    const antes = vistos.has(x.id);
    vistos.add(x.id);
    if(antes || n >= SYNC_HIDDEN_MAX || sheetsEnVuelo.has(claveItemSheets(x))) return;
    n++;
    enviarItemSheets(x).then(despuesDeEnvioParalelo);
  });
}

function flushSheetsQueue(){
  if(!sheetsSyncEnabled()) return;
  if(sheetsFlushing){
    // Seguro: si lleva demasiado en true, se considera colgado y se libera.
    if(Date.now() - sheetsFlushDesde <= SYNC_FLUSH_COLGADO_MS) return;
    sheetsFlushing = false;
    sheetsFlushToken++; // lo que llegue tarde de esa petición vieja se ignora
  }
  const q = loadSheetsQueue();
  if(q.length === 0){ pintarAvisoSync(); return; }
  if(typeof navigator !== 'undefined' && navigator.onLine === false) return;
  // Primer ítem que no esté en vuelo ni tenga en vuelo otro del mismo gasto.
  const idsEnVuelo = new Set(q.filter(x => sheetsEnVuelo.has(claveItemSheets(x))).map(x => x.id));
  const item = q.find(x => !sheetsEnVuelo.has(claveItemSheets(x)) && !idsEnVuelo.has(x.id));
  if(!item) return; // todo en vuelo: al terminar, cada envío retoma el flush
  sheetsFlushing = true;
  sheetsFlushDesde = Date.now();
  const miToken = ++sheetsFlushToken;
  enviarItemSheets(item, {token: miToken}).then(res => {
    if(res === 'obsoleto') return;
    sheetsFlushing = false;
    if(res === 'ok' || res === 'rechazo'){
      if(loadSheetsQueue().length > 0) setTimeout(flushSheetsQueue, SYNC_PAUSA_MS); // pausa: nada de ráfagas
      else pintarAvisoSync();
    }
  });
}

// Al arrancar: los rechazados por error pasajero vuelven solos a la cola.
setTimeout(() => {
  if(rescatarRechazadosTransitorios() > 0){ pintarAvisoSync(); flushSheetsQueue(); }
}, 0);
window.addEventListener('pageshow', () => { flushSheetsQueue(); });
window.addEventListener('pagehide', () => { sheetsEnviarAlOcultar(); });
document.addEventListener('visibilitychange', () => {
  // Al volver a la app puede haber cambiado el día: que el tramo del límite se actualice solo.
  if(document.visibilityState === 'visible' && typeof renderRangeGoalBars === 'function') renderRangeGoalBars();
  if(document.visibilityState === 'visible') flushSheetsQueue();
  else if(document.visibilityState === 'hidden') sheetsEnviarAlOcultar();
});

/* ---------- Aviso de "tus gastos no están llegando" ----------
 * Alberto no quiere una franja en la pantalla principal (17-oct-2026): el
 * aviso es un "!" rojo en el engranaje ⚙️, igual que el de gastos fijos en 🔁,
 * y adentro, en "Conexión con el dashboard", se explica qué pasa.
 *
 * Sale el "!" cuando:
 *  - el servidor rechazó un envío o la clave no coincide, o
 *  - hay gastos esperando hace más de una hora (no es un corte de internet
 *    de un ratito: algo está trabado).
 */
const SYNC_ESTADO_KEY = 'timeless_sync_estado';
const SYNC_ATASCADO_MS = 60 * 60 * 1000;
function leerSyncEstado(){
  try{ return JSON.parse(localStorage.getItem(SYNC_ESTADO_KEY)) || {}; }catch(e){ return {}; }
}
function guardarSyncEstado(o){
  try{ localStorage.setItem(SYNC_ESTADO_KEY, JSON.stringify(o)); }catch(e){}
}
function marcarSyncOk(){
  guardarSyncEstado({ok: true, cuando: Date.now()});
  pintarAvisoSync();
}
function marcarSyncError(motivo, texto){
  guardarSyncEstado({ok: false, motivo: motivo, error: texto || '', cuando: Date.now()});
  pintarAvisoSync();
}
// El id de cola lleva la hora en que se encoló: "q_<ms>_<azar>".
function colaMasViejaMs(q){
  let min = Infinity;
  q.forEach(x => {
    const m = String(x._qid || '').match(/^q_(\d+)_/);
    if(m) min = Math.min(min, Number(m[1]));
  });
  return min === Infinity ? null : min;
}
// null = todo bien. Si no, {motivo, pend} con lo que hay que contarle.
function problemaSync(){
  const q = loadSheetsQueue();
  const pend = q.filter(x => !x.type || x.type === 'gastoEliminar').length;
  const est = leerSyncEstado();
  const rech = loadRechazados();
  if(est.ok === false && est.motivo === 'clave') return {motivo: 'clave', pend: pend, error: est.error || ''};
  if(rech.length > 0) return {motivo: 'rechazados', pend: pend, rechazados: rech.length, error: rech[rech.length-1].error || ''};
  if(est.ok === false) return {motivo: est.motivo || 'rechazo', pend: pend, error: est.error || ''};
  const vieja = colaMasViejaMs(q);
  const ult = leerSyncUltimo();
  const avanzando = !!(ult && ult.resultado === 'ok' && Date.now() - ult.cuando < SYNC_AVANZANDO_MS);
  if(!avanzando && pend > 0 && vieja && Date.now() - vieja > SYNC_ATASCADO_MS) return {motivo: 'atascado', pend: pend, ultimo: ult ? ult.resultado : 'ninguno todavía'};
  return null;
}
function textoProblemaSync(p){
  const cuantos = p.pend > 0 ? (p.pend === 1 ? '1 gasto no ha llegado' : p.pend + ' gastos no han llegado') + ' al dashboard. ' : '';
  if(p.motivo === 'clave') return '❌ ' + cuantos + 'La clave de este aparato no coincide: tus gastos no se están pasando al dashboard. Toca "Cambiar clave" y escribe la del bloc de notas.';
  if(p.motivo === 'atascado') return '⚠️ ' + cuantos + (p.pend === 1 ? 'Lleva' : 'Llevan') + ' más de una hora esperando. Último intento: ' + (p.ultimo || 'ninguno todavía') + '. Toca "Probar conexión".';
  if(p.motivo === 'rechazados') return '❌ ' + (p.rechazados === 1 ? '1 gasto no se pudo enviar' : p.rechazados + ' gastos no se pudieron enviar') + '. Error: ' + (p.error || 'desconocido') + '. Toca "Reintentar los rechazados" o avísale a Claude.';
  return '❌ ' + cuantos + 'El servidor los rechazó' + (p.error ? '. Error: ' + p.error : '') + '. Toca "Probar conexión"; si sigue igual, avísale a Claude.';
}
function pintarDiagSync(){
  const d = document.getElementById('syncDiag');
  if(!d) return;
  const ult = leerSyncUltimo();
  if(!ult){ d.textContent = 'Último intento: ninguno todavía. Enviados hoy: ' + leerEnviadosHoy() + '.'; return; }
  const min = Math.max(0, Math.round((Date.now() - ult.cuando) / 60000));
  d.textContent = 'Último intento: hace ' + min + ' min — ' + ult.resultado + '. Enviados hoy: ' + leerEnviadosHoy() + '.';
}
let syncEstadoOcupado = false; // mientras un botón está mostrando su propio avance
function pintarAvisoSync(){
  const p = problemaSync();
  const badge = document.getElementById('gearAlertBadge');
  if(badge) badge.style.display = p ? '' : 'none';
  pintarDiagSync();
  if(syncEstadoOcupado) return;
  const el = document.getElementById('syncEstado');
  if(!el) return;
  if(p){ el.textContent = textoProblemaSync(p); el.className = 'sync-estado mal'; return; }
  const ult = leerSyncUltimo();
  const quedan = loadSheetsQueue().length;
  if(quedan > 0 && ult && ult.resultado === 'ok' && Date.now() - ult.cuando < SYNC_AVANZANDO_MS){
    el.textContent = 'Enviando… quedan ' + quedan;
    el.className = 'sync-estado';
    return;
  }
  const est = leerSyncEstado();
  if(est.ok && est.cuando){
    el.textContent = '✅ Tus gastos están llegando al dashboard. Último envío confirmado: ' +
      new Date(est.cuando).toLocaleString('es-PE', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'});
    el.className = 'sync-estado ok';
  }
}

/* ---------- Reenviar lo que no llegó ----------
 * Vuelve a poner en la cola todos los gastos desde una fecha. Es seguro
 * repetirlos: el Apps Script busca la fila por ID y la ACTUALIZA en vez de
 * duplicarla, así que reenviar algo que ya estaba no hace daño.
 */
function reenviarGastosDesde(desdeISO){
  if(!sheetsSyncEnabled()) return 0;
  const lista = (typeof expenses !== 'undefined' ? expenses : [])
    .filter(e => e && e.date && String(e.date) >= desdeISO);
  const q = loadSheetsQueue();
  const yaEnCola = {};
  q.forEach(x => { if(x.id) yaEnCola[x.id] = true; });
  let n = 0;
  lista.forEach(e => {
    if(yaEnCola[e.id]) return;
    const cat = catById(e.category);
    q.push({
      _qid: newQueueId(),
      id: e.id,
      date: e.date,
      amount: e.amount,
      category: cat ? cat.name : e.category,
      note: e.note || ''
    });
    n++;
  });
  saveSheetsQueue(q);
  pintarAvisoSync();
  flushSheetsQueue();
  return n;
}

window.addEventListener('online', flushSheetsQueue);

/* ---------- Contexto de gastos → Sheets (pestaña "ContextoGastos") ----------
   Manda la CONFIGURACIÓN de la app (presupuestos, grupos, gastos fijos,
   evitables y meta por rango) a su propia pestaña, para que el chat del
   dashboard la pueda leer cuando quiera sin pasar archivos a mano.
   Los gastos en sí siguen yendo por su camino a la pestaña "Gastos": esto NO
   los toca.
   Usa la MISMA cola offline que los gastos (funciona sin internet y reintenta
   solo). Cada clave va con debounce y se deduplica en la cola, así solo viaja
   el último estado de cada una. Como el dashboard ve NOMBRES de categoría (no
   ids) en la pestaña Gastos, cada payload lleva el nombre resuelto además del id. */
const CONTEXT_KEYS = ['presupuestos', 'grupos', 'recurrentes', 'evitables', 'metaRango'];
const CONTEXT_RESYNC_MS = 24 * 60 * 60 * 1000;

function ctxCatName(catId){
  const c = catById(catId);
  return c ? c.name : catId;
}

function buildContextData(clave){
  if(clave === 'presupuestos'){
    const nombres = {};
    Object.keys(categoryBudgets).forEach(mk=>{
      Object.keys(categoryBudgets[mk] || {}).forEach(catId=>{ nombres[catId] = ctxCatName(catId); });
    });
    return { porCategoria: categoryBudgets, porMesYGrupo: monthBudgets, nombresCategoria: nombres };
  }
  if(clave === 'grupos'){
    const negocio = cashbackExcludeGroup ? (catGroups.find(x=>x.id === cashbackExcludeGroup) || null) : null;
    return {
      grupos: catGroups.map(g=>({
        id: g.id,
        nombre: g.name,
        categorias: (g.cats || []).map(id=>({ id: id, nombre: ctxCatName(id) }))
      })),
      grupoNegocio: negocio ? { id: negocio.id, nombre: negocio.name } : null
    };
  }
  if(clave === 'recurrentes'){
    return recurring.map(r=>({
      id: r.id, nombre: r.name, monto: r.amount,
      categoriaId: r.category, categoria: ctxCatName(r.category),
      diaDesde: r.dayFrom, diaHasta: r.dayTo, pagado: r.paid || {}
    }));
  }
  if(clave === 'evitables'){
    return {
      categoriasSiempreEvitable: simAutoAvoidCats.map(id=>({ id: id, nombre: ctxCatName(id) })),
      gastosMarcados: avoidableIds,
      excepciones: avoidableExceptions
    };
  }
  if(clave === 'metaRango'){
    if(!rangeGoal) return null;
    const nombres = {};
    (rangeGoal.cats || []).forEach(id=>{ nombres[id] = ctxCatName(id); });
    return Object.assign({}, rangeGoal, {
      grupoNombre: rangeGoal.group ? rgGroupName(rangeGoal.group) : null,
      nombresCategoria: nombres
    });
  }
  return null;
}

// Encola una clave, reemplazando cualquier pendiente de la MISMA clave.
function queueContextForSheets(clave){
  if(!sheetsSyncEnabled()) return;
  const q = loadSheetsQueue().filter(x=> !(x.type === 'contextoGuardar' && x.clave === clave));
  q.push({ _qid: newQueueId(), type: 'contextoGuardar', clave: clave, data: buildContextData(clave) });
  saveSheetsQueue(q);
  flushSheetsQueue();
}

const ctxTimers = {};
function syncContext(clave){
  if(!sheetsSyncEnabled()) return;
  clearTimeout(ctxTimers[clave]);
  ctxTimers[clave] = setTimeout(()=> queueContextForSheets(clave), 1500);
}

// Al abrir la app: si pasó más de un día desde el último envío completo, manda
// todas las claves, así la hoja no se queda vieja aunque no cambie nada.
function syncAllContextIfStale(){
  if(!sheetsSyncEnabled()) return;
  // Protección: si la app está vacía (instalación nueva, datos borrados, otro
  // navegador), NO re-mandar nada — sobrescribiría la configuración buena que ya
  // está en la hoja con objetos vacíos. Solo los cambios hechos a mano viajan.
  if(expenses.length === 0) return;
  let last = 0;
  try{ last = parseInt(localStorage.getItem(CONTEXT_LAST_SYNC_KEY), 10) || 0; }catch(e){ last = 0; }
  if(Date.now() - last < CONTEXT_RESYNC_MS) return;
  CONTEXT_KEYS.forEach(k=> queueContextForSheets(k));
  try{ localStorage.setItem(CONTEXT_LAST_SYNC_KEY, String(Date.now())); }catch(e){}
}

// Aviso breve tipo "toast" que aparece y se desvanece solo.
function showToast(msg, kind){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.className = 'toast show' + (kind ? ' ' + kind : '');
  clearTimeout(t._timer);
  t._timer = setTimeout(()=>{ t.className = 'toast'; }, 2600);
}

// Toast con botón "Deshacer": aparece solo, dura ~6s, y al tocar Deshacer
// ejecuta onUndo (revierte el cambio) y desaparece.
function showUndoToast(msg, onUndo){
  const t = document.getElementById('undoToast');
  if(!t) return;
  t.innerHTML = '<span class="undo-msg"></span><button class="undo-btn" type="button">Deshacer</button>';
  t.querySelector('.undo-msg').textContent = msg;
  t.className = 'undo-toast show';
  clearTimeout(t._timer);
  const hide = ()=>{ t.className = 'undo-toast'; clearTimeout(t._timer); };
  t.querySelector('.undo-btn').onclick = ()=>{ hide(); if(typeof onUndo === 'function') onUndo(); };
  t._timer = setTimeout(hide, 6000);
}

/* ---------- Grupos de categorías (filtro pantalla principal) ---------- */
let catGroups = [];        // [{id, name, cats:[catIds]}]
let activeGroup = null;    // null = Predeterminado (todas)

function defaultGroups(){
  const otras = allCategories().map(c=>c.id).filter(id=> id!=='ads' && id!=='inversion');
  return [
    {id:'g_timeless', name:'Timeless', cats:['ads','inversion']},
    {id:'g_personal', name:'Personal', cats:otras}
  ];
}
function loadCatGroups(){
  let stored = null;
  try{ stored = JSON.parse(localStorage.getItem(GROUPS_KEY)); }catch(e){ stored = null; }
  if(Array.isArray(stored)){
    catGroups = stored;
  } else {
    // Primera vez: pre-crear grupos por defecto solo si corresponde a esta app.
    catGroups = PRECREATE_GROUPS ? defaultGroups() : [];
    saveCatGroups();
  }
}
function saveCatGroups(){
  try{ localStorage.setItem(GROUPS_KEY, JSON.stringify(catGroups)); }catch(e){}
  syncContext('grupos');
}
// Categorías del grupo activo (o null = todas).
function activeGroupCats(){
  if(!activeGroup) return null;
  const g = catGroups.find(x=>x.id === activeGroup);
  return g ? g.cats : null;
}
// Ids de grupo etiquetados manualmente en un gasto (soporta el formato viejo
// de un solo grupo `group` y el nuevo de varios `groups`, para compatibilidad).
function expenseGroupIds(e){
  if(Array.isArray(e.groups)) return e.groups;
  if(e.group) return [e.group];
  return [];
}

// Grupos EFECTIVOS de un gasto para filtrar:
//  - Si tiene grupo(s) forzado(s) a mano, esos MANDAN y REEMPLAZAN al grupo de
//    su categoría (ej: un pago a SUNAT en categoría "Servicios" —que vive en
//    "Personal"— forzado a "Timeless" cuenta solo en Timeless, no en Personal).
//  - Si no forzó nada ("Ninguno"), cae al grupo al que pertenece su categoría.
function effectiveGroupIds(e){
  const tags = expenseGroupIds(e);
  if(tags.length) return tags;
  return catGroups.filter(g=> g.cats.indexOf(e.category) !== -1).map(g=> g.id);
}

// ¿Un gasto pertenece (efectivamente) a un grupo?
function expenseInGroup(e, groupId){
  if(!groupId) return false;
  return effectiveGroupIds(e).indexOf(groupId) !== -1;
}

// ¿Este gasto pasa el filtro del grupo activo de la pantalla principal? En
// Predeterminado (activeGroup null) pasa todo; con un grupo activo, solo los que
// efectivamente le pertenecen (respetando el grupo forzado). Lo usan las vistas
// de detalle de categoría para que su total no se "olvide" del grupo elegido.
function passesActiveGroup(e){
  return !activeGroup || expenseInGroup(e, activeGroup);
}

// Bloqueo de scroll del fondo cuando se abre una página overlay (categoría,
// cashback, simulador, etc.). En móvil (iOS/PWA) `overflow:hidden` en el body no
// frena el scroll táctil; fijar el body con position:fixed sí. Se guarda y
// restaura la posición de scroll. Un contador soporta overlays apilados (ej.
// abrir "editar gasto" encima del detalle de categoría) sin perder la posición.
// Todas las pantallas overlay comparten el mismo z-index, así que si no se hace
// nada manda el orden del HTML: abrir el detalle de categoría (que está arriba
// en el archivo) desde el Resumen del mes (que está más abajo) lo dejaba TAPADO
// y parecía que el toque no hacía nada. Al abrir, cada pantalla pasa al frente.
let _overlayZ = 50;
function bringToFront(page){
  _overlayZ++;
  page.style.zIndex = _overlayZ;
}
let _bgScrollY = 0;
// ¿Hay alguna pantalla overlay abierta? Todas comparten la clase .cat-detail-page.
function anyOverlayOpen(){
  return !!document.querySelector('.cat-detail-page.open');
}
// Pone el bloqueo del fondo de acuerdo a lo que DE VERDAD está abierto. Antes
// esto era un contador y se desbalanceaba (abrir dos veces la misma pantalla
// dejaba el body trabado y la app sin scroll). Al deducirlo del DOM es
// idempotente: se puede llamar de más sin romper nada, y cualquier render
// posterior corrige un estado trabado.
function syncBgLock(){
  const debeBloquear = anyOverlayOpen();
  const bloqueado = document.body.classList.contains('cd-open');
  if(debeBloquear === bloqueado) return;
  if(debeBloquear){
    _bgScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.style.top = (-_bgScrollY) + 'px';
    document.body.classList.add('cd-open');
  } else {
    document.body.classList.remove('cd-open');
    document.body.style.top = '';
    window.scrollTo(0, _bgScrollY);
  }
}
// Se mantienen los dos nombres para no tocar las ~9 pantallas que los usan:
// se llaman DESPUÉS de poner/quitar la clase .open de la pantalla.
function lockBg(){ syncBgLock(); }
function unlockBg(){ syncBgLock(); }

// Filtra una lista de gastos por el grupo activo. Usa los grupos EFECTIVOS: un
// gasto con grupo forzado se sale del grupo de su categoría y aparece solo en
// el(los) grupo(s) que forzaste.
function applyGroupFilter(list){
  return filterByGroupId(list, activeGroup);
}

// Igual que applyGroupFilter pero para un grupo cualquiera (no solo el activo);
// lo usa el filtro secundario del feed para segmentar en modo Predeterminado.
function filterByGroupId(list, groupId){
  if(!groupId) return list;
  return list.filter(e=> effectiveGroupIds(e).indexOf(groupId) !== -1);
}

// Pills de "Grupo (opcional)" en un formulario (agregar/editar). Multi-selección:
// cada pill se alterna independientemente; "Ninguno" limpia toda la selección.
function renderGroupTagOpts(optsId, rowId, current, onToggle){
  const row = document.getElementById(rowId);
  const box = document.getElementById(optsId);
  if(!row || !box) return;
  if(catGroups.length === 0){ row.classList.add('hidden'); box.innerHTML = ''; return; }
  row.classList.remove('hidden');
  let html = '<div class="gt-opt' + (current.length === 0 ? ' selected' : '') + '" data-g="">Ninguno</div>';
  catGroups.forEach(g=>{
    const sel = current.indexOf(g.id) !== -1;
    html += '<div class="gt-opt' + (sel ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.onclick = ()=> onToggle(el.getAttribute('data-g') || null);
  });
}

let selectedGroupTags = [];   // ids de grupo del formulario de agregar (varios permitidos)
function renderAddGroupTag(){
  renderGroupTagOpts('groupTagOpts', 'groupTagRow', selectedGroupTags, (g)=>{
    if(!g){ selectedGroupTags = []; }
    else{
      const i = selectedGroupTags.indexOf(g);
      if(i === -1) selectedGroupTags.push(g); else selectedGroupTags.splice(i,1);
    }
    renderAddGroupTag();
  });
}

// Pestañas de grupos + link de editar el grupo activo.
function renderCatGroups(){
  const box = document.getElementById('catGroups');
  if(!box) return;
  let html = '<button class="cg-tab' + (!activeGroup ? ' active' : '') + '" data-g="">Predeterminado</button>';
  catGroups.forEach(g=>{
    html += '<button class="cg-tab' + (activeGroup === g.id ? ' active' : '') + '" data-g="' + g.id + '">' + g.name + '</button>';
  });
  html += '<button class="cg-tab cg-add" data-g="__add">+ Grupo</button>';
  box.innerHTML = html;
  box.querySelectorAll('.cg-tab').forEach(t=>{
    t.onclick = ()=>{
      const g = t.getAttribute('data-g');
      if(g === '__add'){ openGroupEditor(null); return; }
      activeGroup = g || null;
      feedGroupFilter = null; // al cambiar de pestaña, el filtro secundario del feed se resetea
      renderCatGroups();
      renderMonthTotal(); renderDonut(); renderBreakdown(); renderSim(); renderFeed();
    };
  });
  // Link de editar (solo cuando hay un grupo custom activo)
  const link = document.getElementById('cgEditLink');
  if(link){
    const g = activeGroup ? catGroups.find(x=>x.id === activeGroup) : null;
    if(g){
      link.innerHTML = '<button type="button">✏️ Editar "' + g.name + '"</button>';
      link.querySelector('button').onclick = ()=> openGroupEditor(g.id);
    } else {
      link.innerHTML = '';
    }
  }
  renderAddGroupTag(); // mantener el selector de grupo del formulario al día
}

/* ----- Editor de grupo (crear/editar, página completa) ----- */
let editingGroupId = null;
let groupSelCats = [];

function renderGroupCatGrid(){
  const grid = document.getElementById('groupCatGrid');
  grid.innerHTML = '';
  allCategories().forEach(cat=>{
    const sel = groupSelCats.indexOf(cat.id) !== -1;
    const btn = document.createElement('div');
    btn.className = 'cat-btn' + (sel ? ' selected' : '');
    btn.innerHTML = '<span class="icon">' + cat.icon + '</span>' + cat.name;
    btn.onclick = ()=>{
      const i = groupSelCats.indexOf(cat.id);
      if(i === -1) groupSelCats.push(cat.id); else groupSelCats.splice(i,1);
      renderGroupCatGrid();
    };
    grid.appendChild(btn);
  });
}

function openGroupEditor(gid){
  editingGroupId = gid;
  const g = gid ? catGroups.find(x=>x.id === gid) : null;
  document.getElementById('groupPageTitle').textContent = g ? 'Editar grupo' : 'Nuevo grupo';
  document.getElementById('groupName').value = g ? g.name : '';
  groupSelCats = g ? g.cats.slice() : [];
  document.getElementById('groupDeleteBtn').style.display = g ? '' : 'none';
  renderGroupCatGrid();
  const page = document.getElementById('groupPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
}

function closeGroupEditor(){
  const page = document.getElementById('groupPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
  editingGroupId = null;
}

function saveGroup(){
  const name = document.getElementById('groupName').value.trim() || 'Grupo';
  if(groupSelCats.length === 0){ alert('Elige al menos una categoría para el grupo.'); return; }
  if(editingGroupId){
    const g = catGroups.find(x=>x.id === editingGroupId);
    if(g){ g.name = name; g.cats = groupSelCats.slice(); }
  } else {
    const id = 'grp_' + Date.now();
    catGroups.push({id:id, name:name, cats:groupSelCats.slice()});
    activeGroup = id;
  }
  saveCatGroups();
  closeGroupEditor();
  renderCatGroups(); renderMonthTotal(); renderDonut(); renderBreakdown(); renderSim();
}

function deleteGroup(){
  if(!editingGroupId) return;
  if(!window.confirm('¿Eliminar este grupo? (no borra tus gastos, solo el filtro)')) return;
  catGroups = catGroups.filter(x=>x.id !== editingGroupId);
  if(activeGroup === editingGroupId) activeGroup = null;
  saveCatGroups();
  closeGroupEditor();
  renderCatGroups(); renderMonthTotal(); renderDonut(); renderBreakdown(); renderSim();
}

function renderAll(){
  renderMonthSwitch();
  renderCatGroups();
  renderMonthTotal();
  renderDonut();
  renderBreakdown();
  renderSimLauncher();
  renderRangeGoalBars(); // solo las barras: los campos del formulario los llena openRangeGoalPage
  renderMonths();
  renderFeed();
  renderMsAlertBadge();
  syncBgLock(); // red de seguridad: si quedó trabado sin pantalla abierta, se suelta
}

function currentMonthExpenses(){
  return expenses.filter(e=>{
    const d = new Date(e.date);
    return d.getMonth()===viewMonth && d.getFullYear()===viewYear;
  });
}

/* ---------- Cashback ----------
   El cashback se registra como una lista simple de retiros (monto + fecha).
   Se consume cronológicamente contra TODOS los gastos (sin filtro de grupo: es
   plata real, no depende de cómo organices tus categorías), así que "retirar 17
   soles" recupera automáticamente los próximos 17 soles de gasto que ocurran después,
   sin importar el mes (siempre hacia adelante, nunca retroactivo).
   Se toma como plata RECUPERADA: baja el total general y los gastos personales, pero
   NO los del grupo marcado como "negocio" (cashbackExcludeGroup), que se muestran en
   bruto — porque su cashback conviene dejarlo fuera de los números del negocio. */
let cashback = []; // [{id, amount, date (ISO), note}]
let cashbackExcludeGroup = null; // id del grupo "negocio": sus gastos NO reciben cashback

function loadCashback(){
  try{ cashback = JSON.parse(localStorage.getItem(CASHBACK_KEY)) || []; }
  catch(e){ cashback = []; }
}
function saveCashback(){
  try{ localStorage.setItem(CASHBACK_KEY, JSON.stringify(cashback)); }catch(e){}
}
function loadCashbackExclude(){
  try{ cashbackExcludeGroup = localStorage.getItem(CASHBACK_EXCLUDE_KEY) || null; }
  catch(e){ cashbackExcludeGroup = null; }
}
function saveCashbackExclude(){
  try{
    if(cashbackExcludeGroup) localStorage.setItem(CASHBACK_EXCLUDE_KEY, cashbackExcludeGroup);
    else localStorage.removeItem(CASHBACK_EXCLUDE_KEY);
  }catch(e){}
  syncContext('grupos');
}

// ---------- Envío del cashback a Google Sheets (para el dashboard) ----------
// El dashboard lee una pestaña "Cashback" (Fecha, Monto, Nota). Se manda TODA la
// lista en cada cambio (full-replace, type 'cashbackSync'), porque los retiros se
// pueden editar/borrar. Fecha en hora LOCAL 'YYYY-MM-DDTHH:mm:ss' sin "Z" (evita el
// corrimiento UTC-5). Si no hay internet, queda una bandera y se reintenta al volver.
const CASHBACK_SYNC_DIRTY_KEY = 'timeless_cashback_dirty';

function toLocalDateTimeStr(iso){
  const d = new Date(iso);
  if(isNaN(d.getTime())) return '';
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()) +
    'T' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
}

function syncCashbackToSheets(){
  if(!sheetsSyncEnabled()) return;
  if(typeof navigator !== 'undefined' && navigator.onLine === false){
    try{ localStorage.setItem(CASHBACK_SYNC_DIRTY_KEY, '1'); }catch(e){}
    return;
  }
  const rows = cashback.map(c=>({
    amount: c.amount,
    date: toLocalDateTimeStr(c.date),
    note: c.note || ''
  }));
  fetch(SHEETS_WEBHOOK_URL, {
    method: 'POST',
    headers: {'Content-Type': 'text/plain;charset=utf-8'},
    body: cuerpoApi({ type: 'cashbackSync', rows: rows })
  }).then(r => r.text()).then(txt => {
    let resp = null;
    try{ resp = JSON.parse(txt); }catch(e){}
    // Igual que los gastos: solo se da por enviado si el servidor lo confirma.
    // Si no, queda marcado como pendiente y se reintenta en el próximo arranque.
    if(resp && resp.ok){ try{ localStorage.removeItem(CASHBACK_SYNC_DIRTY_KEY); }catch(e){} }
    else { try{ localStorage.setItem(CASHBACK_SYNC_DIRTY_KEY, '1'); }catch(e){} }
  }).catch(()=>{
    try{ localStorage.setItem(CASHBACK_SYNC_DIRTY_KEY, '1'); }catch(e){}
  });
}

function flushCashbackIfDirty(){
  try{ if(localStorage.getItem(CASHBACK_SYNC_DIRTY_KEY) === '1') syncCashbackToSheets(); }catch(e){}
}
window.addEventListener('online', flushCashbackIfDirty);

// "Canjes"/"Reposición" son las categorías donde puede haber productos que salen
// de stock (el dashboard usa la Nota para restar inventario). Se usa como fallback
// de `isStockMovement` para gastos viejos, de antes del selector Producto/Otro.
function isCashbackExemptCategory(catId){
  const cat = catById(catId);
  if(!cat) return false;
  const n = normalizeCatName(cat.name);
  return n === 'canjes' || n === 'reposicion';
}

// ¿Este gasto es en realidad un producto que salió de stock (no plata real)?
// `e.stockOnly` es explícito (true=Producto, false=Otro) desde que existe el
// selector en el formulario; si no está definido (gastos de antes de eso), se
// asume Producto cuando la categoría es Canjes/Reposición, igual que antes.
function isStockMovement(e){
  if(e.stockOnly === true) return true;
  if(e.stockOnly === false) return false;
  return isCashbackExemptCategory(e.category);
}

// Cuánto cashback se retiró en un mes/año dado (suma simple de retiros de ese mes).
function cashbackInMonth(year, month){
  return cashback.reduce((s,c)=>{
    const d = new Date(c.date);
    return (d.getFullYear() === year && d.getMonth() === month) ? s + c.amount : s;
  }, 0);
}

// El cashback resta del total del MISMO mes en que se retiró — no se reparte gasto
// a gasto ni se arrastra a otro mes: si lo que gastaste ese mes (en efectivo real)
// no alcanza para "absorber" todo el retiro, el resto simplemente no se refleja en
// ningún mes (para eso existía el crédito acumulado, y Alberto prefiere que no).
// `list` debe ser de un solo mes (year, month). Los productos que salen de stock
// (isStockMovement) no pesan en nada; los del grupo "negocio" cuentan pero el
// cashback nunca los cubre.
function netTotalDetailed(list, year, month){
  let coverable = 0, excluded = 0;
  list.forEach(e=>{
    if(isStockMovement(e)) return;
    const isBusiness = cashbackExcludeGroup && expenseInGroup(e, cashbackExcludeGroup);
    if(isBusiness) excluded += e.amount; else coverable += e.amount;
  });
  const cb = cashbackInMonth(year, month);
  const recovered = Math.min(cb, coverable);
  return {net: excluded + (coverable - recovered), recovered: recovered, gross: excluded + coverable};
}

function netTotal(list, year, month){
  return netTotalDetailed(list, year, month).net;
}

// Cuánto cashback se recuperó (se reflejó en el total) dentro de un mes/año específico.
function cashbackUsedInMonth(year, month){
  const monthExp = expenses.filter(e=>{
    const d = new Date(e.date);
    return d.getFullYear() === year && d.getMonth() === month;
  });
  return netTotalDetailed(monthExp, year, month).recovered;
}

// Cuánto cashback se recuperó en TODA la historia (suma de lo recuperado mes a mes).
// El cashback sigue restando solo dentro de su propio mes; esto es solo para VER
// el acumulado histórico, no cambia ningún total.
function cashbackUsedAllTime(){
  const seen = new Set();
  cashback.forEach(c=>{ const d = new Date(c.date); seen.add(d.getFullYear() + '-' + d.getMonth()); });
  let total = 0;
  seen.forEach(key=>{
    const [y, m] = key.split('-').map(Number);
    total += cashbackUsedInMonth(y, m);
  });
  return total;
}

function renderMonthTotal(){
  const monthExp = applyGroupFilter(currentMonthExpenses());
  const {net: total, recovered} = netTotalDetailed(monthExp, viewYear, viewMonth);
  const s = fmt(total);
  document.getElementById('monthValue').textContent = s;
  // Escala el tamaño para montos grandes (4-5 dígitos) sin desbordar.
  const valEl = document.querySelector('.month-total .value');
  if(valEl){
    valEl.classList.toggle('compact', s.length > 9 && s.length <= 12);
    valEl.classList.toggle('mini', s.length > 12);
  }
  const monthName = new Date(viewYear, viewMonth, 1).toLocaleDateString('es-PE', {month:'long'});
  document.getElementById('monthLabel').textContent = monthName.charAt(0).toUpperCase()+monthName.slice(1);
  // Línea de cashback recuperado (solo si esta vista tuvo recuperación este mes).
  const cbEl = document.getElementById('mtCashback');
  if(cbEl){
    if(recovered > 0.005){
      cbEl.textContent = '💰 Recuperaste S/ ' + fmt(recovered) + ' de cashback';
      cbEl.style.display = '';
    } else {
      cbEl.textContent = '';
      cbEl.style.display = 'none';
    }
  }
  renderMtBudgetPanel();
  renderMtBudgetBar(total);
  renderMtCompare();
}

// Total gastado (con el filtro de grupo activo y neto de cashback si aplica) en
// un mes, limitado a los días 1..upToDay.
function groupFilteredTotalUpTo(year, month, upToDay){
  const monthExp = applyGroupFilter(expenses.filter(e=>{
    const d = new Date(e.date);
    return d.getFullYear() === year && d.getMonth() === month && d.getDate() <= upToDay;
  }));
  return netTotal(monthExp, year, month);
}

// Indicador ▲/▼ + % del total del mes (general/grupo) vs el mismo tramo de días del
// mes anterior. Igual criterio de "hasta qué día" que updateCategoryCompare.
function renderMtCompare(){
  const el = document.getElementById('mtCompare');
  if(!el) return;
  if(!showCatCompare){
    el.textContent = '';
    el.className = 'mt-compare';
    return;
  }
  const prev = new Date(viewYear, viewMonth - 1, 1);
  const prevYear = prev.getFullYear(), prevMonth = prev.getMonth();
  const prevName = prev.toLocaleDateString('es-PE', {month:'long'});
  const cutoff = compareCutoffDay(viewYear, viewMonth, prevYear, prevMonth);
  const viewedTotal = groupFilteredTotalUpTo(viewYear, viewMonth, cutoff);
  const prevTotalCapped = groupFilteredTotalUpTo(prevYear, prevMonth, cutoff);
  const fullPrevTotal = groupFilteredTotalUpTo(prevYear, prevMonth, Infinity);
  const result = buildCompareResult(viewedTotal, prevTotalCapped, fullPrevTotal);

  if(result === null){
    el.textContent = '';
    el.className = 'mt-compare';
  } else if(result.noWindowData){
    el.textContent = 'Sin gasto en ' + (cutoff === 1 ? 'el primer día' : 'los primeros ' + cutoff + ' días') + ' de ' + prevName;
    el.className = 'mt-compare';
  } else {
    el.textContent = (result.up ? '▲' : '▼') + ' ' + Math.abs(Math.round(result.diff)) + '% vs ' + prevName + ' (hasta el día ' + cutoff + ')';
    el.className = 'mt-compare ' + (result.up ? 'up' : 'down');
  }
}

// Tope para navegar meses hacia ADELANTE (presupuestar o anotar por adelantado): hasta
// diciembre del año en curso y siempre al menos 3 meses después del mes de hoy (en
// diciembre se llega a marzo del año siguiente). Se calcula con índice año*12+mes.
function maxViewIndex(){
  const now = new Date();
  return Math.max(now.getFullYear() * 12 + 11, now.getFullYear() * 12 + now.getMonth() + 3);
}
function isMaxViewMonth(year, month){
  return year * 12 + month >= maxViewIndex();
}

// Última fecha que se puede elegir para un gasto: fin del último mes navegable.
function maxExpenseDate(){
  const i = maxViewIndex();
  return dateStrLocal(new Date(Math.floor(i / 12), (i % 12) + 1, 0));
}
// Viendo un mes futuro, el formulario pone solo su día 1: así el gasto cae en ese mes
// y no en el de hoy. Si la persona eligió una fecha a mano, se respeta.
function syncDateWithViewedMonth(){
  const di = document.getElementById('dateInput');
  if(!di) return;
  di.max = maxExpenseDate();
  const now = new Date();
  const future = viewYear * 12 + viewMonth > now.getFullYear() * 12 + now.getMonth();
  if(future && (!di.value || di.dataset.auto)){
    di.value = dateStrLocal(new Date(viewYear, viewMonth, 1));
    di.dataset.auto = '1';
  } else if(!future){
    clearAutoDate();
  }
}
function clearAutoDate(){
  const di = document.getElementById('dateInput');
  if(di && di.dataset.auto){ di.value = ''; delete di.dataset.auto; }
}
['input','change'].forEach(ev=> document.getElementById('dateInput').addEventListener(ev, e=>{ delete e.target.dataset.auto; }));

// Si la app quedó abierta y cambió el mes (o el año), la pantalla pasa sola al mes nuevo.
let todayMonthSeen = new Date().getFullYear() * 12 + new Date().getMonth();
function followNewMonth(){
  const now = new Date();
  const idx = now.getFullYear() * 12 + now.getMonth();
  if(idx === todayMonthSeen) return;
  const wasOnCurrent = viewYear * 12 + viewMonth === todayMonthSeen;
  todayMonthSeen = idx;
  if(wasOnCurrent){ viewYear = now.getFullYear(); viewMonth = now.getMonth(); }
  renderAll();
  renderRecAlertBadge();
}
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState === 'visible') followNewMonth(); });
window.addEventListener('pageshow', followNewMonth);

// Etiqueta y flechas de navegación de mes, al costado de "Mis gastos".
function renderMonthSwitch(){
  const label = document.getElementById('monthSwitchLabel');
  const nextBtn = document.getElementById('monthNextBtn');
  if(!label || !nextBtn) return;
  let full = new Date(viewYear, viewMonth, 1).toLocaleDateString('es-PE', {month:'long', year:'numeric'});
  full = full.charAt(0).toUpperCase() + full.slice(1);
  label.textContent = full;
  nextBtn.disabled = isMaxViewMonth(viewYear, viewMonth);
  syncDateWithViewedMonth();
}

document.getElementById('monthPrevBtn').addEventListener('click', ()=>{
  viewMonth--;
  if(viewMonth < 0){ viewMonth = 11; viewYear--; }
  renderAll();
});
document.getElementById('monthNextBtn').addEventListener('click', ()=>{
  if(isMaxViewMonth(viewYear, viewMonth)) return;
  viewMonth++;
  if(viewMonth > 11){ viewMonth = 0; viewYear++; }
  renderAll();
});

// Totales por categoría del mes actual (ordenados desc)
function currentMonthByCategory(){
  const monthExp = applyGroupFilter(currentMonthExpenses());
  const totals = {};
  monthExp.forEach(e=>{ if(isStockMovement(e)) return; totals[e.category] = (totals[e.category]||0) + e.amount; });
  const grandTotal = Object.values(totals).reduce((a,b)=>a+b,0);
  const rows = Object.keys(totals)
    .map(id=>{
      const cat = catById(id) || {id:id, icon:'🗂️', name:'Otros'};
      return {id:id, icon:cat.icon, name:cat.name, total:totals[id], color:catColor(id)};
    })
    .filter(c=>c.total>0)
    .sort((a,b)=>b.total-a.total);
  return {rows, grandTotal};
}

/* ---------- Gráfico circular (donut) ---------- */
function renderDonut(){
  const card = document.getElementById('donutCard');
  const svg = document.getElementById('donutSvg');
  const legend = document.getElementById('donutLegend');
  const {rows, grandTotal} = currentMonthByCategory();

  if(grandTotal === 0){
    card.classList.remove('has-data');
    svg.innerHTML = '';
    legend.innerHTML = '';
    activeDonutCat = null;
    return;
  }
  card.classList.add('has-data');

  // Si la categoría activa ya no existe este mes, limpiar selección
  if(activeDonutCat && !rows.some(r=>r.id===activeDonutCat)) activeDonutCat = null;

  const cx = 60, cy = 60, r = 46;
  const C = 2 * Math.PI * r;
  let offset = 0;
  let segs = '';

  rows.forEach(row=>{
    const frac = row.total / grandTotal;
    const len = frac * C;
    const isActive = activeDonutCat === row.id;
    segs +=
      '<circle class="seg' + (isActive ? ' active' : '') + '" data-cat="' + row.id + '" ' +
      'cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" ' +
      'stroke="' + categoryDotColor(row.id) + '" stroke-width="14" ' +
      'stroke-dasharray="' + len + ' ' + (C - len) + '" ' +
      'stroke-dashoffset="' + (-offset) + '"></circle>';
    offset += len;
  });
  svg.innerHTML = segs;

  // Leyenda (el punto usa el color personalizado de la categoría si tiene)
  legend.innerHTML = rows.map(row=>{
    const isActive = activeDonutCat === row.id;
    return '<div class="leg' + (isActive ? ' active' : '') + '" data-cat="' + row.id + '">' +
           '<span class="dot" style="background:' + categoryDotColor(row.id) + '"></span>' + row.name + '</div>';
  }).join('');

  // Clicks (segmentos + leyenda) -> alternar categoría activa
  const pick = (id)=>{ activeDonutCat = (activeDonutCat === id) ? null : id; renderDonut(); };
  svg.querySelectorAll('.seg').forEach(el=>{
    el.addEventListener('click', ()=> pick(el.getAttribute('data-cat')));
  });
  legend.querySelectorAll('.leg').forEach(el=>{
    el.addEventListener('click', ()=> pick(el.getAttribute('data-cat')));
  });

  updateDonutCenter(rows, grandTotal);
}

// Muestra "S/" pegado al monto (compacto) y escala el tamaño según los dígitos,
// para que siempre quepa limpio dentro del círculo del donut sin tocar el anillo.
function fitDonutValue(el, numStr, isCategory){
  el.innerHTML = 'S/<span class="dc-num">' + numStr + '</span>';
  const L = numStr.length; // "999.99"=6 · "1,461.19"=8 · "10,000.00"=9 · "100,000.00"=10
  let size;
  if(L >= 10)     size = isCategory ? 12 : 14;
  else if(L >= 9) size = isCategory ? 13 : 15;
  else if(L >= 8) size = isCategory ? 14 : 17;
  else if(L >= 7) size = isCategory ? 15 : 18;
  else            size = isCategory ? 16 : 20;
  el.style.fontSize = size + 'px';
}

function updateDonutCenter(rows, grandTotal){
  const label = document.getElementById('donutCenterLabel');
  const value = document.getElementById('donutCenterValue');
  let pctEl = document.getElementById('donutCenterPct');

  if(activeDonutCat){
    const row = rows.find(r=>r.id===activeDonutCat);
    if(row){
      const pct = (row.total/grandTotal*100);
      label.textContent = row.icon + ' ' + row.name;
      fitDonutValue(value, fmt(row.total), true);
      if(!pctEl){
        pctEl = document.createElement('div');
        pctEl.id = 'donutCenterPct';
        pctEl.className = 'donut-center-pct';
        value.parentNode.appendChild(pctEl);
      }
      pctEl.textContent = pct.toFixed(1) + '% del mes';
      return;
    }
  }
  label.textContent = 'Total mes';
  fitDonutValue(value, fmt(grandTotal), false);
  if(pctEl) pctEl.textContent = '';
}

// A diferencia del donut (que solo dibuja categorías CON gasto), esta lista
// siempre incluye TODAS las categorías, aunque no tengan gasto este mes —
// así se puede entrar a cualquiera (aunque esté en S/ 0.00) para configurar
// o editar su presupuesto, incluso en meses futuros sin datos todavía.
function currentMonthByCategoryFull(){
  const {rows, grandTotal} = currentMonthByCategory();
  const withData = {};
  rows.forEach(r=>{ withData[r.id] = r; });
  // Si hay un grupo activo (Timeless/Personal/etc.), el "completo" debe ser
  // completo DENTRO de ese grupo (sus categorías), no todas las de la app —
  // si no, al filtrar por grupo se mezclaban categorías de otros grupos.
  // Se incluye también cualquier categoría que YA tenga gasto en `rows` (por
  // si un gasto quedó etiquetado a mano a este grupo sin que su categoría
  // esté oficialmente en group.cats), para no perder ese dato.
  let catIds;
  if(activeGroup){
    const g = catGroups.find(x=>x.id === activeGroup);
    catIds = g ? g.cats.slice() : [];
    Object.keys(withData).forEach(id=>{ if(catIds.indexOf(id) === -1) catIds.push(id); });
  } else {
    catIds = allCategories().map(c=>c.id);
  }
  const all = catIds.map(id=>{
    if(withData[id]) return withData[id];
    const cat = catById(id) || {id:id, icon:'🗂️', name:'Otros'};
    return {id:id, icon:cat.icon, name:cat.name, total:0, color:catColor(id)};
  }).sort((a,b)=> b.total - a.total);
  return {rows: all, grandTotal};
}

function renderBreakdown(){
  const {rows, grandTotal} = currentMonthByCategoryFull();
  const container = document.getElementById('breakdown');

  // Mes anterior al que se está viendo, para el indicador ▲/▼ por categoría.
  // Compara solo el mismo tramo de días en ambos meses (ver compareCutoffDay).
  const prev = new Date(viewYear, viewMonth - 1, 1);
  const prevYear = prev.getFullYear(), prevMonth = prev.getMonth();
  const cutoff = compareCutoffDay(viewYear, viewMonth, prevYear, prevMonth);

  container.innerHTML = rows.map(c=>{
    const pct = grandTotal>0 ? (c.total/grandTotal*100) : 0;
    let compareHtml = '';
    if(showCatCompare){
      const cappedTotal = categoryTotalForMonth(c.id, viewYear, viewMonth, cutoff);
      const prevTotalCapped = categoryTotalForMonth(c.id, prevYear, prevMonth, cutoff);
      const fullPrevTotal = categoryTotalForMonth(c.id, prevYear, prevMonth);
      const result = buildCompareResult(cappedTotal, prevTotalCapped, fullPrevTotal);
      if(result && !result.noWindowData){
        compareHtml = '<span class="bd-compare ' + (result.up ? 'up' : 'down') + '">' + (result.up ? '▲' : '▼') + ' ' + Math.abs(Math.round(result.diff)) + '%</span>';
      }
    }
    return '<div class="bd-row clickable" data-cat="' + c.id + '"><span class="icon">' + c.icon + '</span><span class="name">' + c.name + '</span>' + compareHtml + '<span class="amt">S/ ' + fmt(c.total) + '</span><span class="chevron">›</span></div><div class="bd-bar"><div class="bd-bar-fill" style="width:' + pct + '%"></div></div>';
  }).join('');

  container.querySelectorAll('.bd-row[data-cat]').forEach(row=>{
    row.addEventListener('click', ()=> openCategoryDetail(row.getAttribute('data-cat')));
  });
}

/* ---------- Simulador de ahorro ----------
   Página completa aparte (se abre desde la tarjeta entre "Por categoría" y
   "Comparar meses"). Deja marcar qué gastos del mes eran EVITABLES para calcular
   cuánto se pudo ahorrar, con donut de gasto necesario por categoría y un gráfico
   de barras de ahorro mes a mes. Es 100% local y separado: NO toca los totales
   reales, ni Sheets, ni el dashboard. El marcado se guarda por gasto (persiste
   entre sesiones y meses). Los productos (reposición/canjes) nunca cuentan aquí. */
let avoidableIds = [];       // ids de gastos marcados evitables a mano (categorías SIN la regla automática)
let simAutoAvoidCats = [];   // ids de categoría marcadas "siempre innecesaria": todo gasto (existente o nuevo) es evitable por defecto
let avoidableExceptions = []; // ids de gastos que SÍ son necesarios pese a la regla automática de su categoría
let simScope = null;         // grupo elegido DENTRO de la página del simulador (null = Todos)
let simGraphMode = 'necesario'; // 'necesario' | 'evitable' — qué muestran el donut, las barras y (en modo Ver) la lista
let simActiveCat = null;        // categoría seleccionada en el donut del simulador (null = ninguna)
let simListMode = 'marcar';     // 'marcar' = marcar lo evitable | 'ver' = solo ver la lista de gastos necesarios/evitables
const simOpenCats = new Set(); // categorías EXPANDIDAS en la lista de marcado (por defecto todas cerradas)

function loadAvoidable(){
  try{ avoidableIds = JSON.parse(localStorage.getItem(AVOIDABLE_KEY)) || []; }
  catch(e){ avoidableIds = []; }
}
function saveAvoidable(){
  try{ localStorage.setItem(AVOIDABLE_KEY, JSON.stringify(avoidableIds)); }catch(e){}
  syncContext('evitables');
}
function loadSimAutoAvoidCats(){
  try{ simAutoAvoidCats = JSON.parse(localStorage.getItem(SIM_AUTO_AVOID_KEY)) || []; }
  catch(e){ simAutoAvoidCats = []; }
}
function saveSimAutoAvoidCats(){
  try{ localStorage.setItem(SIM_AUTO_AVOID_KEY, JSON.stringify(simAutoAvoidCats)); }catch(e){}
  syncContext('evitables');
}
function loadAvoidableExceptions(){
  try{ avoidableExceptions = JSON.parse(localStorage.getItem(AVOIDABLE_EXCEPT_KEY)) || []; }
  catch(e){ avoidableExceptions = []; }
}
function saveAvoidableExceptions(){
  try{ localStorage.setItem(AVOIDABLE_EXCEPT_KEY, JSON.stringify(avoidableExceptions)); }catch(e){}
  syncContext('evitables');
}

// Si la categoría del gasto tiene la regla "siempre innecesaria" activa, es
// evitable por defecto salvo que esté en la lista de excepciones (lo marcaste
// como necesario a mano). Si no tiene la regla, funciona como antes: solo es
// evitable si lo marcaste a mano (avoidableIds).
function isAvoidableExpense(e){
  if(simAutoAvoidCats.indexOf(e.category) !== -1) return avoidableExceptions.indexOf(e.id) === -1;
  return avoidableIds.indexOf(e.id) !== -1;
}

function toggleAvoidable(id){
  const e = expenses.find(x=>x.id===id);
  if(e && simAutoAvoidCats.indexOf(e.category) !== -1){
    // Categoría con regla automática: tocar un gasto puntual lo excluye (o lo
    // vuelve a incluir) de esa regla, sin apagar la regla para el resto.
    const i = avoidableExceptions.indexOf(id);
    if(i === -1) avoidableExceptions.push(id); else avoidableExceptions.splice(i, 1);
    saveAvoidableExceptions();
  } else {
    const i = avoidableIds.indexOf(id);
    if(i === -1) avoidableIds.push(id); else avoidableIds.splice(i, 1);
    saveAvoidable();
  }
  renderSim();
}

// Activa/desactiva la regla "toda esta categoría es innecesaria". Al activar,
// todo gasto de esa categoría (los de ahora Y los que agregues después) se
// marca evitable solo; si desmarcas uno a mano queda como excepción (no vuelve
// a marcarse por más gastos nuevos que entren). Al desactivar, se "congela" el
// estado actual (lo que era evitable por la regla pasa a marcado a mano) para
// no perder nada de golpe, y la categoría vuelve al modo manual de siempre.
function simToggleAutoAvoidCat(catId){
  const idx = simAutoAvoidCats.indexOf(catId);
  if(idx === -1){
    simAutoAvoidCats.push(catId);
    // El modo automático se basa solo en la lista de excepciones; limpia
    // marcas manuales sueltas de esta categoría para no dejar datos huérfanos.
    avoidableIds = avoidableIds.filter(id=>{
      const e = expenses.find(x=>x.id===id);
      return !e || e.category !== catId;
    });
    saveAvoidable();
  } else {
    simAutoAvoidCats.splice(idx, 1);
    expenses.forEach(e=>{
      if(e.category !== catId) return;
      const wasAvoidable = avoidableExceptions.indexOf(e.id) === -1; // regla activa = evitable salvo excepción
      if(wasAvoidable && avoidableIds.indexOf(e.id) === -1) avoidableIds.push(e.id);
    });
    avoidableExceptions = avoidableExceptions.filter(id=>{
      const e = expenses.find(x=>x.id===id);
      return !e || e.category !== catId;
    });
    saveAvoidable();
    saveAvoidableExceptions();
  }
  saveSimAutoAvoidCats();
  renderSim();
}

// Gastos del mes que se está viendo, en el scope del simulador, sin productos.
function simScopeExpenses(){
  return filterByGroupId(currentMonthExpenses(), simScope).filter(e=> !isStockMovement(e));
}

// Gastos de un mes concreto en el scope, sin productos (base para los totales mes a mes).
function simMonthList(year, month){
  return filterByGroupId(expenses.filter(e=>{
    const d = new Date(e.date);
    return d.getFullYear() === year && d.getMonth() === month;
  }), simScope).filter(e=> !isStockMovement(e));
}
// Suma evitable de un mes concreto (respetando el scope), para el gráfico mes a mes.
function avoidableForMonth(year, month){
  return simMonthList(year, month).filter(isAvoidableExpense).reduce((s,e)=> s + e.amount, 0);
}
// Suma NECESARIA de un mes concreto (lo que NO se marcó evitable).
function necessaryForMonth(year, month){
  return simMonthList(year, month).filter(e=> !isAvoidableExpense(e)).reduce((s,e)=> s + e.amount, 0);
}

// Teaser de la tarjeta lanzadora (usa el grupo activo de la pantalla principal).
function renderSimLauncher(){
  const t = document.getElementById('simTease');
  if(!t) return;
  const list = applyGroupFilter(currentMonthExpenses()).filter(e=> !isStockMovement(e));
  const avoid = list.filter(isAvoidableExpense).reduce((s,e)=> s + e.amount, 0);
  t.textContent = avoid > 0.005
    ? ('Este mes marcaste S/ ' + fmt(avoid) + ' como evitable')
    : 'Marca tus gastos evitables y mira cuánto pudiste ahorrar';
}

function openSimPage(){
  simScope = activeGroup; // arranca con el grupo que tengas activo en la pantalla principal
  const page = document.getElementById('simPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
  renderSim();
}
function closeSimPage(){
  const page = document.getElementById('simPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
  renderSimLauncher(); // refresca el teaser por si marcaron cosas
}

// Flechitas de mes dentro de la página del simulador (‹ Mes ›).
function renderSimMonthNav(){
  const label = document.getElementById('simMonthLabel');
  const nextBtn = document.getElementById('simMonthNext');
  if(!label || !nextBtn) return;
  label.textContent = cap(new Date(viewYear, viewMonth, 1).toLocaleDateString('es-PE', {month:'long', year:'numeric'}));
  nextBtn.disabled = isMaxViewMonth(viewYear, viewMonth);
}

// Chips "Ver: Todos / Timeless / Personal" dentro de la página.
function renderSimScope(){
  const box = document.getElementById('simScopeOpts');
  const row = document.getElementById('simScopeRow');
  if(!box || !row) return;
  if(catGroups.length === 0){ row.style.display = 'none'; box.innerHTML = ''; return; }
  row.style.display = '';
  let html = '<div class="gt-opt' + (!simScope ? ' selected' : '') + '" data-g="">Todos</div>';
  catGroups.forEach(g=>{
    html += '<div class="gt-opt' + (simScope === g.id ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.onclick = ()=>{ simScope = el.getAttribute('data-g') || null; renderSim(); };
  });
}

// Chips "Necesario / Evitable" que cambian qué muestran el donut y las barras.
function renderSimGraphToggle(){
  document.querySelectorAll('#simGraphToggle .gt-opt').forEach(el=>{
    el.classList.toggle('selected', el.getAttribute('data-mode') === simGraphMode);
  });
  const evit = simGraphMode === 'evitable';
  document.getElementById('simDonutTitle').textContent = evit ? 'Gasto evitable por categoría' : 'Gasto necesario por categoría';
  document.getElementById('simDonutLabel').textContent = evit ? 'Evitable' : 'Necesario';
  document.getElementById('simMonthsTitle').textContent = evit ? 'Cuánto pudiste ahorrar mes a mes' : 'Gasto necesario mes a mes';
}

// Donut por categoría: modo 'necesario' (lo que quedaría) o 'evitable' (lo que se pudo ahorrar).
// Segmentos y leyenda clickeables (igual que el donut principal): al elegir una
// categoría, el centro muestra su monto y qué % es de lo necesario/evitable.
function renderSimDonut(list){
  const svg = document.getElementById('simDonutSvg');
  const legend = document.getElementById('simDonutLegend');
  const value = document.getElementById('simDonutValue');
  const labelEl = document.getElementById('simDonutLabel');
  const pctEl = document.getElementById('simDonutPct');
  if(!svg) return;
  const evit = simGraphMode === 'evitable';
  const byCat = {};
  list.forEach(e=>{
    const marked = isAvoidableExpense(e);
    if(evit ? !marked : marked) return; // en 'evitable' solo los marcados; en 'necesario' solo los no marcados
    byCat[e.category] = (byCat[e.category]||0) + e.amount;
  });
  const rows = Object.keys(byCat)
    .map(id=>{ const c = catById(id) || {id:id, icon:'🗂️', name:'Otros'}; return {id:id, icon:c.icon, name:c.name, total:byCat[id]}; })
    .filter(r=>r.total > 0)
    .sort((a,b)=> b.total - a.total);
  const grand = rows.reduce((s,r)=> s + r.total, 0);

  // Si la categoría elegida ya no está (cambió mes/scope/modo), limpiar selección.
  if(simActiveCat && !rows.some(r=>r.id===simActiveCat)) simActiveCat = null;

  const setCenter = ()=>{
    if(simActiveCat){
      const row = rows.find(r=>r.id===simActiveCat);
      labelEl.textContent = row.icon + ' ' + row.name;
      fitDonutValue(value, fmt(row.total), true);
      if(pctEl) pctEl.textContent = (row.total/grand*100).toFixed(1) + '% de lo ' + (evit ? 'evitable' : 'necesario');
    } else {
      labelEl.textContent = evit ? 'Evitable' : 'Necesario';
      fitDonutValue(value, fmt(grand), false);
      if(pctEl) pctEl.textContent = '';
    }
  };

  if(grand === 0){
    svg.innerHTML = '';
    legend.innerHTML = '<div class="sim-donut-empty">' + (evit ? 'No marcaste gastos evitables este mes.' : 'Marca gastos para ver el necesario.') + '</div>';
    labelEl.textContent = evit ? 'Evitable' : 'Necesario';
    fitDonutValue(value, fmt(0), false);
    if(pctEl) pctEl.textContent = '';
    return;
  }

  const cx = 60, cy = 60, r = 46, C = 2 * Math.PI * r;
  let offset = 0, segs = '';
  rows.forEach(row=>{
    const len = row.total / grand * C;
    const active = simActiveCat === row.id;
    segs += '<circle class="seg' + (active ? ' active' : '') + '" data-cat="' + row.id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + categoryDotColor(row.id) + '" stroke-width="14" stroke-dasharray="' + len + ' ' + (C - len) + '" stroke-dashoffset="' + (-offset) + '"></circle>';
    offset += len;
  });
  svg.innerHTML = segs;
  legend.innerHTML = rows.map(row=>{
    const active = simActiveCat === row.id;
    return '<div class="leg' + (active ? ' active' : '') + '" data-cat="' + row.id + '"><span class="dot" style="background:' + categoryDotColor(row.id) + '"></span>' + row.name + ' <span class="leg-amt">S/ ' + fmt(row.total) + '</span></div>';
  }).join('');
  setCenter();

  const pick = (id)=>{ simActiveCat = (simActiveCat === id) ? null : id; renderSimDonut(list); };
  svg.querySelectorAll('.seg').forEach(el=> el.addEventListener('click', ()=> pick(el.getAttribute('data-cat'))));
  legend.querySelectorAll('.leg').forEach(el=> el.addEventListener('click', ()=> pick(el.getAttribute('data-cat'))));
}

// Barras mes a mes: 'evitable' = cuánto pudiste ahorrar cada mes; 'necesario' = gasto necesario cada mes.
function renderSimMonths(){
  const barsBox = document.getElementById('simMonthsBars');
  if(!barsBox) return;
  const evit = simGraphMode === 'evitable';
  const now = new Date();
  let earliest = new Date(now.getFullYear(), now.getMonth(), 1);
  expenses.forEach(e=>{ const d = new Date(e.date); const f = new Date(d.getFullYear(), d.getMonth(), 1); if(f < earliest) earliest = f; });
  const series = [];
  const cur = new Date(earliest);
  let guard = 0;
  while(cur <= now && guard < 240){
    const y = cur.getFullYear(), m = cur.getMonth();
    const v = evit ? avoidableForMonth(y, m) : necessaryForMonth(y, m);
    let full = cur.toLocaleDateString('es-PE', {month:'long', year:'numeric'});
    full = full.charAt(0).toUpperCase() + full.slice(1);
    series.push({ year:y, month:m, label: cur.toLocaleDateString('es-PE', {month:'short'}).replace('.',''), full:full, v:v, current: (y === viewYear && m === viewMonth) });
    cur.setMonth(cur.getMonth() + 1); guard++;
  }
  const shown = series.slice(-12);
  const maxV = Math.max(...shown.map(s=>s.v), 1);
  barsBox.innerHTML = shown.map(s=>{
    const h = s.v > 0 ? Math.max(s.v / maxV * 100, 4) : 2;
    return '<div class="mbar sim-mbar' + (evit ? ' evit' : '') + (s.current ? ' current' : '') + '" data-year="' + s.year + '" data-month="' + s.month + '">' +
             '<div class="col" style="height:' + h + '%"></div>' +
             '<div class="mlbl">' + s.label + '</div>' +
           '</div>';
  }).join('');

  // Lista abajo (mes por mes con su monto), más reciente primero — así el monto
  // siempre se ve claro y escala bien cuando se acumulan meses.
  const listBox = document.getElementById('simMonthsList');
  if(listBox){
    listBox.innerHTML = [...shown].reverse().map(s=>
      '<div class="ml-row' + (s.current ? ' current' : '') + '" data-year="' + s.year + '" data-month="' + s.month + '">' +
        '<span class="ml-name">' + s.full + '</span>' +
        '<span class="ml-amt">S/ ' + fmt(s.v) + '</span>' +
      '</div>'
    ).join('');
  }

  const goMonth = (el)=>{
    viewYear = parseInt(el.getAttribute('data-year'), 10);
    viewMonth = parseInt(el.getAttribute('data-month'), 10);
    renderAll();   // la pantalla principal detrás también sigue el mes
    renderSim();   // y el simulador se recalcula para ese mes
  };
  barsBox.querySelectorAll('.sim-mbar').forEach(el=> el.addEventListener('click', ()=> goMonth(el)));
  if(listBox) listBox.querySelectorAll('.ml-row').forEach(el=> el.addEventListener('click', ()=> goMonth(el)));
}

function renderSim(){
  const page = document.getElementById('simPage');
  if(!page || !page.classList.contains('open')) return;
  renderSimMonthNav();
  renderSimScope();

  const list = simScopeExpenses();
  const real = list.reduce((s,e)=> s + e.amount, 0);
  const avoidable = list.filter(isAvoidableExpense).reduce((s,e)=> s + e.amount, 0);
  const necesario = real - avoidable;
  const scopeName = simScope ? ((catGroups.find(x=>x.id===simScope)||{}).name || 'grupo') : 'Todos';
  const monthName = cap(new Date(viewYear, viewMonth, 1).toLocaleDateString('es-PE', {month:'long', year:'numeric'}));

  // Resumen
  document.getElementById('simSummary').innerHTML =
    '<div class="sim-scope">Simulación · ' + scopeName + ' · ' + monthName + '</div>' +
    '<div class="sim-save">Pudiste ahorrar <span>S/ ' + fmt(avoidable) + '</span></div>' +
    '<div class="sim-totals">' +
      '<span>Gastaste: <b>S/ ' + fmt(real) + '</b></span>' +
      '<span>Necesario: <b>S/ ' + fmt(necesario) + '</b></span>' +
    '</div>';

  // Desglose por categoría (cuánto de evitable hay en cada una)
  const byCat = {};
  list.forEach(e=>{
    const k = e.category;
    if(!byCat[k]) byCat[k] = {total:0, avoid:0};
    byCat[k].total += e.amount;
    if(isAvoidableExpense(e)) byCat[k].avoid += e.amount;
  });
  const catRows = Object.keys(byCat)
    .map(id=>{ const c = catById(id) || {id:id, icon:'🗂️', name:'Otros'}; return {id:id, icon:c.icon, name:c.name, total:byCat[id].total, avoid:byCat[id].avoid}; })
    .sort((a,b)=> b.avoid - a.avoid || b.total - a.total);
  document.getElementById('simCats').innerHTML = catRows.map(c=>{
    const pct = c.total > 0 ? (c.avoid / c.total * 100) : 0;
    const avoidLabel = c.avoid > 0.005 ? '<span class="sim-cat-avoid">−S/ ' + fmt(c.avoid) + '</span>' : '<span class="sim-cat-none">todo necesario</span>';
    return '<div class="sim-cat-row"><span class="icon">' + c.icon + '</span><span class="sim-cat-name">' + c.name + '</span>' + avoidLabel + '<span class="sim-cat-total">de S/ ' + fmt(c.total) + '</span></div>' +
           '<div class="sim-cat-bar"><div class="sim-cat-bar-fill" style="width:' + pct + '%"></div></div>';
  }).join('');

  // Gráficos (donut + barras mes a mes, según el modo Necesario/Evitable)
  renderSimGraphToggle();
  renderSimDonut(list);
  renderSimMonths();

  // Lista de gastos marcables — agrupada por categoría, COLAPSABLE (arranca cerrada).
  const grouped = {};
  const order = [];
  [...list].sort((a,b)=> new Date(b.date) - new Date(a.date)).forEach(e=>{
    if(!grouped[e.category]){ grouped[e.category] = []; order.push(e.category); }
    grouped[e.category].push(e);
  });
  const itemsHtml = order.map(catId=>{
    const c = catById(catId) || {icon:'🗂️', name:'Otros'};
    const items = grouped[catId];
    const catTotal = items.reduce((s,e)=> s + e.amount, 0);
    const catAvoid = items.filter(isAvoidableExpense).reduce((s,e)=> s + e.amount, 0);
    const open = simOpenCats.has(catId);
    const isAuto = simAutoAvoidCats.indexOf(catId) !== -1;
    const allMarked = items.every(isAvoidableExpense);
    const rows = items.map(e=>{
      const marked = isAvoidableExpense(e);
      const d = new Date(e.date);
      const dateStr = d.toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
      const label = (e.note ? e.note : c.name) + ' · ' + dateStr;
      return '<div class="sim-item' + (marked ? ' avoid' : '') + '" data-id="' + e.id + '">' +
               '<div class="sim-check">' + (marked ? '✕' : '') + '</div>' +
               '<div class="sim-item-info">' + label + '</div>' +
               '<div class="sim-item-amt">S/ ' + fmt(e.amount) + '</div>' +
             '</div>';
    }).join('');
    // Sin la regla automática: "Marcar/Quitar todos" (de un solo golpe, solo lo
    // que hay AHORA) + botón para activar la regla. Con la regla activa: un
    // solo badge que la muestra prendida y permite apagarla; los gastos NUEVOS
    // de esta categoría se marcarán solos mientras siga activa.
    const actions = isAuto
      ? '<button class="sim-auto-btn on" type="button" data-cat="' + catId + '">🔁 Categoría innecesaria — toca para quitar la regla</button>'
      : '<button class="sim-selall" type="button" data-cat="' + catId + '">' + (allMarked ? 'Quitar todos' : 'Marcar todos') + '</button>' +
        '<button class="sim-auto-btn" type="button" data-cat="' + catId + '">🔁 Toda esta categoría es innecesaria</button>';
    const avoidTag = catAvoid > 0.005 ? '<span class="sim-cat-hd-avoid">−S/ ' + fmt(catAvoid) + '</span>' : '';
    return '<div class="sim-cat-group' + (open ? ' open' : '') + '" data-cat="' + catId + '">' +
             '<div class="sim-cat-head">' +
               '<span class="sim-caret">▸</span>' +
               '<span class="icon">' + c.icon + '</span>' +
               '<span class="sim-cat-hd-name">' + c.name + ' <span class="sim-cat-hd-count">(' + items.length + ')</span></span>' +
               avoidTag +
               '<span class="sim-cat-hd-total">S/ ' + fmt(catTotal) + '</span>' +
             '</div>' +
             '<div class="sim-cat-items">' +
               (isAuto ? '<div class="sim-auto-hint">Los gastos nuevos de esta categoría se marcan evitables solos. Toca uno abajo si alguno sí fue necesario.</div>' : '') +
               '<div class="sim-cat-actions">' + actions + '</div>' + rows +
             '</div>' +
           '</div>';
  }).join('');

  // Modo VER: lista plana de solo lectura con los gastos del bucket elegido en
  // los chips (Necesario/Evitable), dentro del grupo seleccionado, ordenados de
  // mayor a menor — para revisar rápido "cuáles son" sin entrar categoría por categoría.
  const verEvit = simGraphMode === 'evitable';
  const verItems = [...list]
    .filter(e=> verEvit ? isAvoidableExpense(e) : !isAvoidableExpense(e))
    .sort((a,b)=> b.amount - a.amount);
  const verTotal = verItems.reduce((s,e)=> s + e.amount, 0);
  const verRows = verItems.map(e=>{
    const c = catById(e.category) || {icon:'🗂️', name:'Otros'};
    const d = new Date(e.date);
    const dateStr = d.toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
    const label = e.note ? e.note : c.name;
    return '<div class="sim-ver-item" data-id="' + e.id + '">' +
             '<span class="icon">' + c.icon + '</span>' +
             '<span class="sim-ver-info"><span class="sim-ver-note">' + label + '</span>' +
               '<span class="sim-ver-sub">' + c.name + ' · ' + dateStr + '</span></span>' +
             '<span class="sim-ver-amt">S/ ' + fmt(e.amount) + '</span>' +
           '</div>';
  }).join('');

  // Cabecera con el toggle Marcar / Ver (siempre visible si hay gastos).
  const modeToggle =
    '<div class="sim-list-modes">' +
      '<button class="sim-list-mode-btn' + (simListMode === 'marcar' ? ' active' : '') + '" type="button" data-lmode="marcar">✍️ Marcar</button>' +
      '<button class="sim-list-mode-btn' + (simListMode === 'ver' ? ' active' : '') + '" type="button" data-lmode="ver">👁️ Ver</button>' +
    '</div>';

  const listBox = document.getElementById('simList');
  if(list.length === 0){
    listBox.innerHTML = '<div class="empty">No hay gastos que simular en ' + monthName + (simScope ? ' para ' + scopeName : '') + '.</div>';
  } else if(simListMode === 'ver'){
    const verTitle = 'Gastos ' + (verEvit ? 'evitables' : 'necesarios') + ' · ' + scopeName;
    const verBody = verItems.length
      ? ('<div class="sim-ver-subtotal">' + verItems.length + ' gasto(s) · <b>S/ ' + fmt(verTotal) + '</b></div>' + verRows)
      : '<div class="empty">No hay gastos ' + (verEvit ? 'evitables' : 'necesarios') + ' en ' + monthName + '.</div>';
    listBox.innerHTML = modeToggle + '<div class="sim-list-title">' + verTitle + '</div>' + verBody;
    listBox.querySelectorAll('.sim-ver-item').forEach(el=>{
      el.addEventListener('click', ()=> jumpToExpense(el.getAttribute('data-id')));
    });
  } else {
    listBox.innerHTML = modeToggle + '<div class="sim-list-title">Marca lo que pudiste evitar</div>' + itemsHtml;
    listBox.querySelectorAll('.sim-cat-group').forEach(group=>{
      group.querySelector('.sim-cat-head').addEventListener('click', ()=>{
        const id = group.getAttribute('data-cat');
        group.classList.toggle('open');
        if(group.classList.contains('open')) simOpenCats.add(id); else simOpenCats.delete(id);
      });
    });
    listBox.querySelectorAll('.sim-item').forEach(el=>{
      el.addEventListener('click', ()=> toggleAvoidable(el.getAttribute('data-id')));
    });
    listBox.querySelectorAll('.sim-selall').forEach(btn=>{
      btn.addEventListener('click', (ev)=>{
        ev.stopPropagation();
        const group = btn.closest('.sim-cat-group');
        const ids = Array.from(group.querySelectorAll('.sim-item')).map(el=>el.getAttribute('data-id'));
        simSelectAllCat(ids);
      });
    });
    listBox.querySelectorAll('.sim-auto-btn').forEach(btn=>{
      btn.addEventListener('click', (ev)=>{
        ev.stopPropagation();
        simToggleAutoAvoidCat(btn.getAttribute('data-cat'));
      });
    });
  }
  // Toggle Marcar/Ver (presente en ambos modos mientras haya gastos).
  listBox.querySelectorAll('.sim-list-mode-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{ simListMode = btn.getAttribute('data-lmode'); renderSim(); });
  });
}

// Marca (o desmarca, si ya estaban todos) TODOS los gastos de una categoría de golpe.
function simSelectAllCat(ids){
  const allMarked = ids.every(id=> avoidableIds.indexOf(id) !== -1);
  if(allMarked){
    avoidableIds = avoidableIds.filter(id=> ids.indexOf(id) === -1);
  } else {
    ids.forEach(id=>{ if(avoidableIds.indexOf(id) === -1) avoidableIds.push(id); });
  }
  saveAvoidable();
  renderSim();
}

document.getElementById('simOpenBtn').addEventListener('click', openSimPage);
document.querySelectorAll('#simGraphToggle .gt-opt').forEach(el=>{
  el.addEventListener('click', ()=>{ simGraphMode = el.getAttribute('data-mode'); simActiveCat = null; renderSim(); });
});
document.getElementById('simBack').addEventListener('click', closeSimPage);
document.getElementById('simMonthPrev').addEventListener('click', ()=>{
  viewMonth--;
  if(viewMonth < 0){ viewMonth = 11; viewYear--; }
  renderAll();  // la pantalla principal detrás también sigue el mes
  renderSim();
});
document.getElementById('simMonthNext').addEventListener('click', ()=>{
  if(isMaxViewMonth(viewYear, viewMonth)) return;
  viewMonth++;
  if(viewMonth > 11){ viewMonth = 0; viewYear++; }
  renderAll();
  renderSim();
});

/* ---------- Detalle diario por categoría (página completa) ---------- */
// Suma por día del mes actual, solo para una categoría.
function dailyTotalsForCategory(catId){
  const year = viewYear, month = viewMonth;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totals = new Array(daysInMonth + 1).fill(0); // index 1..daysInMonth
  expenses.forEach(e=>{
    if(e.category !== catId) return;
    if(isStockMovement(e)) return;
    if(!passesActiveGroup(e)) return;
    const d = new Date(e.date);
    if(d.getFullYear() === year && d.getMonth() === month){
      totals[d.getDate()] += e.amount;
    }
  });
  return {totals, daysInMonth, year, month};
}

// Movimientos de producto (que NO gastan efectivo: canjes/reposición marcados como
// Producto) de una categoría en el mes que se está viendo, del más reciente al más
// antiguo. Sirve para la vista "Productos que salieron" dentro de la categoría —
// no entran en ningún total de efectivo, pero el usuario quiere poder verlos.
function stockMovementsForCategory(catId){
  const year = viewYear, month = viewMonth;
  return expenses
    .filter(e=>{
      if(e.category !== catId || !isStockMovement(e)) return false;
      if(!passesActiveGroup(e)) return false;
      const d = new Date(e.date);
      return d.getFullYear() === year && d.getMonth() === month;
    })
    .sort((a,b)=> new Date(b.date) - new Date(a.date));
}

function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

// Total de una categoría en un mes/año dados. `upToDay` (opcional) limita la suma
// a los días 1..upToDay del mes (para comparar "lo que va del mes" contra el mismo
// tramo de días del mes anterior, en vez de mes completo vs mes a medias).
function categoryTotalForMonth(catId, year, month, upToDay){
  const cap = (upToDay == null) ? Infinity : upToDay;
  let t = 0;
  expenses.forEach(e=>{
    if(e.category !== catId) return;
    if(isStockMovement(e)) return;
    if(!passesActiveGroup(e)) return;
    const d = new Date(e.date);
    if(d.getFullYear() === year && d.getMonth() === month && d.getDate() <= cap) t += e.amount;
  });
  return t;
}

// Día límite para comparar el mes (yearA,monthA) contra (yearB,monthB): si A es el
// mes real en curso, hasta hoy; si A ya terminó, hasta su último día. Nunca más
// allá de los días que tenga B (ej: comparar contra febrero corta en el día 28/29).
function compareCutoffDay(yearA, monthA, yearB, monthB){
  const now = new Date();
  const isOngoing = (yearA === now.getFullYear() && monthA === now.getMonth());
  const daysInA = new Date(yearA, monthA + 1, 0).getDate();
  const daysInB = new Date(yearB, monthB + 1, 0).getDate();
  const cutoff = isOngoing ? now.getDate() : daysInA;
  return Math.min(cutoff, daysInB);
}

// Decide qué mostrar en un indicador de comparación:
// - null: el mes anterior no tuvo NINGÚN gasto (ni siquiera fuera del tramo) -> ocultar del todo.
// - {noWindowData:true}: el mes anterior sí tuvo gasto, pero no dentro del mismo tramo de días
//   (ej: recién el día 20) -> avisar que no hay con qué comparar en ese tramo, en vez de
//   desaparecer sin explicación (eso es lo que hacía parecer que el indicador estaba roto).
// - {diff, up}: hay datos comparables en ambos tramos -> mostrar el % normal.
function buildCompareResult(cappedNow, cappedPrev, fullPrev){
  if(fullPrev <= 0) return null;
  if(cappedPrev <= 0) return {noWindowData:true};
  const diff = (cappedNow - cappedPrev) / cappedPrev * 100;
  return {diff:diff, up: diff >= 0};
}

// Indicador ▲/▼ + % vs el mismo tramo de días del mes anterior, y el total (completo,
// sin recortar) del mes anterior en la esquina. Ambos solo si showCatCompare está activo.
function updateCategoryCompare(catId, monthTotal, year, month){
  const el = document.getElementById('cdCompare');
  const prevEl = document.getElementById('cdPrevTotal');
  if(!el) return;
  const prev = new Date(year, month - 1, 1);
  const prevYear = prev.getFullYear(), prevMonth = prev.getMonth();
  const prevName = prev.toLocaleDateString('es-PE', {month:'long'});

  if(!showCatCompare){
    el.textContent = '';
    el.className = 'cd-compare';
    if(prevEl) prevEl.textContent = '';
    return;
  }

  const fullPrevTotal = categoryTotalForMonth(catId, prevYear, prevMonth);
  if(prevEl){
    prevEl.textContent = 'Total ' + cap(prevName) + ': S/ ' + fmt(fullPrevTotal);
  }

  const cutoff = compareCutoffDay(year, month, prevYear, prevMonth);
  const monthTotalCapped = categoryTotalForMonth(catId, year, month, cutoff);
  const prevTotalCapped = categoryTotalForMonth(catId, prevYear, prevMonth, cutoff);
  const result = buildCompareResult(monthTotalCapped, prevTotalCapped, fullPrevTotal);

  if(result === null){
    el.textContent = '';
    el.className = 'cd-compare';
  } else if(result.noWindowData){
    el.textContent = 'Sin gasto en ' + (cutoff === 1 ? 'el primer día' : 'los primeros ' + cutoff + ' días') + ' de ' + prevName;
    el.className = 'cd-compare';
  } else {
    el.textContent = (result.up ? '▲' : '▼') + ' ' + Math.abs(Math.round(result.diff)) + '% vs ' + prevName + ' (hasta el día ' + cutoff + ')';
    el.className = 'cd-compare ' + (result.up ? 'up' : 'down');
  }
}

// Estado del gráfico de detalle
let cdDays = [];            // [{day, total, label}] solo días con gasto
let cdDaysInMonth = 30;     // días del mes actual (eje = línea de tiempo completa)
let cdSlot = 46;            // px por día en el eje (controla zoom/separación)
let cdSlotMin = 12;         // zoom mínimo: el mes completo cabe en pantalla
let cdSlotMax = 84;         // zoom máximo
let cdBarW = 34;            // ancho de barra actual (px) — fijo, solo cambia con zoom
let cdActiveIndex = -1;     // barra con tooltip visible
let cdCatId = null;         // categoría abierta actualmente
let cdYear = null;
let cdMonth = null;
let cdListSort = 'oldest';  // orden de "Días con gasto": oldest|recent|amountAsc|amountDesc

// `cdDays` siempre queda en orden cronológico ascendente (lo necesita el
// gráfico de barras, alineado a los días reales del mes). Esta función solo
// reordena una COPIA para la lista "Días con gasto".
function sortedCdDays(){
  const arr = cdDays.slice();
  if(cdListSort === 'recent') return arr.reverse();
  if(cdListSort === 'amountAsc') return arr.sort((a,b)=> a.total - b.total);
  if(cdListSort === 'amountDesc') return arr.sort((a,b)=> b.total - a.total);
  return arr; // 'oldest' (por defecto): ya viene ascendente
}

// Dibuja la lista "Días con gasto" (expandible) según cdListSort actual.
function renderCdList(){
  let listHtml = '';
  sortedCdDays().forEach(x=>{
    const dayItems = expenses.filter(e=>{
      if(e.category !== cdCatId) return false;
      if(isStockMovement(e)) return false;
      if(!passesActiveGroup(e)) return false;
      const d = new Date(e.date);
      return d.getFullYear()===cdYear && d.getMonth()===cdMonth && d.getDate()===x.day;
    }).sort((a,b)=> new Date(a.date) - new Date(b.date));

    let itemsHtml = '';
    dayItems.forEach(it=>{
      const note = (it.note && it.note.trim()) ? it.note : 'Sin nota';
      itemsHtml +=
        '<div class="cd-li-item" data-eid="' + it.id + '">' +
          '<span class="cd-li-note">' + note + '</span>' +
          '<span class="cd-li-iamt">S/ ' + fmt(it.amount) + '</span>' +
          '<span class="cd-li-edit" data-eid="' + it.id + '" title="Editar">✏️</span>' +
        '</div>';
    });

    listHtml +=
      '<div class="cd-li-wrap">' +
        '<div class="cd-li" role="button" tabindex="0">' +
          '<span class="cd-li-date">' + x.label + '</span>' +
          '<span class="cd-li-r">' +
            '<span class="cd-li-amt">S/ ' + fmt(x.total) + '</span>' +
            '<span class="cd-li-caret">▼</span>' +
          '</span>' +
        '</div>' +
        '<div class="cd-li-detail">' + itemsHtml + '</div>' +
      '</div>';
  });
  if(!listHtml){ listHtml = '<div class="empty">Sin gastos en esta categoría este mes.</div>'; }
  const cdListEl = document.getElementById('cdList');
  cdListEl.innerHTML = listHtml;
  // Expandir/colapsar cada fila de forma independiente (varias abiertas a la vez).
  cdListEl.querySelectorAll('.cd-li-wrap').forEach(wrap=>{
    const head = wrap.querySelector('.cd-li');
    head.addEventListener('click', ()=> wrap.classList.toggle('open'));
    head.addEventListener('keydown', (ev)=>{
      if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); wrap.classList.toggle('open'); }
    });
  });
  // Tocar un gasto individual -> ir a esa transacción en "Movimientos recientes".
  cdListEl.querySelectorAll('.cd-li-item').forEach(item=>{
    item.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      jumpToExpense(item.getAttribute('data-eid'));
    });
  });
  // Lápiz -> editar ese gasto (página completa).
  cdListEl.querySelectorAll('.cd-li-edit').forEach(p=>{
    p.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      openEditExpense(p.getAttribute('data-eid'));
    });
  });
}

// Panel "Productos que salieron" — solo en Canjes/Reposición y solo si este mes
// hubo movimientos de producto. Desde afuera la categoría sigue en S/0 (esto no
// es efectivo); aquí adentro se ven esos productos, con su valor total, marcado
// claramente como que NO cuenta como gasto en efectivo.
function renderCdStockPanel(catId){
  const panel = document.getElementById('cdStockPanel');
  if(!panel) return;
  if(!isCashbackExemptCategory(catId)){
    panel.style.display = 'none';
    panel.innerHTML = '';
    return;
  }
  const items = stockMovementsForCategory(catId);
  if(items.length === 0){
    panel.style.display = 'none';
    panel.innerHTML = '';
    return;
  }
  const total = items.reduce((s,e)=> s + e.amount, 0);
  let rows = '';
  items.forEach(e=>{
    const note = (e.note && e.note.trim()) ? e.note : 'Sin nota';
    const dLabel = cap(new Date(e.date).toLocaleDateString('es-PE', {day:'2-digit', month:'short'}));
    rows +=
      '<div class="cd-stock-item" data-eid="' + e.id + '">' +
        '<span class="cd-stock-note">📦 ' + note + '</span>' +
        '<span class="cd-stock-r">' +
          '<span class="cd-stock-amt">S/ ' + fmt(e.amount) + '</span>' +
          '<span class="cd-stock-date">' + dLabel + '</span>' +
        '</span>' +
      '</div>';
  });
  panel.innerHTML =
    '<div class="cd-stock-head">' +
      '<span class="cd-stock-title">📦 Productos que salieron</span>' +
      '<span class="cd-stock-total">S/ ' + fmt(total) + '</span>' +
    '</div>' +
    '<div class="cd-stock-sub">No cuenta como gasto en efectivo — es el valor de lo que saliste de stock (canjes, reposición, pérdidas).</div>' +
    '<div class="cd-stock-list">' + rows + '</div>';
  panel.style.display = '';
  panel.querySelectorAll('.cd-stock-item').forEach(item=>{
    item.addEventListener('click', ()=> jumpToExpense(item.getAttribute('data-eid')));
  });
}

document.getElementById('cdListSortBtn').addEventListener('click', (e)=>{
  e.stopPropagation();
  document.getElementById('cdListSortMenu').classList.toggle('open');
});
document.querySelectorAll('#cdListSortMenu .fs-opt').forEach(opt=>{
  opt.addEventListener('click', ()=>{
    cdListSort = opt.getAttribute('data-mode');
    document.querySelectorAll('#cdListSortMenu .fs-opt').forEach(o=>{
      o.classList.toggle('active', o === opt);
    });
    document.getElementById('cdListSortMenu').classList.remove('open');
    renderCdList();
  });
});
document.addEventListener('click', (e)=>{
  if(!e.target.closest('#cdListSortWrap')) document.getElementById('cdListSortMenu').classList.remove('open');
});

function openCategoryDetail(catId){
  const cat = catById(catId) || {id:catId, icon:'🗂️', name:'Otros'};
  const {totals, daysInMonth, year, month} = dailyTotalsForCategory(catId);
  const monthTotal = totals.reduce((a,b)=>a+b, 0);
  cdCatId = catId;
  cdYear = year;
  cdMonth = month;
  cdDaysInMonth = daysInMonth;
  // El orden de "Días con gasto" no se persiste: cada vez que se abre una
  // categoría vuelve al orden por defecto (más antiguo primero).
  cdListSort = 'oldest';
  document.querySelectorAll('#cdListSortMenu .fs-opt').forEach(o=>{
    o.classList.toggle('active', o.getAttribute('data-mode') === 'oldest');
  });

  document.getElementById('cdIcon').textContent = cat.icon;
  document.getElementById('cdName').textContent = cat.name;
  document.getElementById('cdTotal').textContent = fmt(monthTotal);
  // Escala el tamaño para montos grandes sin desbordar.
  const cdValWrap = document.querySelector('.cd-total-val');
  if(cdValWrap){
    const sLen = fmt(monthTotal).length;
    cdValWrap.classList.toggle('compact', sLen > 9 && sLen <= 12);
    cdValWrap.classList.toggle('mini', sLen > 12);
  }

  // Comparativo vs mes anterior (solo si hubo gasto el mes pasado en esta categoría).
  document.getElementById('cdCompareToggleBtn').classList.toggle('active', showCatCompare);
  updateCategoryCompare(catId, monthTotal, year, month);

  const monthName = new Date(year, month, 1).toLocaleDateString('es-PE', {month:'long'});
  document.getElementById('cdSub').textContent = 'Gasto por día — ' + cap(monthName);

  // Solo días CON gasto (orden cronológico).
  cdDays = [];
  for(let day = 1; day <= daysInMonth; day++){
    if(totals[day] > 0){
      const label = new Date(year, month, day).toLocaleDateString('es-PE', {weekday:'short', day:'2-digit', month:'short'});
      cdDays.push({day: day, total: totals[day], label: cap(label)});
    }
  }
  const maxTotal = cdDays.reduce((m,x)=>Math.max(m, x.total), 0) || 1;

  const inner = document.getElementById('cdGraphInner');
  cdActiveIndex = -1;

  if(cdDays.length === 0){
    inner.innerHTML = '<div class="cd-graph-empty">Sin gastos en esta categoría este mes.</div>';
  } else {
    // Barras verticales de ANCHO FIJO, ubicadas en su día real dentro del mes.
    let barsHtml = '';
    cdDays.forEach((x, i)=>{
      const h = Math.max(4, Math.round(x.total / maxTotal * 165));
      barsHtml +=
        '<button class="cd-vcol" data-i="' + i + '" data-day="' + x.day + '" type="button">' +
          '<div class="cd-vbar" style="height:' + h + 'px"></div>' +
          '<div class="cd-vday">' + x.day + '</div>' +
        '</button>';
    });
    barsHtml += '<div class="cd-tip" id="cdTip"></div>';
    inner.innerHTML = barsHtml;
    inner.querySelectorAll('.cd-vcol').forEach(col=>{
      col.addEventListener('click', (ev)=>{
        ev.stopPropagation();
        showCdTip(parseInt(col.getAttribute('data-i'), 10));
      });
    });
  }

  // Lista de días con gasto: cada fila se puede expandir para ver sus gastos.
  renderCdList();

  // Productos que salieron sin gastar efectivo (solo Canjes/Reposición).
  renderCdStockPanel(catId);

  // Color propio de la categoría (o acento del tema si no tiene).
  applyCdAccent(catId);
  renderCdColorSwatches(catId);
  document.getElementById('cdColorPanel').classList.remove('open');

  // Presupuesto de la categoría — POR MES. Ojo: 0 es un presupuesto real ("no
  // gastar nada en esta categoría"), no lo mismo que no tener presupuesto — no usar `|| ''`.
  const catBudget = catBudgetOf(catId, cdYear, cdMonth);
  document.getElementById('cdBudgetInput').value = (catBudget != null) ? catBudget : '';
  const cdBudgetTitle = document.getElementById('cdBudgetTitle');
  if(cdBudgetTitle){
    const mName = cap(new Date(cdYear, cdMonth, 1).toLocaleDateString('es-PE', {month:'long'}));
    cdBudgetTitle.textContent = 'Presupuesto de ' + mName + ' (opcional)';
  }
  renderFreqNoteEditor('cdFreqNotes',
    ()=> freqNotesOf(catId),
    l=>{ setFreqNotes(catId, l); renderFreqNoteBtn(); });
  renderBudgetBar(catId, monthTotal);

  const page = document.getElementById('catDetailPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;

  // Calcular tamaños tras el layout real.
  requestAnimationFrame(initCdZoom);
}

// Define los límites de zoom y abre en un "zoom base" cómodo.
function initCdZoom(){
  if(cdDays.length === 0) return;
  const graph = document.getElementById('cdGraph');
  const pad = 12;
  const fitSlot = (graph.clientWidth - pad * 2) / cdDaysInMonth; // mes completo cabe
  cdSlotMin = Math.max(6, fitSlot);
  cdSlotMax = 84;
  const base = 46; // barra ≈ 34px en zoom base
  if(cdSlotMax < cdSlotMin) cdSlotMax = cdSlotMin;
  cdSlotBase = Math.min(Math.max(base, cdSlotMin), cdSlotMax);
  setCdSlot(cdSlotBase);
  // Iniciar mostrando la barra del PRIMER día con gasto pegada al borde izquierdo
  // (no el día 1). Se fuerza en varios momentos porque el navegador puede
  // reposicionar el scroll después del primer layout.
  scrollGraphToFirstDay();
  requestAnimationFrame(scrollGraphToFirstDay);
  setTimeout(scrollGraphToFirstDay, 120);
}

// Alinea el gráfico para que la primera barra (día más antiguo con gasto)
// quede cerca del borde izquierdo del contenedor visible.
function scrollGraphToFirstDay(){
  const graph = document.getElementById('cdGraph');
  if(!graph) return;
  const firstCol = document.querySelector('#cdGraphInner .cd-vcol');
  graph.scrollLeft = firstCol ? Math.max(0, firstCol.offsetLeft - 12) : 0;
}
let cdSlotBase = 46;

// Reposiciona las barras en la línea de tiempo según el slot (px por día) actual.
function layoutCdBars(){
  const inner = document.getElementById('cdGraphInner');
  const cols = inner.querySelectorAll('.cd-vcol');
  if(!cols.length) return;
  const pad = 12;
  cdBarW = Math.max(6, cdSlot * 0.75);
  inner.style.width = (cdDaysInMonth * cdSlot + pad * 2) + 'px';
  cols.forEach(col=>{
    const day = parseInt(col.getAttribute('data-day'), 10);
    const centerX = pad + (day - 0.5) * cdSlot;
    col.style.width = cdBarW + 'px';
    col.style.left = (centerX - cdBarW / 2) + 'px';
  });
  if(cdActiveIndex >= 0) positionCdTip(cdActiveIndex);
}

function setCdSlot(s){
  cdSlot = Math.max(cdSlotMin, Math.min(cdSlotMax, s));
  layoutCdBars();
}

function showCdTip(i){
  const inner = document.getElementById('cdGraphInner');
  inner.querySelectorAll('.cd-vcol.active').forEach(c=>c.classList.remove('active'));
  const col = inner.querySelectorAll('.cd-vcol')[i];
  if(!col) return;
  col.classList.add('active');
  cdActiveIndex = i;
  positionCdTip(i);
}

function positionCdTip(i){
  const inner = document.getElementById('cdGraphInner');
  const tip = document.getElementById('cdTip');
  const col = inner.querySelectorAll('.cd-vcol')[i];
  if(!tip || !col) return;
  tip.textContent = cdDays[i].label + ' · S/ ' + fmt(cdDays[i].total);
  tip.style.left = (col.offsetLeft + col.offsetWidth / 2) + 'px';
  tip.classList.add('show');
}

function hideCdTip(){
  const tip = document.getElementById('cdTip');
  if(tip) tip.classList.remove('show');
  document.querySelectorAll('#cdGraphInner .cd-vcol.active').forEach(c=>c.classList.remove('active'));
  cdActiveIndex = -1;
}

/* ----- Color propio por categoría (independiente del tema general) ----- */
let categoryColors = {}; // { catId: themeKey }

function loadCategoryColors(){
  try{ categoryColors = JSON.parse(localStorage.getItem(CAT_COLOR_KEY)) || {}; }
  catch(e){ categoryColors = {}; }
}
function saveCategoryColors(){
  try{ localStorage.setItem(CAT_COLOR_KEY, JSON.stringify(categoryColors)); }catch(e){}
}

/* ----- Presupuesto mensual por categoría (opcional) ----- */
// Presupuesto por categoría, POR MES: { 'YYYY-MM': { catId: monto } }. Antes era
// plano { catId: monto } (un solo valor para todos los meses); ese formato viejo
// se migra una sola vez al mes actual, igual que se hizo con el presupuesto general.
let categoryBudgets = {};
function loadCategoryBudgets(){
  try{ categoryBudgets = JSON.parse(localStorage.getItem(BUDGET_KEY)) || {}; }
  catch(e){ categoryBudgets = {}; }
  migrateLegacyCategoryBudgets();
}
function saveCategoryBudgets(){
  try{ localStorage.setItem(BUDGET_KEY, JSON.stringify(categoryBudgets)); }catch(e){}
  syncContext('presupuestos');
}
// Si el objeto guardado está en el formato viejo (llaves = ids de categoría, no
// 'YYYY-MM'), se mete tal cual bajo el mes actual y se conserva desde ahí por mes.
function migrateLegacyCategoryBudgets(){
  const keys = Object.keys(categoryBudgets);
  if(keys.length === 0) return;
  const isMonthKey = (k)=> /^\d{4}-\d{2}$/.test(k);
  if(keys.every(isMonthKey)) return; // ya está en formato por-mes
  const now = new Date();
  const mk = budgetMonthKey(now.getFullYear(), now.getMonth());
  const legacy = {};
  keys.forEach(k=>{ if(!isMonthKey(k)){ legacy[k] = categoryBudgets[k]; delete categoryBudgets[k]; } });
  categoryBudgets[mk] = Object.assign({}, legacy, categoryBudgets[mk] || {});
  saveCategoryBudgets();
}
// Presupuesto de una categoría en el mes que se está viendo (o null si no tiene).
function catBudgetOf(catId, year, month){
  const bucket = categoryBudgets[budgetMonthKey(year, month)];
  if(!bucket) return null;
  const v = bucket[catId];
  return (v != null) ? v : null;
}
function setCatBudget(catId, year, month, v){
  const mk = budgetMonthKey(year, month);
  // Si el tope sube, se recuerda cuál fue (el panel "Cuadrar" no la ofrece para bajarla).
  const antes = categoryBudgets[mk] ? categoryBudgets[mk][catId] : undefined;
  if(v != null && v > (antes || 0)) lastRaisedCat = {id: catId, year: year, month: month};
  if(v == null){
    if(categoryBudgets[mk]) delete categoryBudgets[mk][catId];
  } else {
    if(!categoryBudgets[mk]) categoryBudgets[mk] = {};
    categoryBudgets[mk][catId] = v;
  }
  if(categoryBudgets[mk] && Object.keys(categoryBudgets[mk]).length === 0) delete categoryBudgets[mk];
  saveCategoryBudgets();
}

/* ----- Presupuesto general del mes y por grupo (opcional) -----
   Es POR MES: lo que pongas viendo septiembre solo aplica a septiembre. Cada
   mes guarda su propio valor (general y por grupo) en monthBudgets, bajo una
   llave 'YYYY-MM'. Antes era un solo valor recurrente para todos los meses;
   ese valor legado se migra una sola vez al mes real en que se cargue la app
   (ver migrateLegacyRecurringBudgets). */
let monthBudgets = {}; // { 'YYYY-MM': { general: monto, [groupId]: monto } }

function budgetMonthKey(year, month){
  return year + '-' + String(month + 1).padStart(2, '0');
}
function loadMonthBudgets(){
  try{ monthBudgets = JSON.parse(localStorage.getItem(MONTH_BUDGET_KEY)) || {}; }
  catch(e){ monthBudgets = {}; }
  migrateLegacyRecurringBudgets();
}
function saveMonthBudgets(){
  try{ localStorage.setItem(MONTH_BUDGET_KEY, JSON.stringify(monthBudgets)); }catch(e){}
  syncContext('presupuestos');
}
// Migración única: el presupuesto recurrente viejo (un solo valor para todos
// los meses) se traslada al mes real de hoy, y se borran las llaves viejas
// para que esto no se repita en cada carga.
function migrateLegacyRecurringBudgets(){
  const legacyGeneral = parseFloat(localStorage.getItem(GENERAL_BUDGET_KEY));
  let legacyGroups = null;
  try{ legacyGroups = JSON.parse(localStorage.getItem(GROUP_BUDGET_KEY)); }catch(e){ legacyGroups = null; }
  const hasLegacyGroups = legacyGroups && Object.keys(legacyGroups).length > 0;
  if(!(legacyGeneral > 0) && !hasLegacyGroups) return;
  const now = new Date();
  const mk = budgetMonthKey(now.getFullYear(), now.getMonth());
  if(!monthBudgets[mk]) monthBudgets[mk] = {};
  if(legacyGeneral > 0 && monthBudgets[mk].general === undefined) monthBudgets[mk].general = legacyGeneral;
  if(hasLegacyGroups){
    Object.keys(legacyGroups).forEach(gid=>{
      if(legacyGroups[gid] > 0 && monthBudgets[mk][gid] === undefined) monthBudgets[mk][gid] = legacyGroups[gid];
    });
  }
  saveMonthBudgets();
  try{ localStorage.removeItem(GENERAL_BUDGET_KEY); localStorage.removeItem(GROUP_BUDGET_KEY); }catch(e){}
}
// El presupuesto que aplica según la pestaña activa: general (Predeterminado)
// o el del grupo activo.
function currentBudgetContext(){
  if(activeGroup){
    const g = catGroups.find(x=>x.id === activeGroup);
    return {isGroup:true, key:activeGroup, label: g ? g.name : 'grupo'};
  }
  return {isGroup:false, key:null, label:'general'};
}
// Siempre lee/escribe en el mes que se está viendo (viewYear/viewMonth).
function currentBudgetValue(){
  const ctx = currentBudgetContext();
  const bucket = monthBudgets[budgetMonthKey(viewYear, viewMonth)];
  if(!bucket) return null;
  const key = ctx.isGroup ? ctx.key : 'general';
  return (bucket[key] > 0) ? bucket[key] : null;
}
function setCurrentBudgetValue(v){
  const ctx = currentBudgetContext();
  const mk = budgetMonthKey(viewYear, viewMonth);
  const key = ctx.isGroup ? ctx.key : 'general';
  if(!monthBudgets[mk]) monthBudgets[mk] = {};
  if(v > 0) monthBudgets[mk][key] = v;
  else delete monthBudgets[mk][key];
  if(Object.keys(monthBudgets[mk]).length === 0) delete monthBudgets[mk];
  saveMonthBudgets();
}
// Sincroniza el título/valor del panel con el contexto actual (general o grupo)
// y el mes que se está viendo, para que quede claro que el presupuesto es solo
// para ESE mes.
function renderMtBudgetPanel(){
  const ctx = currentBudgetContext();
  const title = document.getElementById('mtBudgetTitle');
  const input = document.getElementById('mtBudgetInput');
  const monthName = cap(new Date(viewYear, viewMonth, 1).toLocaleDateString('es-PE', {month:'long'}));
  const base = ctx.isGroup ? ('Presupuesto de "' + ctx.label + '"') : 'Presupuesto general';
  if(title) title.textContent = base + ' de ' + monthName + ' (opcional)';
  if(input) input.value = currentBudgetValue() || '';
}
// Total neto del mes que se está viendo, contando SOLO los gastos de un grupo
// (o todos si no se pasa grupo). Mismo criterio que el total de arriba.
function monthNetTotalForGroup(gid){
  const list = gid ? filterByGroupId(currentMonthExpenses(), gid) : currentMonthExpenses();
  return netTotal(list, viewYear, viewMonth);
}
// Barras de presupuesto del mes (reusan el estilo de la barra por categoría).
// En una pestaña de grupo se ve SOLO el presupuesto de ese grupo. En
// Predeterminado manda el presupuesto general: si existe, se ve solo ese (y sí
// cuenta todo el mes). Si NO hay general, se ven los de los grupos que tengan
// uno, y cada barra cuenta SOLO los gastos de ESE grupo — así un tope puesto en
// "Personal" se sigue viendo en Predeterminado sin inflarse con lo de Timeless.
// Cada barra se puede tocar para alternar entre "gastado de límite" y "cuánto
// queda"; vuelve a la vista normal al cambiar de mes o de pestaña.
let mtBudgetRemaining = new Set(); // llaves de las barras mostrando "cuánto queda"
let lastMtBudgetCtxKey = undefined;
function renderMtBudgetBar(spent){
  const box = document.getElementById('mtBudgetBar');
  if(!box) return;
  const ctxKey = (activeGroup || 'general') + '|' + viewYear + '-' + viewMonth;
  if(ctxKey !== lastMtBudgetCtxKey){
    lastMtBudgetCtxKey = ctxKey;
    mtBudgetRemaining = new Set();
  }
  const bucket = monthBudgets[budgetMonthKey(viewYear, viewMonth)] || {};
  const barras = [];
  if(activeGroup){
    if(bucket[activeGroup] > 0) barras.push({key: activeGroup, nombre: '', limit: bucket[activeGroup], spent: spent});
  } else {
    if(bucket.general > 0){
      barras.push({key: 'general', nombre: '', limit: bucket.general, spent: spent});
    } else {
      catGroups.forEach(g=>{
        if(bucket[g.id] > 0) barras.push({key: g.id, nombre: g.name, limit: bucket[g.id], spent: monthNetTotalForGroup(g.id)});
      });
    }
  }
  box.innerHTML = '';
  barras.forEach(b=>{
    const pct = b.spent / b.limit * 100;
    const clamped = Math.min(pct, 100);
    let state = '';
    if(pct >= 100) state = 'over';
    else if(pct >= 80) state = 'warn';
    const el = document.createElement('div');
    el.className = 'cd-budget-bar show clickable ' + state;
    const quien = b.nombre ? ' ' + b.nombre : '';
    if(mtBudgetRemaining.has(b.key)){
      const resto = b.limit - b.spent;
      const txt = resto >= 0
        ? '💵' + (b.nombre ? ' ' + b.nombre + ':' : '') + ' Puedes gastar S/ ' + fmt(resto) + ' más este mes'
        : '⚠️' + (b.nombre ? ' ' + b.nombre + ':' : '') + ' Te pasaste por S/ ' + fmt(Math.abs(resto));
      el.innerHTML =
        '<div class="bb-label"><span class="bb-remaining">' + txt + '</span></div>' +
        '<div class="bb-track"><div class="bb-fill" style="width:' + clamped + '%"></div></div>';
    } else {
      const statusTxt = pct >= 100 ? 'Superado (' + Math.round(pct) + '%)' : Math.round(pct) + '%';
      el.innerHTML =
        '<div class="bb-label"><span>Presupuesto' + quien + ': S/ ' + fmt(b.spent) + ' de S/ ' + fmt(b.limit) + '</span>' +
        '<span class="bb-status">' + statusTxt + '</span></div>' +
        '<div class="bb-track"><div class="bb-fill" style="width:' + clamped + '%"></div></div>';
    }
    el.addEventListener('click', ()=>{
      if(mtBudgetRemaining.has(b.key)) mtBudgetRemaining.delete(b.key);
      else mtBudgetRemaining.add(b.key);
      renderMtBudgetBar(spent);
    });
    box.appendChild(el);
  });
}
document.getElementById('mtBudgetBtn').addEventListener('click', ()=>{
  document.getElementById('mtBudgetPanel').classList.toggle('open');
});
document.getElementById('mtBudgetSave').addEventListener('click', ()=>{
  const v = parseFloat(document.getElementById('mtBudgetInput').value);
  setCurrentBudgetValue(v > 0 ? v : null);
  document.getElementById('mtBudgetPanel').classList.remove('open');
  renderMonthTotal();
});
document.getElementById('mtBudgetClear').addEventListener('click', ()=>{
  setCurrentBudgetValue(null);
  document.getElementById('mtBudgetInput').value = '';
  renderMonthTotal();
});

/* ----- Límite por rango de fechas (opcional) -----
   A diferencia del presupuesto general/por categoría (siempre mes calendario),
   este es un LÍMITE PUNTUAL entre dos fechas cualquiera, aunque crucen de un
   mes a otro (ej. ciclo de tarjeta: 25 de un mes al 12 del siguiente). Solo
   uno activo a la vez; se reemplaza/borra cuando ya no aplica. Cuenta el gasto
   real (sin productos). Además, el usuario puede EXCLUIR gastos puntuales del
   rango (ej. comida, un gasto fijo) para que no sumen a este límite: sus ids se
   guardan en `excluded` — y marcarlos ya guarda solo, sin tocar "Guardar"
   (ese botón es solo para las fechas y el monto máximo).
   `group` = el grupo activo cuando se creó (null = Predeterminado/todos). Si
   tiene grupo, solo cuenta los gastos de ESE grupo y la barrita de la pantalla
   principal se muestra únicamente en Predeterminado y en ese mismo grupo (no
   en los otros, donde no aplica).
   `cats` = filtro opcional por categoría: si tiene ids, SOLO cuentan los gastos
   de esas categorías (ej. un límite personal que no debe tocar "Ads"); vacío =
   cuentan todas. El grupo y las categorías también se guardan al toque. */
/* `blocks` = periodos cortos opcionales dentro del límite: [{to, amount}] con la
   fecha en que termina cada periodo y su monto. NO se guarda el último periodo:
   siempre llega hasta el final del rango y su monto es lo que falta para el total
   (amount menos la suma de los demás), así el reparto nunca descuadra. Cada
   periodo empieza el día siguiente al fin del anterior (el primero, en `from`).
   `carrySobra` y `carryExceso` (por defecto sí los dos, y se apagan por separado):
   lo que sobra de un periodo YA CERRADO se suma al siguiente, y lo que te pasaste
   se le resta. (Antes había un solo `carry` que controlaba ambos; al cargar se
   migra a los dos con el mismo valor.) */
let rangeGoal = null; // {from, to, amount, excluded:[ids], group:id|null, cats:[catIds], blocks:[{to,amount}], carrySobra:bool, carryExceso:bool} | null
// La barrita del límite en la pantalla principal se puede ocultar (con el ojo de
// la propia barrita o desde ⚙️ Ajustes) para que no ocupe espacio. Oculta, queda
// solo una línea chiquita con el ojo tachado para volver a prenderla.
let rangeBarHidden = false;
function loadRangeBarHidden(){
  try{ rangeBarHidden = localStorage.getItem(RANGE_BAR_HIDDEN_KEY) === '1'; }
  catch(e){ rangeBarHidden = false; }
}
function saveRangeBarHidden(){
  try{
    if(rangeBarHidden) localStorage.setItem(RANGE_BAR_HIDDEN_KEY, '1');
    else localStorage.removeItem(RANGE_BAR_HIDDEN_KEY);
  }catch(e){}
}
function toggleRangeBarHidden(){
  rangeBarHidden = !rangeBarHidden;
  saveRangeBarHidden();
  renderRangeBarToggle();
  renderRangeGoalBars();
  renderRgViewSwitches();
}
// Interruptor del cajón de ⚙️ Ajustes (hace lo mismo que el ojo de la barrita).
function renderRangeBarToggle(){
  const b = document.getElementById('rangeBarToggle');
  if(!b) return;
  b.textContent = rangeBarHidden ? '🙈 Oculto' : '👁 Visible';
  b.classList.toggle('on', !rangeBarHidden);
}
let rgDraftExcluded = new Set(); // borrador de ids excluidos mientras se edita la página
let rgDraftGroup = null;         // grupo elegido en la página (borrador)
let rgDraftCats = new Set();     // categorías elegidas en la página (vacío = todas)
let rgDraftBlocks = [];          // periodos cortos [{to:'YYYY-MM-DD', amount}] (todos menos el último)
let rgDraftCarrySobra = true;    // ¿lo que SOBRA de un periodo pasa al siguiente?
let rgDraftCarryExceso = true;   // ¿lo que te PASAS en un periodo se le resta al siguiente?
function loadRangeGoal(){
  try{ rangeGoal = JSON.parse(localStorage.getItem(RANGE_GOAL_KEY)) || null; }
  catch(e){ rangeGoal = null; }
  if(rangeGoal && !Array.isArray(rangeGoal.excluded)) rangeGoal.excluded = [];
  if(rangeGoal && !Array.isArray(rangeGoal.cats)) rangeGoal.cats = [];
  if(rangeGoal && !Array.isArray(rangeGoal.blocks)) rangeGoal.blocks = [];
  if(rangeGoal){
    // Migración: el `carry` único de antes pasa a los dos interruptores nuevos.
    if(rangeGoal.carrySobra === undefined) rangeGoal.carrySobra = rangeGoal.carry !== false;
    if(rangeGoal.carryExceso === undefined) rangeGoal.carryExceso = rangeGoal.carry !== false;
    delete rangeGoal.carry;
  }
}
function saveRangeGoal(){
  try{
    if(rangeGoal) localStorage.setItem(RANGE_GOAL_KEY, JSON.stringify(rangeGoal));
    else localStorage.removeItem(RANGE_GOAL_KEY);
  }catch(e){}
  syncContext('metaRango');
}
// Gastos reales (sin productos) dentro de una ventana de fechas, del más nuevo
// al más viejo. Sirve tanto para el cálculo del total como para la lista editable.
function rangeExpensesInWindow(fromStr, toStr, groupId, cats){
  if(!fromStr || !toStr) return [];
  const from = new Date(fromStr + 'T00:00:00');
  const to = new Date(toStr + 'T23:59:59');
  const soloCats = Array.isArray(cats) && cats.length ? cats : null;
  return expenses
    .filter(e=>{
      if(isStockMovement(e)) return false;
      if(groupId && !expenseInGroup(e, groupId)) return false;
      if(soloCats && soloCats.indexOf(e.category) === -1) return false;
      const d = new Date(e.date);
      return d >= from && d <= to;
    })
    .sort((a,b)=> new Date(b.date) - new Date(a.date));
}
// Alcance que se está editando en la página. Arranca del límite guardado (o del
// grupo activo si todavía no existe) y es lo que leen la lista y el botón Guardar.
function rgEffectiveGroup(){ return rgDraftGroup; }
function rgEffectiveCats(){ return Array.from(rgDraftCats); }
function rgGroupName(gid){
  if(!gid) return 'Todos';
  const g = catGroups.find(x=>x.id === gid);
  return g ? g.name : 'grupo';
}
// Texto corto del alcance del límite guardado: "Personal", "Personal · Comida",
// "Personal · 2 categorías"... o '' si cuenta absolutamente todo.
function rgScopeLabel(){
  if(!rangeGoal) return '';
  const parts = [];
  if(rangeGoal.group) parts.push(rgGroupName(rangeGoal.group));
  const cats = rangeGoal.cats || [];
  if(cats.length === 1) parts.push(ctxCatName(cats[0]));
  else if(cats.length > 1) parts.push(cats.length + ' categorías');
  return parts.join(' · ');
}
// Chips de grupo y de categorías. Tocarlos guarda al toque si el límite ya
// existe; si todavía no, quedan de borrador y se guardan al crearlo.
function renderRgFilters(){
  const gBox = document.getElementById('rgGroupOpts');
  const cBox = document.getElementById('rgCatOpts');
  if(!gBox || !cBox) return;
  let gh = '<div class="gt-opt' + (!rgDraftGroup ? ' selected' : '') + '" data-g="">Todos</div>';
  catGroups.forEach(g=>{
    gh += '<div class="gt-opt' + (rgDraftGroup === g.id ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  gBox.innerHTML = gh;
  gBox.querySelectorAll('.gt-opt').forEach(el=>{
    el.addEventListener('click', ()=>{
      rgDraftGroup = el.getAttribute('data-g') || null;
      persistRgScope();
      renderRgFilters();
      renderRgExpList();
    });
  });
  let ch = '<div class="gt-opt' + (rgDraftCats.size === 0 ? ' selected' : '') + '" data-c="">Todas</div>';
  allCategories().forEach(c=>{
    ch += '<div class="gt-opt' + (rgDraftCats.has(c.id) ? ' selected' : '') + '" data-c="' + c.id + '">' + c.icon + ' ' + c.name + '</div>';
  });
  cBox.innerHTML = ch;
  cBox.querySelectorAll('.gt-opt').forEach(el=>{
    el.addEventListener('click', ()=>{
      const id = el.getAttribute('data-c');
      if(!id) rgDraftCats = new Set();              // "Todas" limpia el filtro
      else if(rgDraftCats.has(id)) rgDraftCats.delete(id);
      else rgDraftCats.add(id);
      persistRgScope();
      renderRgFilters();
      renderRgExpList();
    });
  });
}
// Guarda al toque el grupo y las categorías (solo si el límite ya existe) y
// descarta los excluidos que ya quedaron fuera del nuevo alcance.
function persistRgScope(){
  if(!rangeGoal) return;
  rangeGoal.group = rgDraftGroup;
  rangeGoal.cats = rgEffectiveCats();
  const ids = rangeExpensesInWindow(rangeGoal.from, rangeGoal.to, rangeGoal.group, rangeGoal.cats).map(e=>e.id);
  rangeGoal.excluded = (rangeGoal.excluded || []).filter(id=> ids.indexOf(id) !== -1);
  saveRangeGoal();
  renderRangeGoalBars();
}
function rangeGoalSpent(){
  if(!rangeGoal) return 0;
  const excluded = rangeGoal.excluded || [];
  return rangeExpensesInWindow(rangeGoal.from, rangeGoal.to, rangeGoal.group || null, rangeGoal.cats)
    .filter(e=> excluded.indexOf(e.id) === -1)
    .reduce((s,e)=> s + e.amount, 0);
}
// Vuelca el límite guardado a los campos del formulario. Se llama solo al abrir
// la página o tras Guardar/Quitar: NUNCA al marcar un gasto, para no pisar lo
// que el usuario esté escribiendo en las fechas o el monto.
function renderRangeGoal(){
  if(!document.getElementById('rangeGoalTease')) return;
  document.getElementById('rgFrom').value = rangeGoal ? rangeGoal.from : '';
  document.getElementById('rgTo').value = rangeGoal ? rangeGoal.to : '';
  document.getElementById('rgAmount').value = rangeGoal ? rangeGoal.amount : '';
  renderRgFilters();
  renderRgBlocks();
  renderRgExpList();
  renderRangeGoalBars();
}
// Solo los textos/barras (tease, barra de la página y espejo de la principal).
function renderRangeGoalBars(){
  const tease = document.getElementById('rangeGoalTease');
  const bar = document.getElementById('rangeGoalBar');
  const mtBar = document.getElementById('mtRangeGoalBar');
  const slot = document.getElementById('rgHiddenSlot');
  if(slot) slot.style.display = rangeBarHidden ? 'flex' : 'none';
  if(!tease) return;
  if(!rangeGoal){
    const destino = activeGroup ? rgGroupName(activeGroup) : null;
    tease.textContent = 'Pon un límite de gasto para un rango puntual (ej. tu ciclo de tarjeta, aunque cruce de un mes a otro).' +
      (destino ? ' Se aplicará a "' + destino + '" porque es el grupo que tienes activo, pero lo puedes cambiar abajo.' : '');
    if(bar){ bar.className = 'cd-budget-bar'; bar.innerHTML = ''; }
    if(mtBar){
      if(rangeBarHidden){ ocultarBarraRango(mtBar); return; }
      mtBar.style.display = 'block';
      mtBar.className = 'cd-budget-bar mt-range-bar show';
      mtBar.innerHTML = '<div class="bb-label"><span>📅 Límite por rango de fechas</span>' +
        '<span class="bb-status">✎ Configurar</span></div>';
    }
    return;
  }
  const spent = rangeGoalSpent();
  const fromLbl = new Date(rangeGoal.from + 'T12:00:00').toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
  const toLbl = new Date(rangeGoal.to + 'T12:00:00').toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
  const scope = rgScopeLabel();
  const gName = scope || null;
  tease.textContent = 'Del ' + fromLbl + ' al ' + toLbl +
    ': S/ ' + fmt(spent) + ' de S/ ' + fmt(rangeGoal.amount) +
    (scope ? ' · solo cuenta ' + scope : '');
  if(bar){
    const pct = Math.min(spent / rangeGoal.amount * 100, 100);
    const over = spent > rangeGoal.amount;
    let state = ''; if(over) state = 'over'; else if(pct >= 80) state = 'warn';
    const statusTxt = over ? 'Superado (S/ ' + fmt(spent - rangeGoal.amount) + ' de más)' : Math.round(pct) + '%';
    bar.className = 'cd-budget-bar show ' + state;
    bar.innerHTML =
      '<div class="bb-label"><span>S/ ' + fmt(spent) + ' de S/ ' + fmt(rangeGoal.amount) + '</span>' +
      '<span class="bb-status">' + statusTxt + '</span></div>' +
      '<div class="bb-track"><div class="bb-fill" style="width:' + pct + '%"></div></div>';
  }
  // Espejo bajo el total del mes: no depende del mes que se esté viendo (viewYear/
  // viewMonth), siempre muestra el MISMO límite de rango sin importar a qué mes navegue.
  if(mtBar){
    // Si el límite es de un grupo, solo se muestra en Predeterminado y en ESE
    // grupo — en los demás no aplica y solo confundiría.
    const aplica = !rangeGoal.group || !activeGroup || activeGroup === rangeGoal.group;
    if(!aplica){
      mtBar.style.display = 'none';
      mtBar.innerHTML = '';
    } else if(rangeBarHidden){
      ocultarBarraRango(mtBar);
    } else {
      const pct = Math.min(spent / rangeGoal.amount * 100, 100);
      const over = spent > rangeGoal.amount;
      let state = ''; if(over) state = 'over'; else if(pct >= 80) state = 'warn';
      const statusTxt = over ? 'Superado (S/ ' + fmt(spent - rangeGoal.amount) + ' de más)' : Math.round(pct) + '%';
      mtBar.style.display = 'block';
      mtBar.className = 'cd-budget-bar mt-range-bar show ' + state;
      // Solo los botones de la barrita (👁 ⇄ ✎, ver "Botones en la barrita" en ⚙️) hacen
      // algo al tocarlos; el resto no, así un toque sin querer ya no cambia nada.
      const resto = rangeGoal.amount - spent;
      const diasQuedan = diasHastaFin(rangeGoal.to);
      let izq;
      const todosPer = rgPeriods(rangeGoal);
      // El tramo que corre hoy; si el rango aún no empezó, el primero (así también se ve por tramos).
      const periodoAct = todosPer.find(p=> p.estado === 'en curso') || todosPer.find(p=> p.estado === 'pendiente') || null;
      // Con periodos cortos, de entrada la pantalla principal muestra SOLO el
      // periodo en el que estás (hoy es 17 → "16 al 20"); el botón ⇄ cambia a ver
      // el rango completo. Cuánto sobró o te pasaste en cada periodo está en ✎.
      const verPeriodo = !!periodoAct && rgMirrorView === 'periodo';
      const dia2 = s => new Date(s + 'T12:00:00').toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
      let pctMostrado = pct, estadoMostrado = state, statusMostrado = statusTxt;
      let antTxt = '';
      if(verPeriodo){
        const pasado = periodoAct.gastado > periodoAct.permitido;
        pctMostrado = periodoAct.permitido > 0 ? Math.min(periodoAct.gastado / periodoAct.permitido * 100, 100)
          : (periodoAct.gastado > 0 ? 100 : 0);
        estadoMostrado = pasado ? 'over' : (pctMostrado >= 80 ? 'warn' : '');
        statusMostrado = pasado ? 'Superado (S/ ' + fmt(periodoAct.gastado - periodoAct.permitido) + ' de más)' : Math.round(pctMostrado) + '%';
        if(Math.abs(periodoAct.arrastre) > 0.005){
          antTxt = ' (' + (periodoAct.arrastre > 0 ? '+' : '−') + 'S/ ' + fmt(Math.abs(periodoAct.arrastre)) + ' del anterior)';
        }
      }
      if(verPeriodo){
        // Solo el periodo en el que estás: hasta qué día y, según el interruptor,
        // cuánto te queda o cuánto llevas gastado de ese tramo.
        const cuando = periodoAct.estado === 'pendiente' ? 'Del ' + rgDayLabel(periodoAct.from) + ' al ' + rgDayLabel(periodoAct.to) : 'Hasta el ' + rgDayLabel(periodoAct.to);
        if(!rgMirrorShowRemaining){
          izq = '📅 ' + cuando + ': S/ ' + fmt(periodoAct.gastado) + ' de S/ ' + fmt(periodoAct.permitido) + antTxt;
        } else {
          izq = periodoAct.resto >= 0
            ? '💵 ' + cuando + ': te quedan S/ ' + fmt(periodoAct.resto) + ' de S/ ' + fmt(periodoAct.permitido) + antTxt
            : '⚠️ ' + cuando + ': te pasaste S/ ' + fmt(Math.abs(periodoAct.resto)) + ' (límite S/ ' + fmt(periodoAct.permitido) + ')' + antTxt;
        }
      } else if(rgMirrorShowRemaining && diasQuedan === 0){
        // Rango ya vencido: decir que terminó, para que no parezca plata todavía disponible.
        izq = resto >= 0
          ? '🏁 Terminó el ' + toLbl + ': te sobraron S/ ' + fmt(resto) + ' de S/ ' + fmt(rangeGoal.amount)
          : '🏁 Terminó el ' + toLbl + ': te pasaste S/ ' + fmt(Math.abs(resto)) + ' (límite S/ ' + fmt(rangeGoal.amount) + ')';
      } else if(rgMirrorShowRemaining){
        izq = resto >= 0
          ? '💵 Te quedan S/ ' + fmt(resto) + (diasQuedan > 0 ? ' · S/ ' + fmt(resto / diasQuedan) + '/día' : '')
          : '⚠️ Te pasaste S/ ' + fmt(Math.abs(resto));
      } else {
        izq = '📅 ' + fromLbl + '–' + toLbl + (gName ? ' · ' + gName : '') +
              ': S/ ' + fmt(spent) + ' de S/ ' + fmt(rangeGoal.amount);
      }
      mtBar.className = 'cd-budget-bar mt-range-bar show ' + estadoMostrado;
      mtBar.innerHTML =
        '<div class="bb-label"><span class="bb-left">' + izq + '</span>' +
        '<span class="bb-status">' + statusMostrado + '</span>' + botonesBarraHtml(!!periodoAct) + '</div>' +
        '<div class="bb-track"><div class="bb-fill" style="width:' + pctMostrado + '%"></div></div>';
      enlazarBotonesBarra(mtBar);
    }
  }
}
// Días que faltan (contando hoy) hasta la fecha final del límite.
function diasHastaFin(toStr){
  if(!toStr) return 0;
  const fin = new Date(toStr + 'T23:59:59');
  const hoy = new Date();
  if(fin < hoy) return 0;
  return Math.max(1, Math.ceil((fin - hoy) / 86400000));
}
// Botones de la barrita (👁 ocultar/mostrar, ⇄ periodo/rango, ✎ editar). El resto de
// la barrita no hace nada al tocarla (evita toques sin querer); si no hay lápiz,
// tocar la barrita abre la edición para que siempre haya forma de entrar.
let rgButtons = {eye: true, view: false, edit: true};
function loadRangeButtons(){
  rgButtons = {eye: true, view: false, edit: true};
  try{
    const v = JSON.parse(localStorage.getItem(RANGE_BUTTONS_KEY));
    if(v && typeof v === 'object'){
      ['eye','view','edit'].forEach(k=>{ if(typeof v[k] === 'boolean') rgButtons[k] = v[k]; });
    }
  }catch(e){}
}
function saveRangeButtons(){
  try{ localStorage.setItem(RANGE_BUTTONS_KEY, JSON.stringify(rgButtons)); }catch(e){}
}
function botonesBarraHtml(hayPeriodos){
  let h = '';
  if(rgButtons.view && hayPeriodos){
    h += '<button type="button" class="bb-btn bb-view" aria-label="Cambiar entre el periodo actual y el rango completo" title="' +
      (rgMirrorView === 'periodo' ? 'Ver el rango completo' : 'Ver solo el periodo actual') + '">⇄</button>';
  }
  if(rgButtons.eye) h += '<button type="button" class="bb-btn bb-eye" aria-label="Ocultar el límite" title="Ocultar el límite">👁</button>';
  if(rgButtons.edit) h += '<button type="button" class="bb-btn bb-pencil" aria-label="Editar el límite" title="Editar el límite">✎</button>';
  return h ? '<span class="bb-btns">' + h + '</span>' : '';
}
function enlazarBotonesBarra(cont){
  const on = (sel, fn)=>{
    const b = cont.querySelector(sel);
    if(b) b.addEventListener('click', e=>{ e.stopPropagation(); fn(); });
  };
  on('.bb-eye', toggleRangeBarHidden);
  on('.bb-pencil', openRangeGoalPage);
  on('.bb-view', ()=>{
    rgMirrorView = rgMirrorView === 'periodo' ? 'rango' : 'periodo';
    saveRangeView();
    renderRangeGoalBars();
    renderRgViewSwitches();
  });
}
function renderRangeButtonChecks(){
  [['rbEye','eye'],['rbView','view'],['rbEdit','edit']].forEach(([id,k])=>{
    const el = document.getElementById(id);
    if(el) el.checked = !!rgButtons[k];
  });
}
// Tocar la barrita en sí: solo abre la edición si no hay lápiz (o si aún no hay límite).
document.getElementById('mtRangeGoalBar').addEventListener('click', ()=>{
  if(!rangeGoal || !rgButtons.edit) openRangeGoalPage();
});
[['rbEye','eye'],['rbView','view'],['rbEdit','edit']].forEach(([id,k])=>{
  document.getElementById(id).addEventListener('change', e=>{
    rgButtons[k] = !!e.target.checked;
    saveRangeButtons();
    renderRangeGoalBars();
  });
});
// "Ajustes adicionales" de la pantalla del límite: plegable, abierto por defecto.
let rgAdvOpen = true;
function loadRangeAdvOpen(){
  try{ rgAdvOpen = localStorage.getItem(RANGE_ADV_OPEN_KEY) !== '0'; }catch(e){ rgAdvOpen = true; }
}
function renderRgAdv(){
  const body = document.getElementById('rgAdvBody');
  if(!body) return;
  body.classList.toggle('closed', !rgAdvOpen);
  document.getElementById('rgAdvArrow').textContent = rgAdvOpen ? '▾' : '▸';
  document.getElementById('rgAdvHead').setAttribute('aria-expanded', rgAdvOpen ? 'true' : 'false');
}
document.getElementById('rgAdvHead').addEventListener('click', ()=>{
  rgAdvOpen = !rgAdvOpen;
  try{
    if(rgAdvOpen) localStorage.removeItem(RANGE_ADV_OPEN_KEY); else localStorage.setItem(RANGE_ADV_OPEN_KEY, '0');
  }catch(e){}
  renderRgAdv();
});
// "Mostrar cuánto me queda" (en vez de "gastado de total"): ahora es un
// interruptor dentro de la pantalla del límite y se guarda.
let rgMirrorShowRemaining = true;
function loadRangeRemaining(){
  try{ rgMirrorShowRemaining = localStorage.getItem(RANGE_REMAINING_KEY) !== '0'; } // sin clave = prendido
  catch(e){ rgMirrorShowRemaining = true; }
}
function saveRangeRemaining(){
  try{
    if(rgMirrorShowRemaining) localStorage.removeItem(RANGE_REMAINING_KEY);
    else localStorage.setItem(RANGE_REMAINING_KEY, '0');
  }catch(e){}
}
// "Ver solo el periodo actual" (con periodos cortos; si no, ver el rango completo).
let rgMirrorView = 'periodo'; // 'periodo' | 'rango'
function loadRangeView(){
  try{ rgMirrorView = localStorage.getItem(RANGE_VIEW_KEY) === 'rango' ? 'rango' : 'periodo'; }
  catch(e){ rgMirrorView = 'periodo'; }
}
function saveRangeView(){
  try{
    if(rgMirrorView === 'rango') localStorage.setItem(RANGE_VIEW_KEY, 'rango');
    else localStorage.removeItem(RANGE_VIEW_KEY);
  }catch(e){}
}
// Interruptores "Cómo se ve en la pantalla principal" (dentro de ✎). Guardan al instante.
function renderRgViewSwitches(){
  const set = (id, on)=>{
    const b = document.getElementById(id);
    if(!b) return;
    b.textContent = on ? 'Sí' : 'No';
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  set('rgSwShowBar', !rangeBarHidden);
  set('rgSwPeriodo', rgMirrorView === 'periodo');
  set('rgSwRemaining', rgMirrorShowRemaining);
  const rowP = document.getElementById('rgSwPeriodoRow');
  if(rowP){
    const hayPeriodos = rgPeriods(rangeGoal).length > 0 || rgDraftBlocks.length > 0;
    rowP.style.display = hayPeriodos ? '' : 'none';
  }
}
// Oculta: la barrita desaparece del todo de la parte de arriba (que es de lo
// que se trata, ganar espacio). Para volver a prenderla queda el botoncito 🙈
// de más abajo, debajo del gráfico de "Comparar meses".
function ocultarBarraRango(mtBar){
  mtBar.style.display = 'none';
  mtBar.innerHTML = '';
}
// Lista editable de gastos dentro del rango que se está configurando (lee las
// fechas de los inputs, no del rangeGoal guardado, para que se actualice en vivo
// al cambiar fechas). Cada gasto tiene un check: marcado = cuenta al límite,
// desmarcado = excluido. Muestra abajo el subtotal de lo que sí cuenta.
function renderRgExpList(){
  const block = document.getElementById('rgExpBlock');
  const listEl = document.getElementById('rgExpList');
  if(!block || !listEl) return;
  const from = document.getElementById('rgFrom').value;
  const to = document.getElementById('rgTo').value;
  const valid = from && to && new Date(from + 'T00:00:00') <= new Date(to + 'T00:00:00');
  if(!valid){ block.style.display = 'none'; listEl.innerHTML = ''; return; }
  const list = rangeExpensesInWindow(from, to, rgEffectiveGroup(), rgEffectiveCats());
  block.style.display = 'block';
  if(list.length === 0){
    listEl.innerHTML = '<div class="rg-exp-empty">No hay gastos en este rango todavía.</div>';
    return;
  }
  // Lógica invertida a propósito: MARCAR una fila la EXCLUYE (no cuenta). Como
  // casi todo suele contar, es menos trabajo marcar solo lo poco que no debe sumar.
  let included = 0;
  const rows = list.map(e=>{
    const excluded = rgDraftExcluded.has(e.id);
    if(!excluded) included += e.amount;
    const cat = catById(e.category) || {icon:'🗂️', name:'Otros'};
    const dateStr = new Date(e.date).toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
    return '<label class="rg-exp-item' + (excluded ? ' off' : '') + '">' +
      '<input type="checkbox" class="rg-exp-check" data-id="' + e.id + '"' + (excluded ? ' checked' : '') + '>' +
      '<span class="rg-exp-icon">' + cat.icon + '</span>' +
      '<span class="rg-exp-info"><span class="rg-exp-cat">' + cat.name + '</span>' +
      (e.note ? '<span class="rg-exp-note">' + e.note + '</span>' : '') + '</span>' +
      '<span class="rg-exp-right"><span class="rg-exp-amt">S/ ' + fmt(e.amount) + '</span>' +
      '<span class="rg-exp-date">' + dateStr + '</span></span></label>';
  }).join('');
  const excludedCount = list.filter(e=> rgDraftExcluded.has(e.id)).length;
  const subtotal = '<div class="rg-exp-subtotal">Cuentan: <b>S/ ' + fmt(included) + '</b>' +
    (excludedCount > 0 ? ' <span class="rg-exp-excnt">(' + excludedCount + ' marcados fuera)</span>' : '') + '</div>';
  // "Empezar en cero": deja fuera de una vez todo lo que ya está anotado (p. ej.
  // lo de hoy que ya entraba en el límite anterior). Lo nuevo sí suma.
  const todosFuera = excludedCount === list.length;
  const botonCero = '<button type="button" class="cd-budget-btn rg-zero-btn">' +
    (todosFuera ? 'Volver a contar todo' : 'Empezar en S/ 0: no contar lo ya anotado') + '</button>';
  listEl.innerHTML = botonCero + rows + subtotal;
  listEl.querySelector('.rg-zero-btn').addEventListener('click', ()=>{
    list.forEach(e=>{ if(todosFuera) rgDraftExcluded.delete(e.id); else rgDraftExcluded.add(e.id); });
    persistRgExcluded();
    renderRgExpList();
    renderRgBlockStats();
  });
  listEl.querySelectorAll('.rg-exp-check').forEach(chk=>{
    chk.addEventListener('change', ()=>{
      const id = chk.getAttribute('data-id');
      if(chk.checked) rgDraftExcluded.add(id); else rgDraftExcluded.delete(id);
      persistRgExcluded(); // marcar ya guarda: "Guardar" es solo para fechas y monto
      renderRgExpList();
    });
  });
}
// Guarda al toque los gastos marcados fuera, sin esperar al botón "Guardar".
// Solo aplica si YA hay un límite guardado (si todavía no existe, el borrador
// se guarda junto con las fechas y el monto al crearlo). Se limita a los ids
// que caen dentro de la ventana YA guardada, para no mezclar con fechas que el
// usuario esté editando pero aún no haya guardado.
function persistRgExcluded(){
  if(!rangeGoal) return;
  const idsGuardados = rangeExpensesInWindow(rangeGoal.from, rangeGoal.to, rangeGoal.group || null, rangeGoal.cats).map(e=>e.id);
  rangeGoal.excluded = idsGuardados.filter(id=> rgDraftExcluded.has(id));
  saveRangeGoal();
  renderRangeGoalBars(); // actualiza totales sin tocar lo que haya en los campos
}
/* ---------- Periodos cortos dentro del límite por rango ----------
   Ej: S/ 310 del 13 al 25 de nov, repartidos en S/ 60 hasta el 15, S/ 120 del
   16 al 20 y S/ 130 del 21 al 25. Cada periodo muestra cuánto llevas, cuánto te
   queda y, si activaste "lo que sobre pasa al siguiente", el arrastre del anterior
   (verde si sobró, rojo si te pasaste). El arrastre solo sale de periodos YA
   CERRADOS: mientras uno sigue en curso, el siguiente muestra su monto base. */
function dateStrLocal(d){
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function todayStr(){ return dateStrLocal(new Date()); }
function addDaysStr(str, n){
  const d = new Date(str + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return dateStrLocal(d);
}
function daysBetweenStr(a, b){
  return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
}
function rgDayLabel(str){
  return new Date(str + 'T12:00:00').toLocaleDateString('es-PE', {day:'numeric', month:'short'});
}
function rgFechaValida(s){
  return typeof s === 'string' && s.length === 10 && s.charAt(4) === '-' && s.charAt(7) === '-';
}
// Deja solo periodos válidos: fecha dentro del rango y ANTES del último día (el
// último periodo siempre existe y llega hasta el final), ordenados y sin repetir.
function rgCleanBlocks(blocks, from, to){
  const vistos = {};
  return (blocks || [])
    .map(b=> ({to: String((b && b.to) || ''), amount: Math.max(0, parseFloat(b && b.amount) || 0)}))
    .filter(b=> rgFechaValida(b.to) && b.to >= from && b.to < to)
    .sort((a, b)=> a.to < b.to ? -1 : (a.to > b.to ? 1 : 0))
    .filter(b=>{ if(vistos[b.to]) return false; vistos[b.to] = true; return true; });
}
// Qué arrastres están activos: "sobra" (lo que sobra pasa al siguiente) y
// "exceso" (lo que te pasaste se resta al siguiente). Entiende el `carry` viejo.
function rgCarryFlags(goal){
  const viejo = goal.carry !== false;
  return {
    sobra: goal.carrySobra !== undefined ? goal.carrySobra !== false : viejo,
    exceso: goal.carryExceso !== undefined ? goal.carryExceso !== false : viejo
  };
}
// Lista completa de periodos de un límite (vacía si no tiene periodos), con lo
// gastado, lo permitido (monto base + arrastre) y lo que resta de cada uno.
function rgPeriods(goal){
  if(!goal || !goal.from || !goal.to) return [];
  const bl = rgCleanBlocks(goal.blocks, goal.from, goal.to);
  if(!bl.length) return [];
  const hoy = todayStr();
  const excluded = goal.excluded || [];
  const fl = rgCarryFlags(goal);
  let inicio = goal.from, repartido = 0;
  const per = bl.map(b=>{
    const p = {from: inicio, to: b.to, base: b.amount, ultimo: false};
    inicio = addDaysStr(b.to, 1);
    repartido += b.amount;
    return p;
  });
  per.push({from: inicio, to: goal.to, base: Math.max(0, (goal.amount || 0) - repartido), ultimo: true});
  let carryIn = 0;
  per.forEach(p=>{
    p.estado = hoy < p.from ? 'pendiente' : (hoy > p.to ? 'cerrado' : 'en curso');
    // Cada signo se aplica por separado: lo que sobró (+) y lo que te pasaste (−).
    p.arrastre = carryIn > 0 ? (fl.sobra ? carryIn : 0) : (fl.exceso ? carryIn : 0);
    p.permitido = p.base + p.arrastre;
    p.gastado = rangeExpensesInWindow(p.from, p.to, goal.group || null, goal.cats)
      .filter(e=> excluded.indexOf(e.id) === -1)
      .reduce((s, e)=> s + e.amount, 0);
    p.resto = p.permitido - p.gastado;
    carryIn = (p.estado === 'cerrado') ? p.resto : 0;
  });
  return per;
}
// Rango con el que se arman los periodos: el guardado, o el de los campos si
// todavía no hay límite guardado.
function rgEffRange(){
  if(rangeGoal) return {from: rangeGoal.from, to: rangeGoal.to, amount: rangeGoal.amount};
  const from = document.getElementById('rgFrom').value;
  const to = document.getElementById('rgTo').value;
  if(!from || !to || from > to) return null;
  return {from: from, to: to, amount: parseFloat(document.getElementById('rgAmount').value) || 0};
}
function rgGoalForBlocks(){
  const eff = rgEffRange();
  if(!eff) return null;
  const base = rangeGoal || {excluded: Array.from(rgDraftExcluded), group: rgDraftGroup, cats: rgEffectiveCats()};
  return Object.assign({}, base, {from: eff.from, to: eff.to, amount: eff.amount, blocks: rgDraftBlocks,
    carrySobra: rgDraftCarrySobra, carryExceso: rgDraftCarryExceso});
}
// Guarda al toque (solo si el límite ya existe; si no, queda de borrador y se guarda al crearlo).
function persistRgBlocks(){
  if(!rangeGoal) return;
  const limpio = rgCleanBlocks(rgDraftBlocks, rangeGoal.from, rangeGoal.to);
  const fuera = rgDraftBlocks.length - limpio.length;
  rangeGoal.blocks = limpio;
  if(fuera > 0){
    rgDraftBlocks = limpio.map(b=> ({to: b.to, amount: b.amount}));
    showToast(fuera + (fuera === 1 ? ' periodo no era válido' : ' periodos no eran válidos') + ' y se quitó');
    renderRgBlocks();
  }
  rangeGoal.carrySobra = rgDraftCarrySobra;
  rangeGoal.carryExceso = rgDraftCarryExceso;
  delete rangeGoal.carry;
  saveRangeGoal();
  renderRangeGoalBars();
}
// Arma las filas de periodos (campos editables). Solo se llama al abrir, al
// agregar/quitar o al cambiar fechas: escribir un monto NO reconstruye la lista
// (si no, se perdería el foco al pasar de un campo a otro).
function renderRgBlocks(){
  const block = document.getElementById('rgBlocksBlock');
  const list = document.getElementById('rgBlocksList');
  if(!block || !list) return;
  const eff = rgEffRange();
  if(!eff){ block.style.display = 'none'; list.innerHTML = ''; return; }
  block.style.display = 'block';
  const antes = rgDraftBlocks.length;
  rgDraftBlocks = rgCleanBlocks(rgDraftBlocks, eff.from, eff.to);
  if(rgDraftBlocks.length < antes && block.dataset.shown === '1'){
    showToast('Un periodo quedó fuera de las fechas y se quitó');
    if(rangeGoal) persistRgBlocks();
  }
  block.dataset.shown = '1';
  list.innerHTML = '';
  if(rgDraftBlocks.length){
    rgDraftBlocks.forEach((b, i)=>{
      const row = document.createElement('div');
      row.className = 'rg-block';
      row.innerHTML =
        '<div class="rg-block-head"><span class="rg-block-label"></span>' +
        '<button type="button" class="fn-del" aria-label="Quitar este periodo">✕</button></div>' +
        '<div class="rg-block-fields">' +
          '<label>Hasta el<input type="date" class="date-input rg-b-to"></label>' +
          '<label>Monto (S/)<input type="number" class="rg-b-amt" inputmode="decimal" step="0.01" placeholder="0.00"></label>' +
        '</div>' +
        '<div class="rg-block-stat"></div>' +
        '<div class="ms-track"><div class="ms-fill"></div></div>';
      const toInp = row.querySelector('.rg-b-to');
      toInp.value = b.to;
      toInp.min = eff.from;
      toInp.max = addDaysStr(eff.to, -1);
      const amtInp = row.querySelector('.rg-b-amt');
      amtInp.value = b.amount;
      toInp.addEventListener('change', ()=>{
        const v = toInp.value;
        const otros = rgDraftBlocks.filter((x, j)=> j !== i).map(x=> x.to);
        if(!rgFechaValida(v) || v < eff.from || v >= eff.to || otros.indexOf(v) !== -1){
          toInp.value = rgDraftBlocks[i].to;
          if(v === eff.to) showToast('No hace falta: el último periodo ya llega solo hasta el ' + rgDayLabel(eff.to).replace(/\.$/, '') + '.');
          else showToast('Esa fecha no sirve: debe estar dentro del rango, antes del último día, y no repetirse');
          return;
        }
        rgDraftBlocks[i].to = v;
        const ordenado = rgDraftBlocks.slice().sort((x, y)=> x.to < y.to ? -1 : (x.to > y.to ? 1 : 0));
        const cambioOrden = ordenado.some((x, k)=> x !== rgDraftBlocks[k]);
        rgDraftBlocks = ordenado;
        persistRgBlocks();
        if(cambioOrden) renderRgBlocks(); else renderRgBlockStats();
      });
      amtInp.addEventListener('input', ()=>{
        rgDraftBlocks[i].amount = Math.max(0, parseFloat(amtInp.value) || 0);
        persistRgBlocks();
        renderRgBlockStats();
      });
      amtInp.addEventListener('change', ()=>{
        const v = Math.max(0, parseFloat(amtInp.value) || 0);
        rgDraftBlocks[i].amount = v;
        amtInp.value = v;
        persistRgBlocks();
        renderRgBlockStats();
      });
      row.querySelector('.fn-del').addEventListener('click', ()=>{
        rgDraftBlocks.splice(i, 1);
        persistRgBlocks();
        renderRgBlocks();
      });
      list.appendChild(row);
    });
    const last = document.createElement('div');
    last.className = 'rg-block rg-block-last';
    last.innerHTML =
      '<div class="rg-block-head"><span class="rg-block-label"></span></div>' +
      '<div class="rg-block-auto"></div>' +
      '<div class="rg-block-hint" style="font-size:12px;opacity:.7;margin:2px 0 4px">Este se arma solo con lo que queda hasta el ' + rgDayLabel(eff.to).replace(/\.$/, '') + '; no hace falta agregarlo.</div>' +
      '<div class="rg-block-stat"></div>' +
      '<div class="ms-track"><div class="ms-fill"></div></div>';
    list.appendChild(last);
  }
  renderRgBlockStats();
}
// Solo los textos, barras y el resumen de cada periodo (no toca los campos).
function renderRgBlockStats(){
  const list = document.getElementById('rgBlocksList');
  if(!list) return;
  const carryBtn = document.getElementById('rgCarryBtn');
  const carryExcBtn = document.getElementById('rgCarryExcBtn');
  const addBtn = document.getElementById('rgBlockAdd');
  const sum = document.getElementById('rgBlocksSummary');
  const hay = rgDraftBlocks.length > 0;
  if(addBtn) addBtn.textContent = hay ? '+ Agregar periodo' : '+ Dividir en periodos';
  renderRgViewSwitches();
  if(carryBtn){
    carryBtn.style.display = hay ? '' : 'none';
    carryBtn.textContent = '↪ Lo que sobre pasa al siguiente: ' + (rgDraftCarrySobra ? 'sí' : 'no');
    carryBtn.classList.toggle('on', rgDraftCarrySobra);
  }
  if(carryExcBtn){
    carryExcBtn.style.display = hay ? '' : 'none';
    carryExcBtn.textContent = '↩ Lo que me pase se resta al siguiente: ' + (rgDraftCarryExceso ? 'sí' : 'no');
    carryExcBtn.classList.toggle('on', rgDraftCarryExceso);
  }
  const goal = rgGoalForBlocks();
  if(sum){ sum.className = 'rg-exp-hint'; sum.textContent = ''; }
  if(!hay || !goal) return;
  const per = rgPeriods(goal);
  const rows = list.querySelectorAll('.rg-block');
  const fl = rgCarryFlags(goal);
  per.forEach((p, i)=>{
    const row = rows[i];
    if(!row) return;
    const icono = p.estado === 'cerrado' ? '✅' : (p.estado === 'en curso' ? '▶️' : '⏳');
    row.querySelector('.rg-block-label').textContent = icono + ' Periodo ' + (i + 1) + ' · ' +
      rgDayLabel(p.from) + ' al ' + rgDayLabel(p.to) + (p.ultimo ? ' (lo que queda)' : '');
    row.classList.toggle('actual', p.estado === 'en curso');
    if(p.ultimo){
      row.querySelector('.rg-block-auto').textContent = 'Monto: S/ ' + fmt(p.base) + ' (se calcula solo)';
    }
    let html = '';
    if(Math.abs(p.arrastre) > 0.005){
      html += '<span class="rg-chip ' + (p.arrastre > 0 ? 'pos' : 'neg') + '">' +
        (p.arrastre > 0 ? '+' : '−') + 'S/ ' + fmt(Math.abs(p.arrastre)) + ' del periodo anterior</span> ';
    }
    if(p.estado === 'pendiente'){
      html += 'Disponible S/ ' + fmt(p.permitido) +
        (i > 0 && (fl.sobra || fl.exceso)
          ? (fl.sobra && fl.exceso ? ' ± lo que sobre o te pases en el anterior'
            : (fl.sobra ? ' + lo que sobre del anterior' : ' − lo que te pases del anterior'))
          : '');
    } else if(p.estado === 'en curso'){
      html += 'Llevas S/ ' + fmt(p.gastado) + ' de S/ ' + fmt(p.permitido) + ' · ' +
        (p.resto >= 0 ? 'quedan S/ ' + fmt(p.resto) : 'te pasaste S/ ' + fmt(Math.abs(p.resto)));
    } else {
      html += 'Gastaste S/ ' + fmt(p.gastado) + ' de S/ ' + fmt(p.permitido) + ' · ';
      if(p.resto >= 0){
        html += (fl.sobra && !p.ultimo) ? 'pasan S/ ' + fmt(p.resto) + ' al siguiente' : 'sobraron S/ ' + fmt(p.resto);
      } else {
        html += (fl.exceso && !p.ultimo) ? 'S/ ' + fmt(Math.abs(p.resto)) + ' menos para el siguiente' : 'te pasaste S/ ' + fmt(Math.abs(p.resto));
      }
    }
    row.querySelector('.rg-block-stat').innerHTML = html;
    const pct = p.permitido > 0 ? p.gastado / p.permitido * 100 : (p.gastado > 0 ? 100 : 0);
    const fill = row.querySelector('.ms-fill');
    fill.style.width = Math.min(pct, 100) + '%';
    fill.className = 'ms-fill' + (pct >= 100 ? ' over' : (pct >= 80 ? ' warn' : ''));
  });
  if(sum){
    const repartido = rgDraftBlocks.reduce((s, b)=> s + b.amount, 0);
    if(!(goal.amount > 0)){
      sum.textContent = 'Pon el monto máximo arriba para que el último periodo se calcule solo.';
    } else if(repartido > goal.amount + 0.005){
      sum.className = 'rg-exp-hint rg-warn';
      sum.textContent = '⚠️ Los periodos suman S/ ' + fmt(repartido) + ' y pasan tu monto máximo (S/ ' + fmt(goal.amount) +
        ') por S/ ' + fmt(repartido - goal.amount) + ': el último periodo queda en 0.';
    }
  }
}
// Agregar un periodo parte el ÚLTIMO en dos (por la mitad de sus días y de su
// monto), así el total sigue cuadrando y solo hay que ajustar fechas y montos.
document.getElementById('rgBlockAdd').addEventListener('click', ()=>{
  const eff = rgEffRange();
  if(!eff){ showToast('Primero pon las fechas del límite'); return; }
  const bl = rgCleanBlocks(rgDraftBlocks, eff.from, eff.to);
  const ultimoDesde = bl.length ? addDaysStr(bl[bl.length - 1].to, 1) : eff.from;
  const dias = daysBetweenStr(ultimoDesde, eff.to) + 1;
  if(dias < 2){ showToast('No hace falta: el último periodo ya llega solo hasta el ' + rgDayLabel(eff.to).replace(/\.$/, '') + '.'); return; }
  const mitad = Math.floor(dias / 2);
  const nuevoHasta = addDaysStr(ultimoDesde, mitad - 1);
  const repartido = bl.reduce((s, b)=> s + b.amount, 0);
  const baseUltimo = Math.max(0, eff.amount - repartido);
  rgDraftBlocks = bl.concat([{to: nuevoHasta, amount: Math.round(baseUltimo * mitad / dias)}]);
  persistRgBlocks();
  renderRgBlocks();
});
document.getElementById('rgCarryBtn').addEventListener('click', ()=>{
  rgDraftCarrySobra = !rgDraftCarrySobra;
  persistRgBlocks();
  renderRgBlockStats();
});
document.getElementById('rgCarryExcBtn').addEventListener('click', ()=>{
  rgDraftCarryExceso = !rgDraftCarryExceso;
  persistRgBlocks();
  renderRgBlockStats();
});
function openRangeGoalPage(){
  const page = document.getElementById('rangeGoalPage');
  // El borrador de excluidos arranca desde lo que ya estaba guardado.
  rgDraftExcluded = new Set(rangeGoal && rangeGoal.excluded ? rangeGoal.excluded : []);
  // El alcance arranca del límite guardado; si todavía no hay, del grupo activo.
  rgDraftGroup = rangeGoal ? (rangeGoal.group || null) : (activeGroup || null);
  rgDraftCats = new Set(rangeGoal && rangeGoal.cats ? rangeGoal.cats : []);
  rgDraftBlocks = rangeGoal && rangeGoal.blocks ? rangeGoal.blocks.map(b=> ({to: b.to, amount: b.amount})) : [];
  rgDraftCarrySobra = rangeGoal ? rangeGoal.carrySobra !== false : true;
  rgDraftCarryExceso = rangeGoal ? rangeGoal.carryExceso !== false : true;
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
  renderRangeGoal();
  renderRgViewSwitches();
}
function closeRangeGoalPage(){
  // Dispara el 'change' de un campo a medio editar y guarda lo que se ve.
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if(rangeGoal) persistRgBlocks();
  renderRangeGoalBars();
  const page = document.getElementById('rangeGoalPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
}
document.getElementById('rangeBarToggle').addEventListener('click', ()=>{ toggleRangeBarHidden(); });
// El 🙈 (barrita oculta): con el ojo activado la vuelve a mostrar; si no, abre la edición, donde se prende.
document.getElementById('rgHiddenBtn').addEventListener('click', ()=>{
  if(rgButtons.eye) toggleRangeBarHidden(); else openRangeGoalPage();
});
document.getElementById('rgSwShowBar').addEventListener('click', ()=>{ toggleRangeBarHidden(); });
document.getElementById('rgSwPeriodo').addEventListener('click', ()=>{
  rgMirrorView = rgMirrorView === 'periodo' ? 'rango' : 'periodo';
  saveRangeView();
  renderRangeGoalBars();
  renderRgViewSwitches();
});
document.getElementById('rgSwRemaining').addEventListener('click', ()=>{
  rgMirrorShowRemaining = !rgMirrorShowRemaining;
  saveRangeRemaining();
  renderRangeGoalBars();
  renderRgViewSwitches();
});
document.getElementById('rgBack').addEventListener('click', closeRangeGoalPage);
// Al cambiar las fechas, refresca la lista de gastos del rango en vivo.
function rgAplicarCampos(){
  // Con el límite ya guardado, cambiar fechas o monto se guarda al toque para que
  // los periodos de ✎ y los de la pantalla principal usen el mismo rango.
  if(!rangeGoal) return false;
  const from = document.getElementById('rgFrom').value;
  const to = document.getElementById('rgTo').value;
  const amount = parseFloat(document.getElementById('rgAmount').value);
  if(!from || !to || !(amount > 0) || from > to) return false;
  if(from === rangeGoal.from && to === rangeGoal.to && amount === rangeGoal.amount) return false;
  rangeGoal.from = from; rangeGoal.to = to; rangeGoal.amount = amount;
  persistRgBlocks();
  return true;
}
function rgFechasCambiaron(){ rgAplicarCampos(); renderRgExpList(); renderRgBlocks(); }
document.getElementById('rgFrom').addEventListener('change', rgFechasCambiaron);
document.getElementById('rgTo').addEventListener('change', rgFechasCambiaron);
// Sin límite guardado todavía, el último periodo se recalcula mientras se escribe el monto.
document.getElementById('rgAmount').addEventListener('input', ()=>{
  if(!rangeGoal) renderRgBlockStats();
  else if(rgAplicarCampos()) renderRgBlockStats();
});
document.getElementById('rgSave').addEventListener('click', ()=>{
  const from = document.getElementById('rgFrom').value;
  const to = document.getElementById('rgTo').value;
  const amount = parseFloat(document.getElementById('rgAmount').value);
  if(!from || !to || !(amount > 0)){ alert('Completa fecha inicio, fecha fin y un monto válido.'); return; }
  if(new Date(from + 'T00:00:00') > new Date(to + 'T00:00:00')){ alert('La fecha de inicio debe ser antes que la fecha final.'); return; }
  // Solo guardamos como excluidos los ids que de verdad caen en la ventana final.
  const idsInWindow = rangeExpensesInWindow(from, to, rgEffectiveGroup(), rgEffectiveCats()).map(e=>e.id);
  const excluded = idsInWindow.filter(id=> rgDraftExcluded.has(id));
  rangeGoal = {from: from, to: to, amount: amount, excluded: excluded,
               group: rgEffectiveGroup(), cats: rgEffectiveCats(),
               blocks: rgCleanBlocks(rgDraftBlocks, from, to),
               carrySobra: rgDraftCarrySobra, carryExceso: rgDraftCarryExceso};
  const periodosFuera = rgDraftBlocks.length - rangeGoal.blocks.length;
  rgDraftBlocks = rangeGoal.blocks.map(b=> ({to: b.to, amount: b.amount}));
  if(periodosFuera > 0) showToast(periodosFuera + (periodosFuera === 1 ? ' periodo quedó fuera' : ' periodos quedaron fuera') + ' de las nuevas fechas y se quitó');
  rgDraftExcluded = new Set(excluded);
  saveRangeGoal();
  renderRangeGoal();
});
document.getElementById('rgClear').addEventListener('click', ()=>{
  rangeGoal = null;
  rgDraftExcluded = new Set();
  rgDraftGroup = activeGroup || null;
  rgDraftCats = new Set();
  rgDraftBlocks = [];
  rgDraftCarrySobra = true;
  rgDraftCarryExceso = true;
  saveRangeGoal();
  renderRangeGoal();
});

// Compartido por el botón 📊 del header y el de dentro de cada categoría.
function toggleShowCatCompare(){
  showCatCompare = !showCatCompare;
  saveShowCatCompare();
  document.getElementById('mtCompareToggleBtn').classList.toggle('active', showCatCompare);
  document.getElementById('cdCompareToggleBtn').classList.toggle('active', showCatCompare);
  renderMtCompare();
  renderBreakdown();
  // Si hay una categoría abierta, refresca su comparativo también.
  if(cdCatId){
    const monthTotal = parseFloat(document.getElementById('cdTotal').textContent) || 0;
    updateCategoryCompare(cdCatId, monthTotal, cdYear, cdMonth);
  }
}

document.getElementById('mtCompareToggleBtn').addEventListener('click', toggleShowCatCompare);
document.getElementById('cdCompareToggleBtn').addEventListener('click', toggleShowCatCompare);

// Dibuja la barra de progreso gastado/límite (o la oculta si no hay presupuesto
// configurado). Un límite de 0 SÍ es un presupuesto real ("no gastar nada en
// esta categoría"): se distingue de "sin presupuesto" (undefined), y se dibuja
// sin dividir entre cero.
// La barra de presupuesto de la categoría se puede tocar para alternar entre
// "gastado de límite" y "cuánto queda" en efectivo, igual que la de la principal.
// Vuelve a la vista normal si cambias de categoría o de mes.
let cdBudgetShowRemaining = false;
let lastCdBudgetKey = undefined;
function renderBudgetBar(catId, spent){
  const bar = document.getElementById('cdBudgetBar');
  if(!bar) return;
  const key = catId + '|' + cdYear + '-' + cdMonth;
  if(key !== lastCdBudgetKey){ lastCdBudgetKey = key; cdBudgetShowRemaining = false; }
  const limit = catBudgetOf(catId, cdYear, cdMonth);
  if(limit == null){
    bar.classList.remove('show');
    bar.innerHTML = '';
    bar.onclick = null;
    return;
  }
  const over = spent > limit;
  const pct = limit > 0 ? Math.min(spent / limit * 100, 100) : (spent > 0 ? 100 : 0);
  let state = '';
  if(over) state = 'over';
  else if(limit > 0 && pct >= 80) state = 'warn';
  bar.className = 'cd-budget-bar show clickable ' + state;
  if(cdBudgetShowRemaining){
    const remaining = limit - spent;
    const labelHtml = remaining >= 0
      ? '<span class="bb-remaining">💵 Te faltan S/ ' + fmt(remaining) + ' para el límite</span>'
      : '<span class="bb-remaining">⚠️ Te pasaste por S/ ' + fmt(Math.abs(remaining)) + '</span>';
    bar.innerHTML = '<div class="bb-label">' + labelHtml + '</div>' +
      '<div class="bb-track"><div class="bb-fill" style="width:' + pct + '%"></div></div>';
  } else {
    const statusTxt = over
      ? 'Superado (S/ ' + fmt(spent - limit) + ' de más)'
      : Math.round(pct) + '%';
    bar.innerHTML =
      '<div class="bb-label"><span>Presupuesto: S/ ' + fmt(spent) + ' de S/ ' + fmt(limit) + '</span>' +
      '<span class="bb-status">' + statusTxt + '</span></div>' +
      '<div class="bb-track"><div class="bb-fill" style="width:' + pct + '%"></div></div>';
  }
  bar.onclick = ()=>{ cdBudgetShowRemaining = !cdBudgetShowRemaining; renderBudgetBar(catId, spent); };
}
function themeAccentHex(){
  return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e8442c';
}
// Color a usar en el gráfico de esa categoría: el propio, o el acento del tema.
function categoryColorHex(catId){
  const key = categoryColors[catId];
  if(key && THEMES[key]) return THEMES[key].accent;
  return themeAccentHex();
}
function applyCdAccent(catId){
  const page = document.getElementById('catDetailPage');
  const hex = categoryColorHex(catId);
  page.style.setProperty('--cd-accent', hex);
  // El engranaje de ajustes de la categoría se pinta con su color.
  const gear = document.getElementById('cdGearIcon');
  if(gear) gear.style.color = hex;
}
function renderCdColorSwatches(catId){
  const box = document.getElementById('cdColorSwatches');
  if(!box) return;
  const activeKey = categoryColors[catId] || null;
  box.innerHTML = '';
  Object.keys(THEMES).forEach(key=>{
    const t = THEMES[key];
    const el = document.createElement('div');
    el.className = 'cd-swatch' + (key === activeKey ? ' active' : '');
    el.innerHTML = '<div class="dot" style="background:' + t.swatch + '"></div><div class="lbl">' + t.label + '</div>';
    el.onclick = ()=> chooseCategoryColor(catId, key);
    box.appendChild(el);
  });
}
function chooseCategoryColor(catId, key){
  const dupId = Object.keys(categoryColors).find(id => id !== catId && categoryColors[id] === key);
  const applyIt = ()=>{
    categoryColors[catId] = key;
    saveCategoryColors();
    applyCdAccent(catId);            // barras del gráfico de esta categoría
    renderCdColorSwatches(catId);    // marca el swatch activo
    renderDonut();                   // punto de color en la lista "Por categoría"
  };
  if(dupId){
    const dupCat = catById(dupId);
    const dupName = dupCat ? dupCat.name : 'Otra categoría';
    const ok = window.confirm('⚠️ ' + dupName + ' ya tiene este color asignado.\n¿Seguro que quieres usar este color de todas formas?');
    if(ok) applyIt();
  } else {
    applyIt();
  }
}

document.getElementById('cdColorBtn').addEventListener('click', ()=>{
  document.getElementById('cdColorPanel').classList.toggle('open');
});

// Guardar / quitar presupuesto de la categoría abierta.
function currentCdMonthTotal(){
  const {totals} = dailyTotalsForCategory(cdCatId);
  return totals.reduce((a,b)=>a+b, 0);
}
document.getElementById('cdBudgetSave').addEventListener('click', ()=>{
  if(!cdCatId) return;
  const raw = document.getElementById('cdBudgetInput').value;
  // Campo vacío = sin presupuesto (usa "Quitar" para eso). Un número válido
  // ≥ 0 se guarda tal cual: poner 0 es un tope real de "no gastar nada".
  // Se guarda SOLO para el mes que se está viendo (cdYear/cdMonth).
  if(raw.trim() === ''){ setCatBudget(cdCatId, cdYear, cdMonth, null); }
  else {
    const v = parseFloat(raw);
    if(!isNaN(v) && v >= 0) setCatBudget(cdCatId, cdYear, cdMonth, v);
  }
  renderBudgetBar(cdCatId, currentCdMonthTotal());
  document.getElementById('cdColorPanel').classList.remove('open');
});
document.getElementById('cdBudgetClear').addEventListener('click', ()=>{
  if(!cdCatId) return;
  setCatBudget(cdCatId, cdYear, cdMonth, null);
  document.getElementById('cdBudgetInput').value = '';
  renderBudgetBar(cdCatId, currentCdMonthTotal());
});

// Las notas frecuentes del panel de ajustes de la categoría se guardan al toque
// desde el propio editor (ver renderFreqNoteEditor en openCategoryDetail). Son
// las MISMAS que se configuran en "editar categoría".

function closeCategoryDetail(){
  const page = document.getElementById('catDetailPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
  document.getElementById('cdColorPanel').classList.remove('open');
  hideCdTip();
  // Si se entró desde el Resumen del mes, ese queda detrás: hay que repintarlo
  // por si se cambió el tope de la categoría o se editó algún gasto.
  const ms = document.getElementById('monthPage');
  if(ms && ms.classList.contains('open')) renderMonthSummary();
}

document.getElementById('cdBack').addEventListener('click', closeCategoryDetail);
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && document.getElementById('catDetailPage').classList.contains('open')) closeCategoryDetail();
});

// Tocar fuera de una barra oculta el tooltip.
document.getElementById('cdGraph').addEventListener('click', (e)=>{
  if(!e.target.closest('.cd-vcol')) hideCdTip();
});

// Pinch-to-zoom: solo cambia el ancho/separación de las barras (el slot por día).
(function attachCdPinch(){
  const graph = document.getElementById('cdGraph');
  if(!graph) return;
  let startDist = 0, startSlot = 0;
  function dist(t){
    const dx = t[0].clientX - t[1].clientX;
    const dy = t[0].clientY - t[1].clientY;
    return Math.hypot(dx, dy);
  }
  graph.addEventListener('touchstart', (e)=>{
    if(e.touches.length === 2){
      startDist = dist(e.touches);
      startSlot = cdSlot;
      hideCdTip();
      e.preventDefault();
    }
  }, {passive:false});
  graph.addEventListener('touchmove', (e)=>{
    if(e.touches.length === 2 && startDist > 0){
      e.preventDefault();
      setCdSlot(startSlot * dist(e.touches) / startDist);
    }
  }, {passive:false});
  graph.addEventListener('touchend', (e)=>{ if(e.touches.length < 2) startDist = 0; });
})();

/* ---------- Comparar meses ---------- */
function monthKey(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0'); }

// Devuelve un rango continuo de meses desde el gasto más antiguo hasta el mes actual.
// Así, al cambiar de mes, la barra del mes nuevo aparece sola aunque no haya gastos.
function monthlySeries(){
  const now = new Date();
  const totals = {};
  let earliest = new Date(now.getFullYear(), now.getMonth(), 1);
  let latest = now; // o el último mes futuro con gastos

  expenses.forEach(e=>{
    const d = new Date(e.date);
    const k = monthKey(d);
    if(!isStockMovement(e)) totals[k] = (totals[k]||0) + e.amount;
    const first = new Date(d.getFullYear(), d.getMonth(), 1);
    if(first < earliest) earliest = first;
    if(first > latest) latest = first;
  });

  const series = [];
  const cur = new Date(earliest);
  const selectedKey = monthKey(new Date(viewYear, viewMonth, 1)); // mes que se está viendo (resaltado)
  let guard = 0;
  while(cur <= latest && guard < 240){
    const k = monthKey(cur);
    const label = cur.toLocaleDateString('es-PE', {month:'short'}).replace('.','');
    let full = cur.toLocaleDateString('es-PE', {month:'long', year:'numeric'});
    full = full.charAt(0).toUpperCase() + full.slice(1);
    series.push({
      key:k,
      label:label,
      full:full,
      year: cur.getFullYear(),
      month: cur.getMonth(),
      total: totals[k] || 0,
      current: k === selectedKey
    });
    cur.setMonth(cur.getMonth()+1);
    guard++;
  }
  // Mostramos como máximo los últimos 12 meses en el gráfico
  return series.slice(-12);
}

function renderMonths(){
  const series = monthlySeries();
  const barsBox = document.getElementById('monthsBars');
  const listBox = document.getElementById('monthsList');
  const maxTotal = Math.max(...series.map(s=>s.total), 1);

  barsBox.innerHTML = series.map(s=>{
    const h = s.total > 0 ? Math.max((s.total/maxTotal*100), 4) : 2;
    const valLabel = s.total > 0 ? ('<span class="val">' + Math.round(s.total) + '</span>') : '';
    return '<div class="mbar' + (s.current ? ' current' : '') + '" data-year="' + s.year + '" data-month="' + s.month + '">' +
             '<div class="col" style="height:' + h + '%">' + valLabel + '</div>' +
             '<div class="mlbl">' + s.label + '</div>' +
           '</div>';
  }).join('');

  // Lista (más reciente primero)
  listBox.innerHTML = [...series].reverse().map(s=>{
    return '<div class="ml-row' + (s.current ? ' current' : '') + '" data-year="' + s.year + '" data-month="' + s.month + '">' +
             '<span class="ml-name">' + s.full + '</span>' +
             '<span class="ml-amt">S/ ' + fmt(s.total) + '</span>' +
           '</div>';
  }).join('');

  // Tocar una barra o una fila de la lista -> ver ese mes en la pantalla principal.
  const selectMonth = (y, m)=>{
    viewYear = y;
    viewMonth = m;
    renderAll();
  };
  barsBox.querySelectorAll('.mbar').forEach(el=>{
    el.addEventListener('click', ()=> selectMonth(parseInt(el.getAttribute('data-year'), 10), parseInt(el.getAttribute('data-month'), 10)));
  });
  listBox.querySelectorAll('.ml-row').forEach(el=>{
    el.addEventListener('click', ()=> selectMonth(parseInt(el.getAttribute('data-year'), 10), parseInt(el.getAttribute('data-month'), 10)));
  });
}

// Modo de orden de "Movimientos recientes": 'default' (cronológico) o 'category'.
// Siempre inicia en 'default' al abrir la app (no se persiste).
let feedSortMode = 'default';
let feedGroupFilter = null; // filtro secundario del feed en Predeterminado (null = Todos)
const feedOpenGroups = new Set(); // grupos expandidos en el modo por categoría
const feedClosedDayGroups = new Set(); // días CERRADOS en el modo "Por día" (por defecto todos abiertos)
let feedSearch = {text:'', min:null, max:null, from:'', to:''}; // filtros del buscador

// Fila de chips "Ver: Todos / Timeless / Personal" para segmentar SOLO el feed
// cuando estás en Predeterminado (sin grupo activo). Cuando ya hay un grupo
// activo en las pestañas de arriba, el feed ya viene filtrado por ese grupo, así
// que esta fila se oculta (sería redundante).
function renderFeedGroupFilter(){
  const row = document.getElementById('feedGroupFilter');
  const box = document.getElementById('feedGroupFilterOpts');
  if(!row || !box) return;
  if(activeGroup || catGroups.length === 0){ row.style.display = 'none'; return; }
  row.style.display = '';
  let html = '<div class="gt-opt' + (!feedGroupFilter ? ' selected' : '') + '" data-g="">Todos</div>';
  catGroups.forEach(g=>{
    html += '<div class="gt-opt' + (feedGroupFilter === g.id ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.onclick = ()=>{
      feedGroupFilter = el.getAttribute('data-g') || null;
      renderFeedGroupFilter();
      renderFeed();
    };
  });
}

// Markup de una transacción del feed (compartido por ambos modos).
function txHtml(e){
  const cat = catById(e.category) || {icon:'🗂️', name:'Otros'};
  const d = new Date(e.date);
  const dateStr = d.toLocaleDateString('es-PE', {day:'2-digit', month:'short'});
  const stockTag = isStockMovement(e) ? '<span class="tx-stock-tag">📦 no cuenta</span>' : '';
  return '<div class="tx" data-id="' + e.id + '"><div class="icon">' + cat.icon + '</div><div class="info"><div class="cat-name">' + cat.name + stockTag + '</div>' + (e.note ? '<div class="note">' + e.note + '</div>' : '') + '</div><div class="right"><div class="amt">S/ ' + fmt(e.amount) + '</div><div class="date">' + dateStr + '</div></div><div class="edit" data-id="' + e.id + '" title="Editar">✏️</div><div class="del" data-id="' + e.id + '" title="Borrar">✕</div></div>';
}

// Filtra el feed según el buscador (nota/categoría, rango de monto, rango de fechas).
function filterFeedExpenses(list){
  const f = feedSearch;
  const text = (f.text || '').trim().toLowerCase();
  return list.filter(e=>{
    if(text){
      const note = (e.note || '').toLowerCase();
      const catName = ((catById(e.category) || {name:''}).name || '').toLowerCase();
      if(note.indexOf(text) === -1 && catName.indexOf(text) === -1) return false;
    }
    if(f.min != null && e.amount < f.min) return false;
    if(f.max != null && e.amount > f.max) return false;
    if(f.from && new Date(e.date) < new Date(f.from + 'T00:00:00')) return false;
    if(f.to && new Date(e.date) > new Date(f.to + 'T23:59:59')) return false;
    return true;
  });
}

function renderFeed(){
  const feed = document.getElementById('feed');
  renderFeedGroupFilter();

  if(expenses.length === 0){
    feed.innerHTML = '<div class="empty">Agrega tu primer gasto arriba 👆</div>';
    return;
  }

  // Movimientos recientes muestra solo el mes que se está viendo (igual que el
  // total y el donut) y respeta el grupo: la pestaña activa manda; si estás en
  // Predeterminado, el chip secundario "Ver:" segmenta solo el feed.
  const effGroup = activeGroup || feedGroupFilter;
  const monthExpenses = filterByGroupId(currentMonthExpenses(), effGroup);
  if(monthExpenses.length === 0){
    const gName = effGroup ? ((catGroups.find(x=>x.id===effGroup)||{}).name) : null;
    feed.innerHTML = '<div class="empty">' + (gName ? 'No tienes movimientos de ' + gName + ' en este mes.' : 'No tienes movimientos en este mes.') + '</div>';
    return;
  }

  const base = filterFeedExpenses(monthExpenses);
  if(base.length === 0){
    feed.innerHTML = '<div class="empty">Ningún movimiento coincide con la búsqueda.</div>';
    return;
  }

  if(feedSortMode === 'category'){
    // Agrupar por categoría (TODOS los gastos filtrados, sin límite), expandibles.
    const sorted = [...base].sort((a,b)=> new Date(b.date) - new Date(a.date));
    const groups = {};
    sorted.forEach(e=>{ (groups[e.category] = groups[e.category] || []).push(e); });
    const orderedIds = allCategories().map(c=>c.id).filter(id=>groups[id]);
    Object.keys(groups).forEach(id=>{ if(orderedIds.indexOf(id) === -1) orderedIds.push(id); });

    feed.innerHTML = orderedIds.map(id=>{
      const cat = catById(id) || {icon:'🗂️', name:'Otros'};
      const items = groups[id];
      const total = items.reduce((s,e)=> s + (isStockMovement(e) ? 0 : e.amount), 0);
      const open = feedOpenGroups.has(id);
      return '<div class="feed-group' + (open ? ' open' : '') + '" data-cat="' + id + '">' +
               '<div class="fg-head">' +
                 '<span class="fg-icon">' + cat.icon + '</span>' +
                 '<span class="fg-name">' + cat.name + ' <span class="fg-count">(' + items.length + ')</span></span>' +
                 '<span class="fg-right"><span class="fg-amt">S/ ' + fmt(total) + '</span><span class="fg-caret">▼</span></span>' +
               '</div>' +
               '<div class="fg-body">' + items.map(txHtml).join('') + '</div>' +
             '</div>';
    }).join('');

    feed.querySelectorAll('.feed-group').forEach(group=>{
      group.querySelector('.fg-head').addEventListener('click', ()=>{
        const id = group.getAttribute('data-cat');
        group.classList.toggle('open');
        if(group.classList.contains('open')) feedOpenGroups.add(id);
        else feedOpenGroups.delete(id);
      });
    });
  } else if(feedSortMode === 'day'){
    // Agrupar TODOS los gastos filtrados (todas las categorías juntas) por día,
    // día más reciente primero, con el total de cada día — para ver de un vistazo
    // cuánto se gastó en un día puntual, sin importar la categoría.
    const sorted = [...base].sort((a,b)=> new Date(b.date) - new Date(a.date));
    const groups = {};
    const order = [];
    sorted.forEach(e=>{
      const d = new Date(e.date);
      const key = d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
      if(!groups[key]){ groups[key] = []; order.push(key); }
      groups[key].push(e);
    });

    feed.innerHTML = order.map(key=>{
      const items = groups[key];
      const total = items.reduce((s,e)=> s + (isStockMovement(e) ? 0 : e.amount), 0);
      const d = new Date(key + 'T12:00:00');
      const label = d.toLocaleDateString('es-PE', {weekday:'long', day:'2-digit', month:'long'});
      const open = !feedClosedDayGroups.has(key);
      return '<div class="feed-group' + (open ? ' open' : '') + '" data-day="' + key + '">' +
               '<div class="fg-head">' +
                 '<span class="fg-icon">📅</span>' +
                 '<span class="fg-name">' + cap(label) + ' <span class="fg-count">(' + items.length + ')</span></span>' +
                 '<span class="fg-right"><span class="fg-amt">S/ ' + fmt(total) + '</span><span class="fg-caret">▼</span></span>' +
               '</div>' +
               '<div class="fg-body">' + items.map(txHtml).join('') + '</div>' +
             '</div>';
    }).join('');

    feed.querySelectorAll('.feed-group').forEach(group=>{
      group.querySelector('.fg-head').addEventListener('click', ()=>{
        const key = group.getAttribute('data-day');
        group.classList.toggle('open');
        if(group.classList.contains('open')) feedClosedDayGroups.delete(key);
        else feedClosedDayGroups.add(key);
      });
    });
  } else {
    // Predeterminado: por fecha (más reciente arriba). "Más antiguo": fecha ascendente.
    const ordered = [...base].sort((a,b)=> new Date(b.date) - new Date(a.date));
    if(feedSortMode === 'oldest') ordered.reverse();
    feed.innerHTML = ordered.map(txHtml).join('');
  }

  // Si hay una búsqueda o filtro activo, muestra al pie el total de lo filtrado
  // (ej: buscar "ISIL" para ver cuánto suma en pasajes de instituto). Los
  // movimientos de producto (no efectivo) no suman.
  const ff = feedSearch;
  const filterActive = !!((ff.text && ff.text.trim()) || ff.min != null || ff.max != null || ff.from || ff.to);
  if(filterActive){
    const filteredTotal = base.reduce((s,e)=> s + (isStockMovement(e) ? 0 : e.amount), 0);
    feed.insertAdjacentHTML('beforeend',
      '<div class="feed-filter-total">Total de lo filtrado (' + base.length + '): <b>S/ ' + fmt(filteredTotal) + '</b></div>');
  }

  // Borrado (misma lógica en ambos modos).
  feed.querySelectorAll('.del').forEach(btn=>{
    btn.onclick = (ev)=>{
      ev.stopPropagation();
      const id = btn.getAttribute('data-id');
      if(!window.confirm('¿Seguro que quieres borrar este gasto?')) return;
      expenses = expenses.filter(e=>e.id !== id);
      saveExpenses();
      queueDeleteForSheets(id);
      renderAll();
    };
  });
  // Editar (misma lógica en ambos modos).
  feed.querySelectorAll('.edit').forEach(btn=>{
    btn.onclick = (ev)=>{
      ev.stopPropagation();
      openEditExpense(btn.getAttribute('data-id'));
    };
  });
}

function setFeedSortMode(mode){
  feedSortMode = mode;
  document.querySelectorAll('#feedSortMenu .fs-opt').forEach(o=>{
    o.classList.toggle('active', o.getAttribute('data-mode') === mode);
  });
  renderFeed();
}

document.getElementById('feedSortBtn').addEventListener('click', (e)=>{
  e.stopPropagation();
  document.getElementById('feedSortMenu').classList.toggle('open');
});
document.querySelectorAll('#feedSortMenu .fs-opt').forEach(opt=>{
  opt.addEventListener('click', ()=>{
    setFeedSortMode(opt.getAttribute('data-mode'));
    document.getElementById('feedSortMenu').classList.remove('open');
  });
});
document.addEventListener('click', (e)=>{
  if(!e.target.closest('.feed-sort')) document.getElementById('feedSortMenu').classList.remove('open');
});

// Buscador y filtros de Movimientos.
document.getElementById('feedSearchText').addEventListener('input', (e)=>{ feedSearch.text = e.target.value; renderFeed(); });
document.getElementById('ffMin').addEventListener('input', (e)=>{ feedSearch.min = e.target.value !== '' ? parseFloat(e.target.value) : null; renderFeed(); });
document.getElementById('ffMax').addEventListener('input', (e)=>{ feedSearch.max = e.target.value !== '' ? parseFloat(e.target.value) : null; renderFeed(); });
document.getElementById('ffFrom').addEventListener('input', (e)=>{ feedSearch.from = e.target.value; renderFeed(); });
document.getElementById('ffTo').addEventListener('input', (e)=>{ feedSearch.to = e.target.value; renderFeed(); });
document.getElementById('feedFilterToggle').addEventListener('click', ()=>{
  const open = document.getElementById('feedFilters').classList.toggle('open');
  document.getElementById('feedFilterToggle').classList.toggle('active', open);
});
document.getElementById('ffClear').addEventListener('click', ()=>{
  feedSearch = {text:'', min:null, max:null, from:'', to:''};
  document.getElementById('feedSearchText').value = '';
  ['ffMin','ffMax','ffFrom','ffTo'].forEach(id=>{ document.getElementById(id).value = ''; });
  renderFeed();
});

// Salta desde un gasto individual (detalle de categoría) hasta esa
// transacción en "Movimientos recientes", con highlight temporal.
function jumpToExpense(id){
  closeCategoryDetail();
  if(feedSortMode !== 'default') setFeedSortMode('default');
  setTimeout(()=>{
    const tx = document.querySelector('#feed .tx[data-id="' + id + '"]');
    const target = tx || document.getElementById('feed');
    target.scrollIntoView({behavior:'smooth', block:'center'});
    if(tx){
      tx.classList.remove('highlight');
      void tx.offsetWidth; // reinicia la animación si se repite
      tx.classList.add('highlight');
      setTimeout(()=>{ tx.classList.remove('highlight'); }, 3100);
    }
  }, 80);
}

/* ---------- Editar un gasto existente (página completa) ---------- */
let editingId = null;
let editSelectedCat = null;
let editSelectedGroups = [];
let editSelectedStockOnly = null; // 'product' | 'other'
let lastEditNoteHintCat = undefined;

function updateEditCatNoteHint(){
  const hint = document.getElementById('editCatNoteHint');
  if(!hint) return;
  const isStockCat = editSelectedCat ? isCashbackExemptCategory(editSelectedCat) : false;
  hint.style.display = isStockCat ? '' : 'none';
  if(editSelectedCat !== lastEditNoteHintCat){
    lastEditNoteHintCat = editSelectedCat;
    editSelectedStockOnly = isStockCat ? 'product' : null;
  }
  renderStockOnlyOpts('editStockOnlyOpts', editSelectedStockOnly);
}
document.querySelectorAll('#editStockOnlyOpts .gt-opt').forEach(el=>{
  el.addEventListener('click', (ev)=>{
    ev.stopPropagation();
    editSelectedStockOnly = el.getAttribute('data-v');
    renderStockOnlyOpts('editStockOnlyOpts', editSelectedStockOnly);
  });
});
function renderEditGroupTag(){
  renderGroupTagOpts('editGroupTagOpts', 'editGroupTagRow', editSelectedGroups, (g)=>{
    if(!g){ editSelectedGroups = []; }
    else{
      const i = editSelectedGroups.indexOf(g);
      if(i === -1) editSelectedGroups.push(g); else editSelectedGroups.splice(i,1);
    }
    renderEditGroupTag();
  });
}

function renderEditCats(){
  const grid = document.getElementById('editCatGrid');
  grid.innerHTML = '';
  allCategories().forEach(cat=>{
    const btn = document.createElement('div');
    btn.className = 'cat-btn' + (editSelectedCat === cat.id ? ' selected' : '');
    btn.innerHTML = '<span class="icon">' + cat.icon + '</span>' + cat.name;
    btn.onclick = ()=>{ editSelectedCat = cat.id; renderEditCats(); updateEditCatNoteHint(); validateEditForm(); };
    grid.appendChild(btn);
  });
}

function validateEditForm(){
  const amount = parseFloat(document.getElementById('editAmount').value);
  document.getElementById('editSaveBtn').disabled = !(amount > 0 && editSelectedCat);
}

function openEditExpense(id){
  const e = expenses.find(x=>x.id === id);
  if(!e) return;
  editingId = id;
  editSelectedCat = e.category;
  document.getElementById('editAmount').value = e.amount;
  document.getElementById('editNote').value = e.note || '';
  const d = new Date(e.date);
  const localISO = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  const di = document.getElementById('editDate');
  di.value = localISO;
  di.max = maxExpenseDate();
  editSelectedGroups = expenseGroupIds(e);
  editSelectedStockOnly = isStockMovement(e) ? 'product' : 'other';
  lastEditNoteHintCat = editSelectedCat; // evita que updateEditCatNoteHint pise el valor real con el default
  renderEditCats();
  renderEditGroupTag();
  updateEditCatNoteHint();
  validateEditForm();
  const page = document.getElementById('editPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
}

function closeEditExpense(){
  const page = document.getElementById('editPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
  editingId = null;
}

function saveEditExpense(){
  const amount = parseFloat(document.getElementById('editAmount').value);
  if(!(amount > 0) || !editSelectedCat) return;
  const e = expenses.find(x=>x.id === editingId);
  if(!e){ closeEditExpense(); return; }
  e.amount = amount;
  e.note = document.getElementById('editNote').value.trim();
  e.category = editSelectedCat;
  delete e.group; // formato viejo (un solo grupo), reemplazado por `groups`
  if(editSelectedGroups.length) e.groups = editSelectedGroups.slice(); else delete e.groups;
  if(isCashbackExemptCategory(editSelectedCat)) e.stockOnly = (editSelectedStockOnly === 'product'); else delete e.stockOnly;
  const dv = document.getElementById('editDate').value;
  if(dv){ const dd = new Date(dv + 'T12:00:00'); if(!isNaN(dd.getTime())) e.date = dd.toISOString(); }
  saveExpenses();
  if(typeof queueForSheets === 'function') queueForSheets(e); // sincroniza la edición (mismo id = actualiza la fila)
  // Si el detalle de categoría quedó abierto detrás, refrescarlo con los datos nuevos.
  const catPageOpen = document.getElementById('catDetailPage').classList.contains('open');
  const openCat = cdCatId;
  closeEditExpense();
  renderAll();
  if(catPageOpen && openCat) openCategoryDetail(openCat);
}

document.getElementById('editBack').addEventListener('click', closeEditExpense);
document.getElementById('editSaveBtn').addEventListener('click', saveEditExpense);
document.getElementById('groupBack').addEventListener('click', closeGroupEditor);
document.getElementById('groupSaveBtn').addEventListener('click', saveGroup);
document.getElementById('groupDeleteBtn').addEventListener('click', deleteGroup);

/* ---------- Gastos recurrentes (suscripciones/servicios fijos) ----------
   dayFrom/dayTo: rango de días de pago (ambos null = sin fecha fija; dayTo
   null = un solo día). Antes existía un único campo "day"; se migra abajo. */
let recurring = [];        // [{id, name, amount, dayFrom, dayTo, category, paid:{'YYYY-MM': expenseId|true}}]
let recEditingId = null;
let recSelCat = null;

function loadRecurring(){
  try{ recurring = JSON.parse(localStorage.getItem(RECURRING_KEY)) || []; }
  catch(e){ recurring = []; }
  recurring.forEach(r=>{
    if(r.dayFrom === undefined){
      r.dayFrom = (typeof r.day === 'number' && r.day >= 1 && r.day <= 31) ? r.day : null;
      r.dayTo = null;
      delete r.day;
    }
  });
}

// true si hoy cae dentro del rango de pago del recurrente (o es su único día).
function isRecurringDue(r, now){
  if(r.dayFrom == null) return false;
  const d = now.getDate();
  const from = r.dayFrom;
  // Monto variable (sin monto): sigue avisando desde su día hasta fin de mes, hasta que lo registres.
  if(!(r.amount > 0)) return d >= from || d === new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const to = (r.dayTo != null) ? r.dayTo : r.dayFrom;
  return d >= from && d <= to;
}
function hasPendingRecurringAlert(){
  const mk = monthKey(new Date());
  const now = new Date();
  return recurring.some(r => !r.paid[mk] && isRecurringDue(r, now));
}
function renderRecAlertBadge(){
  const badge = document.getElementById('recAlertBadge');
  if(!badge) return;
  badge.style.display = hasPendingRecurringAlert() ? '' : 'none';
}
function saveRecurring(){
  try{ localStorage.setItem(RECURRING_KEY, JSON.stringify(recurring)); }catch(e){}
  syncContext('recurrentes');
}

function openRecurringPage(){
  // Siempre abre en la pestaña "Fijos".
  document.querySelectorAll('#recSubtabs .cg-tab').forEach(b=>b.classList.remove('active'));
  const fixedTab = document.querySelector('#recSubtabs .cg-tab[data-tab="fixed"]');
  if(fixedTab) fixedTab.classList.add('active');
  document.getElementById('recFixedSection').style.display = '';
  document.getElementById('remSection').style.display = 'none';
  document.getElementById('recTitle').textContent = 'Gastos fijos';
  showRecList();
  renderRecurringList();
  const page = document.getElementById('recurringPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
}
function closeRecurringPage(){
  const page = document.getElementById('recurringPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
}
function showRecList(){
  document.getElementById('recListWrap').style.display = '';
  document.getElementById('recFormWrap').style.display = 'none';
  document.getElementById('recTitle').textContent = 'Gastos fijos';
}

function renderRecurringList(){
  const box = document.getElementById('recurringList');
  const mk = monthKey(new Date());
  if(recurring.length === 0){
    box.innerHTML = '<div class="empty">Aún no tienes recurrentes. Crea uno con el botón de abajo.</div>';
    return;
  }
  const now = new Date();
  box.innerHTML = recurring.map(r=>{
    const cat = catById(r.category) || {icon:'🗂️', name:'Otros'};
    const paid = !!r.paid[mk];
    const due = !paid && isRecurringDue(r, now);
    const dayLbl = r.dayFrom == null ? 'sin fecha fija'
      : (r.dayTo != null && r.dayTo !== r.dayFrom) ? ('días ' + r.dayFrom + '–' + r.dayTo)
      : ('día ' + r.dayFrom);
    return '<div class="rec-item" data-id="' + r.id + '">' +
             '<div class="rec-info"><div class="rec-name">' + cat.icon + ' ' + r.name + (due ? ' <span class="rec-due-flag" title="Pendiente de pago">⚠️</span>' : '') + '</div>' +
               '<div class="rec-meta">' + (r.amount > 0 ? 'S/ ' + fmt(r.amount) : 'monto variable') + ' · ' + dayLbl + ' · ' + cat.name + '</div></div>' +
             '<div class="rec-actions">' +
               '<span class="rec-edit" data-id="' + r.id + '" title="Editar">✏️</span>' +
               '<button class="rec-toggle' + (paid ? ' paid' : '') + '" data-id="' + r.id + '" type="button">' + (paid ? '✓ Pagado' : 'Pendiente') + '</button>' +
             '</div>' +
           '</div>';
  }).join('');
  box.querySelectorAll('.rec-toggle').forEach(b=>{
    b.addEventListener('click', ()=> toggleRecurringPaid(b.getAttribute('data-id')));
  });
  box.querySelectorAll('.rec-edit').forEach(b=>{
    b.addEventListener('click', ()=> openRecForm(b.getAttribute('data-id')));
  });
  renderRecAlertBadge();
}

function renderRecCatGrid(){
  const grid = document.getElementById('recCatGrid');
  grid.innerHTML = '';
  allCategories().forEach(cat=>{
    const btn = document.createElement('div');
    btn.className = 'cat-btn' + (recSelCat === cat.id ? ' selected' : '');
    btn.innerHTML = '<span class="icon">' + cat.icon + '</span>' + cat.name;
    btn.onclick = ()=>{ recSelCat = cat.id; renderRecCatGrid(); autoSaveRecItem(); updateRecDoneBtn(); };
    grid.appendChild(btn);
  });
}

function openRecForm(id){
  recEditingId = id;
  const r = id ? recurring.find(x=>x.id === id) : null;
  document.getElementById('recTitle').textContent = r ? 'Editar recurrente' : 'Nuevo recurrente';
  document.getElementById('recName').value = r ? r.name : '';
  document.getElementById('recAmount').value = (r && r.amount > 0) ? r.amount : '';
  document.getElementById('recDayFrom').value = (r && r.dayFrom != null) ? r.dayFrom : '';
  document.getElementById('recDayTo').value = (r && r.dayTo != null) ? r.dayTo : '';
  recSelCat = r ? r.category : null;
  renderRecCatGrid();
  updateRecDoneBtn();
  document.getElementById('recDeleteBtn').style.display = r ? '' : 'none';
  document.getElementById('recListWrap').style.display = 'none';
  document.getElementById('recFormWrap').style.display = '';
}

// "Listo" en azul cuando ya se puede guardar; si falta nombre o categoría, sale "Cancelar" en gris.
function updateRecDoneBtn(){
  const btn = document.getElementById('recCancelBtn');
  const ready = !!(document.getElementById('recName').value.trim() && recSelCat);
  btn.className = ready ? 'save-btn rec-done-btn' : 'group-delete-btn';
  btn.textContent = ready ? 'Listo' : 'Cancelar';
}

// Guarda automáticamente en cuanto nombre y categoría son válidos (el monto es opcional)
// (no hay botón "Guardar"). Si aún falta algo, no hace nada ni avisa,
// para no interrumpir mientras el usuario sigue llenando el formulario.
function autoSaveRecItem(){
  if(document.getElementById('recFormWrap').style.display === 'none') return;
  const name = document.getElementById('recName').value.trim();
  // Sin monto = 0: el monto cambia cada vez y se pone al registrar el pago.
  const amount = Math.max(0, parseFloat(document.getElementById('recAmount').value) || 0);
  let dayFrom = parseInt(document.getElementById('recDayFrom').value, 10);
  let dayTo = parseInt(document.getElementById('recDayTo').value, 10);
  dayFrom = (dayFrom >= 1 && dayFrom <= 31) ? dayFrom : null;
  dayTo = (dayTo >= 1 && dayTo <= 31) ? dayTo : null;
  if(dayFrom == null){ dayTo = null; }
  else if(dayTo != null && dayTo < dayFrom){ const t = dayFrom; dayFrom = dayTo; dayTo = t; }
  if(!name || !recSelCat) return;
  if(recEditingId){
    const r = recurring.find(x=>x.id === recEditingId);
    if(r){ r.name = name; r.amount = amount; r.dayFrom = dayFrom; r.dayTo = dayTo; r.category = recSelCat; }
  } else {
    recEditingId = 'rec_' + Date.now();
    recurring.push({id:recEditingId, name:name, amount:amount, dayFrom:dayFrom, dayTo:dayTo, category:recSelCat, paid:{}});
    document.getElementById('recDeleteBtn').style.display = '';
  }
  saveRecurring();
  renderRecAlertBadge();
}

function deleteRecItem(){
  if(!recEditingId) return;
  if(!window.confirm('¿Eliminar este recurrente? (no borra los gastos ya registrados)')) return;
  recurring = recurring.filter(x=>x.id !== recEditingId);
  saveRecurring();
  showRecList();
  renderRecurringList();
}

function toggleRecurringPaid(id){
  const r = recurring.find(x=>x.id === id);
  if(!r) return;
  const mk = monthKey(new Date());
  if(r.paid[mk]){
    // Estaba pagado -> volver a pendiente. Si había gasto registrado, ofrecer quitarlo.
    const linked = r.paid[mk];
    delete r.paid[mk];
    saveRecurring();
    if(typeof linked === 'string'){
      if(window.confirm('¿Quitar también el gasto que se había registrado en tus movimientos?')){
        expenses = expenses.filter(e=>e.id !== linked);
        saveExpenses();
        queueDeleteForSheets(linked);
        renderAll();
      }
    }
    renderRecurringList();
  } else if(!(r.amount > 0)){
    // Monto variable: llevar a "Agregar gasto" para escribir lo que cobraron esta vez.
    // Queda como pagado recién al guardar el gasto.
    pendingRecId = id;
    pendingReminderId = null;
    clearAutoDate();
    closeRecurringPage();
    selectedCat = r.category;
    document.getElementById('noteInput').value = r.name;
    renderCats();
    validateForm();
    showRemPendingBanner(r.name);
    window.scrollTo({top:0, behavior:'smooth'});
    document.getElementById('amountInput').focus();
  } else {
    // Marcar pagado; ofrecer registrarlo como gasto real.
    const cat = catById(r.category) || {name:'Otros'};
    const registrar = window.confirm('Marcaste "' + r.name + '" como pagado este mes.\n\n¿Registrarlo también como gasto real de S/ ' + fmt(r.amount) + ' en ' + cat.name + '?');
    if(registrar){
      const now = new Date();
      const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      let day;
      if(r.dayFrom == null){
        day = now.getDate(); // sin fecha fija: usa el día real en que se marca pagado
      } else if(isRecurringDue(r, now)){
        day = now.getDate(); // hoy cae dentro de su rango: usa la fecha real
      } else {
        day = Math.min(r.dayFrom, dim);
      }
      const gasto = {
        id: Date.now().toString(),
        amount: r.amount,
        category: r.category,
        note: r.name,
        date: new Date(now.getFullYear(), now.getMonth(), day, 12, 0, 0).toISOString()
      };
      expenses.push(gasto);
      saveExpenses();
      if(typeof queueForSheets === 'function') queueForSheets(gasto); // personal: sincroniza a Sheets
      r.paid[mk] = gasto.id;
      renderAll();
    } else {
      r.paid[mk] = true; // pagado sin registrar gasto
    }
    saveRecurring();
    renderRecurringList();
  }
}

/* ---------- Gastos recurrentes (monto variable, ej: pelo/skincare) ----------
   Viven en la misma página que los gastos fijos (🔁), en la pestaña "Recurrentes".
   A diferencia de los gastos fijos, no tienen monto ni día: al marcar
   "Hecho" se abre el formulario de "Agregar gasto" con la categoría ya puesta
   para que el usuario escriba el monto real de esa vez. */
let reminders = [];            // [{id, name, category, done:{'YYYY-MM': expenseId|true}}]
let remEditingId = null;
let remSelCat = null;
let pendingReminderId = null;  // recordatorio que se está registrando como gasto ahora
let pendingRecId = null;       // gasto fijo sin monto que se está registrando ahora

function loadReminders(){
  try{ reminders = JSON.parse(localStorage.getItem(REMINDERS_KEY)) || []; }
  catch(e){ reminders = []; }
}
function saveReminders(){
  try{ localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders)); }catch(e){}
}

function renderRemindersList(){
  const box = document.getElementById('remindersList');
  if(!box) return;
  const mk = monthKey(new Date());
  if(reminders.length === 0){
    box.innerHTML = '<div class="empty">Aún no tienes recordatorios. Crea uno con el botón de abajo.</div>';
    return;
  }
  box.innerHTML = reminders.map(r=>{
    const cat = catById(r.category) || {icon:'🗂️', name:'Otros'};
    const done = !!r.done[mk];
    return '<div class="rec-item" data-id="' + r.id + '">' +
             '<div class="rec-info"><div class="rec-name">' + cat.icon + ' ' + r.name + '</div>' +
               '<div class="rec-meta">' + cat.name + '</div></div>' +
             '<div class="rec-actions">' +
               '<span class="rec-edit" data-id="' + r.id + '" title="Editar">✏️</span>' +
               '<button class="rec-toggle' + (done ? ' paid' : '') + '" data-id="' + r.id + '" type="button">' + (done ? '✓ Hecho' : 'Pendiente') + '</button>' +
             '</div>' +
           '</div>';
  }).join('');
  box.querySelectorAll('.rec-toggle').forEach(b=>{
    b.addEventListener('click', ()=> toggleReminderDone(b.getAttribute('data-id')));
  });
  box.querySelectorAll('.rec-edit').forEach(b=>{
    b.addEventListener('click', ()=> openRemForm(b.getAttribute('data-id')));
  });
}

function renderRemCatGrid(){
  const grid = document.getElementById('remCatGrid');
  grid.innerHTML = '';
  allCategories().forEach(cat=>{
    const btn = document.createElement('div');
    btn.className = 'cat-btn' + (remSelCat === cat.id ? ' selected' : '');
    btn.innerHTML = '<span class="icon">' + cat.icon + '</span>' + cat.name;
    btn.onclick = ()=>{ remSelCat = cat.id; renderRemCatGrid(); };
    grid.appendChild(btn);
  });
}

function showRemList(){
  document.getElementById('remListWrap').style.display = '';
  document.getElementById('remFormWrap').style.display = 'none';
}

function openRemForm(id){
  remEditingId = id;
  const r = id ? reminders.find(x=>x.id === id) : null;
  document.getElementById('remName').value = r ? r.name : '';
  remSelCat = r ? r.category : null;
  renderRemCatGrid();
  document.getElementById('remDeleteBtn').style.display = r ? '' : 'none';
  document.getElementById('remListWrap').style.display = 'none';
  document.getElementById('remFormWrap').style.display = '';
}

function saveRemItem(){
  const name = document.getElementById('remName').value.trim();
  if(!name || !remSelCat){ alert('Completa nombre y categoría.'); return; }
  if(remEditingId){
    const r = reminders.find(x=>x.id === remEditingId);
    if(r){ r.name = name; r.category = remSelCat; }
  } else {
    reminders.push({id:'rem_' + Date.now(), name:name, category:remSelCat, done:{}});
  }
  saveReminders();
  showRemList();
  renderRemindersList();
}

function deleteRemItem(){
  if(!remEditingId) return;
  if(!window.confirm('¿Eliminar este recordatorio? (no borra los gastos ya registrados)')) return;
  reminders = reminders.filter(x=>x.id !== remEditingId);
  saveReminders();
  showRemList();
  renderRemindersList();
}

function showRemPendingBanner(name){
  const b = document.getElementById('remPendingBanner');
  if(!b) return;
  document.getElementById('remPendingText').textContent = '🔔 Registrando: ' + name;
  b.style.display = '';
}
function hideRemPendingBanner(){
  const b = document.getElementById('remPendingBanner');
  if(b) b.style.display = 'none';
}
document.getElementById('remPendingCancel').addEventListener('click', ()=>{
  pendingReminderId = null;
  pendingRecId = null;
  hideRemPendingBanner();
});

function toggleReminderDone(id){
  const r = reminders.find(x=>x.id === id);
  if(!r) return;
  const mk = monthKey(new Date());
  if(r.done[mk]){
    // Estaba hecho -> volver a pendiente. Si había gasto registrado, ofrecer quitarlo.
    const linked = r.done[mk];
    delete r.done[mk];
    saveReminders();
    if(typeof linked === 'string'){
      if(window.confirm('¿Quitar también el gasto que se había registrado en tus movimientos?')){
        expenses = expenses.filter(e=>e.id !== linked);
        saveExpenses();
        queueDeleteForSheets(linked);
        renderAll();
      }
    }
    renderRemindersList();
  } else {
    // Monto variable: llevar al formulario de "Agregar gasto" con la categoría
    // ya puesta, para que el usuario escriba el monto real de esta vez.
    pendingReminderId = id;
    pendingRecId = null;
    clearAutoDate();
    closeRecurringPage();
    selectedCat = r.category;
    document.getElementById('noteInput').value = r.name;
    renderCats();
    validateForm();
    showRemPendingBanner(r.name);
    window.scrollTo({top:0, behavior:'smooth'});
    document.getElementById('amountInput').focus();
  }
}

document.getElementById('recurringBtn').addEventListener('click', openRecurringPage);
document.getElementById('recBack').addEventListener('click', closeRecurringPage);
document.getElementById('recurringAddBtn').addEventListener('click', ()=> openRecForm(null));
document.getElementById('recDeleteBtn').addEventListener('click', deleteRecItem);
document.getElementById('recName').addEventListener('input', updateRecDoneBtn);
document.getElementById('recCancelBtn').addEventListener('click', ()=>{ autoSaveRecItem(); showRecList(); renderRecurringList(); });
['recName','recAmount','recDayFrom','recDayTo'].forEach(fid=>{
  document.getElementById(fid).addEventListener('change', autoSaveRecItem);
});
document.getElementById('remAddBtn').addEventListener('click', ()=> openRemForm(null));
document.getElementById('remSaveBtn').addEventListener('click', saveRemItem);
document.getElementById('remDeleteBtn').addEventListener('click', deleteRemItem);
document.getElementById('remCancelBtn').addEventListener('click', ()=>{ showRemList(); renderRemindersList(); });
document.querySelectorAll('#recSubtabs .cg-tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('#recSubtabs .cg-tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.getAttribute('data-tab');
    document.getElementById('recFixedSection').style.display = tab === 'fixed' ? '' : 'none';
    document.getElementById('remSection').style.display = tab === 'reminders' ? '' : 'none';
    document.getElementById('recTitle').textContent = tab === 'fixed' ? 'Gastos fijos' : 'Gastos recurrentes';
    if(tab === 'fixed'){ showRecList(); renderRecurringList(); }
    else{ showRemList(); renderRemindersList(); }
  });
});
/* ---------- Resumen del año (página completa) ----------
   Año CALENDARIO: muestra los meses de ese año, desde el primero con datos
   hasta el actual (si es el año en curso). Los totales por mes son NETOS
   (descuentan cashback, igual que la pantalla principal, para que los números
   coincidan con lo que ve a diario). El donut por categoría es BRUTO — el
   cashback no pertenece a ninguna categoría — y si hubo cashback se aclara en
   el resumen. El mes en curso se marca y se compara contra el MISMO tramo de
   días de los otros meses, para que no se vea bajo artificialmente. */
let yearView = new Date().getFullYear();
let yearScope = null;     // grupo dentro del resumen (null = Todos)
let yearActiveCat = null; // categoría elegida en el donut del año

// Gastos en efectivo (sin productos) de un mes, por grupo y opcionalmente
// hasta cierto día del mes.
function yearMonthExpenses(year, month, groupId, upToDay){
  return expenses.filter(e=>{
    if(isStockMovement(e)) return false;
    if(groupId && !expenseInGroup(e, groupId)) return false;
    const d = new Date(e.date);
    if(d.getFullYear() !== year || d.getMonth() !== month) return false;
    if(upToDay != null && d.getDate() > upToDay) return false;
    return true;
  });
}
function yearMonthNet(year, month, groupId){
  const list = yearMonthExpenses(year, month, groupId);
  if(list.length === 0) return 0;
  return netTotalDetailed(list, year, month).net;
}
function yearMonthGross(year, month, groupId, upToDay){
  return yearMonthExpenses(year, month, groupId, upToDay).reduce((s,e)=> s + e.amount, 0);
}

function openYearPage(){
  yearView = viewYear;
  yearScope = activeGroup;
  yearActiveCat = null;
  const page = document.getElementById('yearPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
  renderYear();
}
function closeYearPage(){
  const page = document.getElementById('yearPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
}

function renderYearScope(){
  const box = document.getElementById('yearScopeOpts');
  const row = document.getElementById('yearScopeRow');
  if(!box || !row) return;
  if(catGroups.length === 0){ row.style.display = 'none'; box.innerHTML = ''; return; }
  row.style.display = '';
  let html = '<div class="gt-opt' + (!yearScope ? ' selected' : '') + '" data-g="">Todos</div>';
  catGroups.forEach(g=>{
    html += '<div class="gt-opt' + (yearScope === g.id ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.onclick = ()=>{ yearScope = el.getAttribute('data-g') || null; yearActiveCat = null; renderYear(); };
  });
}

// Meses del año a mostrar: del primero con datos hasta el último con datos
// (o hasta el mes actual, si es el año en curso).
function yearSeries(){
  const now = new Date();
  const isCurrentYear = yearView === now.getFullYear();
  let first = -1, lastWith = -1;
  for(let m = 0; m <= 11; m++){
    if(yearMonthExpenses(yearView, m, yearScope).length > 0){
      if(first === -1) first = m;
      lastWith = m;
    }
  }
  if(first === -1){
    if(isCurrentYear) return [{month: now.getMonth(), v:0, gross:0, inProgress:true}];
    return [];
  }
  const end = isCurrentYear ? Math.max(lastWith, now.getMonth()) : lastWith;
  const out = [];
  for(let m = first; m <= end; m++){
    out.push({
      month: m,
      v: yearMonthNet(yearView, m, yearScope),
      gross: yearMonthGross(yearView, m, yearScope),
      inProgress: isCurrentYear && m === now.getMonth()
    });
  }
  return out;
}

function yearMonthName(m){
  return cap(new Date(yearView, m, 1).toLocaleDateString('es-PE', {month:'long'}));
}

function renderYear(){
  const page = document.getElementById('yearPage');
  if(!page || !page.classList.contains('open')) return;
  document.getElementById('yearLabel').textContent = String(yearView);
  const yn = document.getElementById('yearNext');
  if(yn) yn.disabled = yearView >= Math.floor(maxViewIndex() / 12);
  renderYearScope();

  const now = new Date();
  const series = yearSeries();
  const scopeName = yearScope ? ((catGroups.find(x=>x.id===yearScope)||{}).name || 'grupo') : 'Todos';
  const totalNet = series.reduce((s,x)=> s + x.v, 0);
  const totalGross = series.reduce((s,x)=> s + x.gross, 0);
  const recovered = totalGross - totalNet;
  const withData = series.filter(s=> s.gross > 0).length;

  let sumHtml = '<div class="year-scope-line">' + scopeName + ' · ' + yearView + '</div>' +
    '<div class="year-total">S/ ' + fmt(totalNet) + '</div>' +
    '<div class="year-total-sub">' + withData + (withData === 1 ? ' mes con registro' : ' meses con registro') + '</div>';
  if(recovered > 0.005){
    sumHtml += '<div class="year-total-sub">Bruto S/ ' + fmt(totalGross) + ' · 💰 recuperaste S/ ' + fmt(recovered) + ' de cashback</div>';
  }
  document.getElementById('yearSummary').innerHTML = sumHtml;

  // Bloque del mes en curso: comparación contra el MISMO tramo de días.
  const curEl = document.getElementById('yearCurrent');
  const cur = series.find(s=> s.inProgress);
  if(cur){
    const today = now.getDate();
    const curWindow = yearMonthGross(yearView, cur.month, yearScope, today);
    const others = series.filter(s=> !s.inProgress && s.gross > 0).map(s=> ({year: yearView, month: s.month}));
    // A principios de año hay pocos meses cerrados dentro del mismo año (en enero, ninguno):
    // se completa con los últimos meses del año anterior (dic, nov, oct...) hasta tener 3.
    let delAnterior = [];
    for(let k = 1; others.length + delAnterior.length < 3 && k <= 12; k++){
      const idx = yearView * 12 + cur.month - k; // k meses antes del mes en curso
      const y = Math.floor(idx / 12), m = idx % 12;
      if(y >= yearView) continue; // los de este mismo año ya están en `others`
      if(yearMonthGross(y, m, yearScope) > 0) delAnterior.push({year: y, month: m});
    }
    let html = '<div class="year-cur-title">📌 ' + yearMonthName(cur.month) + ' está en curso (día ' + today + ')</div>';
    const comparar = others.concat(delAnterior);
    const avgWindow = comparar.length
      ? comparar.reduce((s,o)=> s + yearMonthGross(o.year, o.month, yearScope, today), 0) / comparar.length
      : 0;
    const nota = delAnterior.length
      ? ' (incluye ' + delAnterior.map(o=> new Date(o.year, o.month, 1).toLocaleDateString('es-PE', {month:'short'}).replace('.','')).join(', ') + ' de ' + delAnterior[0].year + ')'
      : '';
    if(avgWindow > 0.005){
      const pct = (curWindow - avgWindow) / avgWindow * 100;
      const up = pct >= 0;
      html += '<div class="year-cur-body">En el mismo tramo (día 1–' + today + ') vas <b>S/ ' + fmt(curWindow) +
        '</b>; los otros meses promediaron <b>S/ ' + fmt(avgWindow) + '</b>' + nota + ' ' +
        '<span class="year-cur-pct ' + (up ? 'up' : 'down') + '">' + (up ? '▲ +' : '▼ −') + Math.abs(pct).toFixed(0) + '%</span></div>';
    } else {
      html += '<div class="year-cur-body">Vas S/ ' + fmt(curWindow) + ' en lo que va del mes.</div>';
    }
    curEl.innerHTML = html;
    curEl.style.display = '';
  } else {
    curEl.innerHTML = '';
    curEl.style.display = 'none';
  }

  // Barras mes a mes + lista con montos (ambas llevan al mes en la pantalla principal).
  const barsBox = document.getElementById('yearMonthsBars');
  const listBox = document.getElementById('yearMonthsList');
  if(series.length === 0){
    barsBox.innerHTML = '';
    listBox.innerHTML = '<div class="empty">Sin gastos registrados en ' + yearView + '.</div>';
  } else {
    const maxV = Math.max(...series.map(s=>s.v), 1);
    barsBox.innerHTML = series.map(s=>{
      const h = s.v > 0 ? Math.max(s.v / maxV * 100, 4) : 2;
      const lbl = new Date(yearView, s.month, 1).toLocaleDateString('es-PE', {month:'short'}).replace('.','');
      return '<div class="mbar sim-mbar' + (s.inProgress ? ' current' : '') + '" data-month="' + s.month + '">' +
               '<div class="col" style="height:' + h + '%"></div>' +
               '<div class="mlbl">' + lbl + '</div>' +
             '</div>';
    }).join('');
    listBox.innerHTML = [...series].reverse().map(s=>
      '<div class="ml-row' + (s.inProgress ? ' current' : '') + '" data-month="' + s.month + '">' +
        '<span class="ml-name">' + yearMonthName(s.month) + (s.inProgress ? ' <span class="year-inprogress">en curso</span>' : '') + '</span>' +
        '<span class="ml-amt">S/ ' + fmt(s.v) + '</span>' +
      '</div>'
    ).join('');
    const goMonth = (el)=>{
      viewYear = yearView;
      viewMonth = parseInt(el.getAttribute('data-month'), 10);
      renderAll();
      closeYearPage();
    };
    barsBox.querySelectorAll('.sim-mbar').forEach(el=> el.addEventListener('click', ()=> goMonth(el)));
    listBox.querySelectorAll('.ml-row').forEach(el=> el.addEventListener('click', ()=> goMonth(el)));
  }

  renderYearDonut(series);
  renderYearHighlights(series);
  renderYearBudget(series);
}

// Donut por categoría de TODO el año (bruto). Tocar un segmento lo enfoca.
function renderYearDonut(series){
  const svg = document.getElementById('yearDonutSvg');
  const legend = document.getElementById('yearDonutLegend');
  const labelEl = document.getElementById('yearDonutLabel');
  const value = document.getElementById('yearDonutValue');
  const pctEl = document.getElementById('yearDonutPct');
  if(!svg) return;
  const byCat = {};
  series.forEach(s=>{
    yearMonthExpenses(yearView, s.month, yearScope).forEach(e=>{
      byCat[e.category] = (byCat[e.category] || 0) + e.amount;
    });
  });
  const rows = Object.keys(byCat)
    .map(id=>{ const c = catById(id) || {id:id, icon:'🗂️', name:'Otros'}; return {id:id, icon:c.icon, name:c.name, total:byCat[id]}; })
    .filter(r=> r.total > 0)
    .sort((a,b)=> b.total - a.total);
  const grand = rows.reduce((s,r)=> s + r.total, 0);
  if(yearActiveCat && !rows.some(r=>r.id === yearActiveCat)) yearActiveCat = null;

  const setCenter = ()=>{
    if(yearActiveCat){
      const row = rows.find(r=>r.id === yearActiveCat);
      labelEl.textContent = row.icon + ' ' + row.name;
      fitDonutValue(value, fmt(row.total), true);
      if(pctEl) pctEl.textContent = (row.total/grand*100).toFixed(1) + '% del año';
    } else {
      labelEl.textContent = 'Total';
      fitDonutValue(value, fmt(grand), false);
      if(pctEl) pctEl.textContent = '';
    }
  };

  if(grand === 0){
    svg.innerHTML = '';
    legend.innerHTML = '<div class="sim-donut-empty">Sin gastos en ' + yearView + '.</div>';
    labelEl.textContent = 'Total';
    fitDonutValue(value, fmt(0), false);
    if(pctEl) pctEl.textContent = '';
    return;
  }

  const cx = 60, cy = 60, r = 46, C = 2 * Math.PI * r;
  let offset = 0, segs = '';
  rows.forEach(row=>{
    const len = row.total / grand * C;
    const active = yearActiveCat === row.id;
    segs += '<circle class="seg' + (active ? ' active' : '') + '" data-cat="' + row.id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + categoryDotColor(row.id) + '" stroke-width="14" stroke-dasharray="' + len + ' ' + (C - len) + '" stroke-dashoffset="' + (-offset) + '"></circle>';
    offset += len;
  });
  svg.innerHTML = segs;
  legend.innerHTML = rows.map(row=>{
    const active = yearActiveCat === row.id;
    return '<div class="leg' + (active ? ' active' : '') + '" data-cat="' + row.id + '"><span class="dot" style="background:' + categoryDotColor(row.id) + '"></span>' + row.name + ' <span class="leg-amt">S/ ' + fmt(row.total) + '</span></div>';
  }).join('');
  setCenter();
  const pick = (id)=>{ yearActiveCat = (yearActiveCat === id) ? null : id; renderYearDonut(series); };
  svg.querySelectorAll('.seg').forEach(el=> el.addEventListener('click', ()=> pick(el.getAttribute('data-cat'))));
  legend.querySelectorAll('.leg').forEach(el=> el.addEventListener('click', ()=> pick(el.getAttribute('data-cat'))));
}

// Destacados: mes más caro/barato, promedio, variación del último mes cerrado,
// categoría con más gasto y cuál subió/bajó más entre los dos últimos cerrados.
function renderYearHighlights(series){
  const box = document.getElementById('yearHighlights');
  if(!box) return;
  const closed = series.filter(s=> !s.inProgress && s.v > 0);
  const rows = [];
  if(closed.length > 0){
    const most = closed.reduce((a,b)=> b.v > a.v ? b : a);
    const avg = closed.reduce((s,x)=> s + x.v, 0) / closed.length;
    rows.push(['📈 Mes más caro', yearMonthName(most.month) + ' · S/ ' + fmt(most.v)]);
    if(closed.length > 1){
      const least = closed.reduce((a,b)=> b.v < a.v ? b : a);
      rows.push(['📉 Mes más barato', yearMonthName(least.month) + ' · S/ ' + fmt(least.v)]);
    }
    rows.push(['📊 Promedio mensual', 'S/ ' + fmt(avg) + ' (' + closed.length + (closed.length === 1 ? ' mes cerrado' : ' meses cerrados') + ')']);
    if(closed.length > 1){
      const last = closed[closed.length-1], prev = closed[closed.length-2];
      const diff = prev.v > 0 ? (last.v - prev.v) / prev.v * 100 : 0;
      const up = diff >= 0;
      rows.push([(up ? '⬆️' : '⬇️') + ' ' + yearMonthName(last.month) + ' vs ' + yearMonthName(prev.month),
        (up ? '+' : '−') + Math.abs(diff).toFixed(0) + '% (S/ ' + fmt(last.v) + ' vs S/ ' + fmt(prev.v) + ')']);
    }
  }
  const byCat = {};
  series.forEach(s=> yearMonthExpenses(yearView, s.month, yearScope).forEach(e=>{ byCat[e.category] = (byCat[e.category]||0) + e.amount; }));
  const catRows = Object.keys(byCat).map(id=>({id:id, total:byCat[id]})).sort((a,b)=> b.total - a.total);
  const grand = catRows.reduce((s,r)=> s + r.total, 0);
  if(catRows.length > 0 && grand > 0){
    const top = catRows[0];
    const c = catById(top.id) || {icon:'🗂️', name:'Otros'};
    rows.push(['🏆 Categoría con más gasto', c.icon + ' ' + c.name + ' · S/ ' + fmt(top.total) + ' (' + (top.total/grand*100).toFixed(0) + '%)']);
  }
  if(closed.length > 1){
    const last = closed[closed.length-1], prev = closed[closed.length-2];
    const catDiff = {};
    yearMonthExpenses(yearView, last.month, yearScope).forEach(e=>{ catDiff[e.category] = (catDiff[e.category]||0) + e.amount; });
    yearMonthExpenses(yearView, prev.month, yearScope).forEach(e=>{ catDiff[e.category] = (catDiff[e.category]||0) - e.amount; });
    const diffs = Object.keys(catDiff).map(id=>({id:id, d:catDiff[id]})).filter(x=> Math.abs(x.d) > 0.005);
    if(diffs.length > 0){
      const up = diffs.reduce((a,b)=> b.d > a.d ? b : a);
      const down = diffs.reduce((a,b)=> b.d < a.d ? b : a);
      if(up.d > 0){
        const c = catById(up.id) || {icon:'🗂️', name:'Otros'};
        rows.push(['⬆️ La que más subió', c.icon + ' ' + c.name + ' · +S/ ' + fmt(up.d) + ' vs ' + yearMonthName(prev.month)]);
      }
      if(down.d < 0){
        const c = catById(down.id) || {icon:'🗂️', name:'Otros'};
        rows.push(['⬇️ La que más bajó', c.icon + ' ' + c.name + ' · −S/ ' + fmt(Math.abs(down.d)) + ' vs ' + yearMonthName(prev.month)]);
      }
    }
  }
  box.innerHTML = rows.length
    ? rows.map(r=> '<div class="year-hl-row"><span class="year-hl-k">' + r[0] + '</span><span class="year-hl-v">' + r[1] + '</span></div>').join('')
    : '<div class="empty">Aún no hay meses cerrados para comparar en ' + yearView + '.</div>';
}

// Avisos: meses donde se pasó del presupuesto general/de grupo, y categorías
// que se pasaron de su tope en algún mes del año.
function renderYearBudget(series){
  const box = document.getElementById('yearBudget');
  if(!box) return;
  const rows = [];
  const budgetKey = yearScope ? yearScope : 'general';
  series.forEach(s=>{
    const bucket = monthBudgets[budgetMonthKey(yearView, s.month)];
    const limit = (bucket && bucket[budgetKey] > 0) ? bucket[budgetKey] : null;
    if(limit != null && s.v > limit){
      rows.push(['⚠️ ' + yearMonthName(s.month) + (s.inProgress ? ' (en curso)' : ''),
        'Te pasaste S/ ' + fmt(s.v - limit) + ' — S/ ' + fmt(s.v) + ' de S/ ' + fmt(limit)]);
    }
  });
  series.forEach(s=>{
    const catBucket = categoryBudgets[budgetMonthKey(yearView, s.month)];
    if(!catBucket) return;
    const monthList = yearMonthExpenses(yearView, s.month, yearScope);
    Object.keys(catBucket).forEach(catId=>{
      const limit = catBucket[catId];
      if(!(limit >= 0)) return;
      const spent = monthList.filter(e=> e.category === catId).reduce((a,e)=> a + e.amount, 0);
      if(spent > limit){
        const c = catById(catId) || {icon:'🗂️', name:'Otros'};
        rows.push(['⚠️ ' + c.icon + ' ' + c.name + ' · ' + yearMonthName(s.month),
          'Te pasaste S/ ' + fmt(spent - limit) + ' — S/ ' + fmt(spent) + ' de S/ ' + fmt(limit)]);
      }
    });
  });
  box.innerHTML = rows.length
    ? rows.map(r=> '<div class="year-hl-row over"><span class="year-hl-k">' + r[0] + '</span><span class="year-hl-v">' + r[1] + '</span></div>').join('')
    : '<div class="year-ok">✅ No te pasaste de ningún presupuesto en ' + yearView + '.</div>';
}

// El 🗓️ abre un menú chico: Resumen del mes o Resumen del año.
document.getElementById('yearBtn').addEventListener('click', (e)=>{
  e.stopPropagation();
  document.getElementById('resumenMenu').classList.toggle('open');
});
document.addEventListener('click', (e)=>{
  const menu = document.getElementById('resumenMenu');
  if(menu && !menu.contains(e.target)) menu.classList.remove('open');
});
document.getElementById('optResumenMes').addEventListener('click', ()=>{
  document.getElementById('resumenMenu').classList.remove('open');
  openMonthPage();
});
document.getElementById('optResumenAnio').addEventListener('click', ()=>{
  document.getElementById('resumenMenu').classList.remove('open');
  openYearPage();
});
document.getElementById('yearBack').addEventListener('click', closeYearPage);
document.getElementById('yearPrev').addEventListener('click', ()=>{ yearView--; yearActiveCat = null; renderYear(); });
document.getElementById('yearNext').addEventListener('click', ()=>{
  if(yearView >= Math.floor(maxViewIndex() / 12)) return; // no más allá del último año al que se puede navegar
  yearView++; yearActiveCat = null; renderYear();
});

/* ---------- Resumen del mes (página completa) ----------
   Responde la pregunta de "¿cuánto llevo en cada categoría y hasta cuánto
   puedo gastar?": el tope del mes con su ritmo, una barra por categoría con lo
   que le queda, y un bloque de recomendaciones que dice de dónde recortar
   cuando una categoría se pasó. Los topes por categoría son los mismos que se
   ponen dentro de cada categoría (⚙️), y el del mes el del 🎯. */
let msYear = 0, msMonth = 0, msScope = null;

function msCatBucket(){ return categoryBudgets[budgetMonthKey(msYear, msMonth)] || {}; }
// Tope del mes para lo que se esté viendo (general en "Todos", o el del grupo).
function msMonthLimit(){
  const b = monthBudgets[budgetMonthKey(msYear, msMonth)] || {};
  const v = b[msScope || 'general'];
  return (v > 0) ? v : null;
}
// Topes por grupo que existen este mes (para avisar en "Todos" que están ahí).
function msOtherGroupLimits(){
  const b = monthBudgets[budgetMonthKey(msYear, msMonth)] || {};
  return catGroups.filter(g=> b[g.id] > 0).map(g=> ({name: g.name, limit: b[g.id]}));
}
// Días del mes y cuántos van corridos (el mes en curso cuenta hasta hoy).
function msDays(year, month){
  if(year === undefined){ year = msYear; month = msMonth; }
  const total = new Date(year, month + 1, 0).getDate();
  const hoy = new Date();
  const enCurso = (hoy.getFullYear() === year && hoy.getMonth() === month);
  return {total: total, corridos: enCurso ? hoy.getDate() : total, enCurso: enCurso};
}
// Una fila por categoría: las que tienen gasto este mes y las que tienen tope.
function msRows(){
  const bucket = msCatBucket();
  const gastado = {};
  yearMonthExpenses(msYear, msMonth, msScope).forEach(e=>{
    gastado[e.category] = (gastado[e.category] || 0) + e.amount;
  });
  const g = msScope ? catGroups.find(x=>x.id === msScope) : null;
  const ids = {};
  Object.keys(gastado).forEach(id=> ids[id] = true);
  Object.keys(bucket).forEach(id=>{
    // Con un grupo activo, solo sus categorías (las de otros grupos no aplican).
    if(!g || g.cats.indexOf(id) !== -1) ids[id] = true;
  });
  return Object.keys(ids).map(id=>{
    const c = catById(id) || {icon:'🗂️', name:'Otros'};
    const limit = (bucket[id] != null) ? bucket[id] : null;
    const spent = gastado[id] || 0;
    return {id: id, icon: c.icon, name: c.name, spent: spent, limit: limit,
            resto: (limit != null) ? (limit - spent) : null};
  });
}
// Primero lo que se pasó, después lo más apretado, y al final lo que no tiene tope.
function msSortRows(rows){
  return rows.slice().sort((a,b)=>{
    const ao = (a.limit != null && a.spent > a.limit) ? 1 : 0;
    const bo = (b.limit != null && b.spent > b.limit) ? 1 : 0;
    if(ao !== bo) return bo - ao;
    if(ao === 1) return (b.spent - b.limit) - (a.spent - a.limit);
    const at = (a.limit != null) ? 1 : 0, bt = (b.limit != null) ? 1 : 0;
    if(at !== bt) return bt - at;
    if(at === 1){
      const ap = a.limit > 0 ? a.spent / a.limit : (a.spent > 0 ? 9 : 0);
      const bp = b.limit > 0 ? b.spent / b.limit : (b.spent > 0 ? 9 : 0);
      return bp - ap;
    }
    return b.spent - a.spent;
  });
}
function msScopeName(){
  if(!msScope) return 'todos tus gastos';
  const g = catGroups.find(x=>x.id === msScope);
  return g ? g.name : 'grupo';
}
function renderMsScope(){
  const box = document.getElementById('msScopeOpts');
  const row = document.getElementById('msScopeRow');
  if(!box) return;
  if(catGroups.length === 0){ if(row) row.style.display = 'none'; return; }
  if(row) row.style.display = '';
  let html = '<div class="gt-opt' + (!msScope ? ' selected' : '') + '" data-g="">Todos</div>';
  catGroups.forEach(g=>{
    html += '<div class="gt-opt' + (msScope === g.id ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.addEventListener('click', ()=>{
      msScope = el.getAttribute('data-g') || null;
      renderMonthSummary();
    });
  });
}
// Bloque de arriba: total del mes, tope si lo hay, cuánto queda, ritmo diario y
// proyección a fin de mes con el ritmo que llevas.
// Gastos fijos (los del 🔁) de este mes, separados en dos: los ids de los gastos
// que YA se registraron desde un recurrente —para poder sacarlos del ritmo del
// día a día— y lo que todavía falta pagar.
// El ritmo diario se ensuciaba con pagos grandes y de una sola vez (la cuota del
// Yape, un servicio): dividir TODO entre los días corridos daba una proyección
// inflada. Ahora el ritmo sale solo del gasto suelto, y los fijos pendientes se
// suman aparte porque son plata que ya se sabe que va a salir.
function msFixedThisMonth(){
  const mk = budgetMonthKey(msYear, msMonth);
  const pagadosIds = {};
  let pendientes = 0;
  const nombres = [];
  const g = msScope ? catGroups.find(x=>x.id === msScope) : null;
  // Un mes que ya pasó no "debe" fijos: solo se marcan pagados en el mes en curso,
  // así que al cambiar de mes (o de año) los del mes anterior quedaban como
  // "te falta pagar" para siempre.
  const hoy = new Date();
  const mesPasado = msYear < hoy.getFullYear() || (msYear === hoy.getFullYear() && msMonth < hoy.getMonth());
  (typeof recurring !== 'undefined' ? recurring : []).forEach(r=>{
    if(g && g.cats.indexOf(r.category) === -1) return; // no es de este grupo
    const p = r.paid ? r.paid[mk] : null;
    if(p){
      if(typeof p === 'string') pagadosIds[p] = true; // gasto real enlazado
    } else if(!mesPasado){
      pendientes += (r.amount || 0);
      nombres.push(r.name);
    }
  });
  return {pagadosIds: pagadosIds, pendientes: pendientes, nombres: nombres};
}
function renderMsTop(){
  const box = document.getElementById('msTop');
  if(!box) return;
  const lista = yearMonthExpenses(msYear, msMonth, msScope);
  const gasto = lista.reduce((s,e)=> s + e.amount, 0);
  const limit = msMonthLimit();
  const d = msDays();
  const fijos = msFixedThisMonth();
  const sueltoHastaHoy = lista.filter(e=> !fijos.pagadosIds[e.id]).reduce((s,e)=> s + e.amount, 0);
  const porDia = d.corridos > 0 ? sueltoHastaHoy / d.corridos : 0;
  const diasQueFaltan = Math.max(0, d.total - d.corridos);
  const proy = gasto + porDia * diasQueFaltan + fijos.pendientes;
  const notas = [];
  let barra = '';
  if(limit != null){
    const pct = limit > 0 ? gasto / limit * 100 : (gasto > 0 ? 100 : 0);
    const estado = pct >= 100 ? 'over' : (pct >= 80 ? 'warn' : '');
    barra = '<div class="ms-track"><div class="ms-fill ' + estado + '" style="width:' + Math.min(pct, 100) + '%"></div></div>';
    const resto = limit - gasto;
    if(resto >= 0){
      notas.push('Te quedan <b>S/ ' + fmt(resto) + '</b> de tu tope del mes.');
      if(d.enCurso){
        const faltan = Math.max(1, d.total - d.corridos + 1);
        const libre = resto - fijos.pendientes;
        notas.push('Quedan <b>' + faltan + ' día' + (faltan === 1 ? '' : 's') + '</b>: puedes gastar <b>S/ ' + fmt(Math.max(0, libre) / faltan) + '</b> por día' +
          (fijos.pendientes > 0 ? ' (ya descontando los fijos que faltan)' : ' sin pasarte') + '.');
      }
    } else {
      notas.push('Te pasaste del tope del mes por <b>S/ ' + fmt(Math.abs(resto)) + '</b>.');
    }
  } else {
    barra = '<div class="ms-track"><div class="ms-fill none" style="width:100%"></div></div>';
    notas.push('No tienes tope para ' + (msScope ? '"' + msScopeName() + '"' : 'este mes') + '. Ponlo con el 🎯 de la pantalla principal y aquí verás cuánto te queda.');
    const otros = msOtherGroupLimits();
    if(!msScope && otros.length){
      notas.push('Sí tienes tope por grupo: ' + otros.map(o=> o.name + ' S/ ' + fmt(o.limit)).join(' · ') + '. Cámbialo en "Ver" aquí arriba.');
    }
  }
  // Proyección y fijos pendientes: valen con tope y sin tope.
  if(d.enCurso && d.corridos > 0){
    const partes = [];
    if(porDia > 0.005) partes.push('S/ ' + fmt(porDia) + '/día de gasto suelto');
    if(fijos.pendientes > 0) partes.push('S/ ' + fmt(fijos.pendientes) + ' de fijos que faltan');
    notas.push('Cerrarías el mes en <b>S/ ' + fmt(proy) + '</b>' +
      (partes.length ? ' (' + partes.join(' + ') + ')' : '') +
      (limit != null ? ' · tope S/ ' + fmt(limit) : '') + '.');
  }
  if(fijos.pendientes > 0){
    const nombres = fijos.nombres.slice(0, 3).join(', ') + (fijos.nombres.length > 3 ? ' y ' + (fijos.nombres.length - 3) + ' más' : '');
    notas.push('🔁 Te falta pagar <b>S/ ' + fmt(fijos.pendientes) + '</b> de gastos fijos: ' + nombres + '.');
  }
  box.innerHTML =
    '<div class="ms-top-card">' +
      '<div class="ms-top-head">' +
        '<span class="ms-top-spent">S/ ' + fmt(gasto) + '</span>' +
        '<span class="ms-top-of">' + (limit != null ? 'de S/ ' + fmt(limit) : 'gastado') + '</span>' +
      '</div>' + barra +
      '<div class="ms-top-notes">' + notas.map(n=> '<span>' + n + '</span>').join('') + '</div>' +
    '</div>';
}
function renderMsCats(rows){
  const box = document.getElementById('msCats');
  if(!box) return;
  if(rows.length === 0){
    box.innerHTML = '<div class="empty">Todavía no hay gastos ni topes en este mes.</div>';
    return;
  }
  box.innerHTML = msSortRows(rows).map(r=>{
    let derecha, estado = '', pct;
    if(r.limit == null){
      derecha = '<span class="ms-row-right">sin tope</span>';
      pct = 0; estado = 'none';
    } else {
      pct = r.limit > 0 ? r.spent / r.limit * 100 : (r.spent > 0 ? 100 : 0);
      if(r.resto < 0){
        derecha = '<span class="ms-row-right over">te pasaste S/ ' + fmt(Math.abs(r.resto)) + '</span>';
        estado = 'over';
      } else {
        const clase = pct >= 80 ? 'warn' : 'ok';
        derecha = '<span class="ms-row-right ' + clase + '">quedan S/ ' + fmt(r.resto) + '</span>';
        estado = pct >= 80 ? 'warn' : '';
      }
    }
    const montos = r.limit != null
      ? 'S/ ' + fmt(r.spent) + ' de S/ ' + fmt(r.limit) + ' · ' + Math.round(pct) + '%'
      : 'S/ ' + fmt(r.spent) + ' gastados';
    return '<div class="ms-row" data-cat="' + r.id + '">' +
      '<div class="ms-row-head"><span>' + r.icon + '</span>' +
      '<span class="ms-row-name">' + r.name + '</span>' + derecha +
      (r.limit != null && r.resto < 0 ? '<button type="button" class="ms-cover-btn" data-cat="' + r.id + '" aria-label="Cubrir lo que te pasaste en ' + r.name + '">Cubrir</button>' : '') + '</div>' +
      '<div class="ms-row-amts">' + montos + '</div>' +
      '<div class="ms-track"><div class="ms-fill ' + estado + '" style="width:' + Math.min(pct, 100) + '%"></div></div>' +
    '</div>';
  }).join('') + '<button type="button" class="ms-move-link" id="msMoveLink">Mover presupuesto entre categorías</button>';
  box.querySelectorAll('.ms-row').forEach(row=>{
    row.addEventListener('click', ()=> msOpenCat(row.getAttribute('data-cat')));
  });
  box.querySelectorAll('.ms-cover-btn').forEach(b=> b.addEventListener('click', e=>{
    e.stopPropagation(); // no abre el detalle de la categoría
    openCubrir(b.getAttribute('data-cat'));
  }));
  document.getElementById('msMoveLink').addEventListener('click', ()=> openCubrir(null));
}
// Abrir la categoría desde el resumen. El detalle se abre ENCIMA del resumen,
// así que al volver con ← se queda en el resumen y no salta a la pantalla
// principal. Si el resumen estaba viendo otro mes u otro grupo, la app se mueve
// a ese mes/grupo primero: el detalle lee viewYear/viewMonth y el grupo activo,
// y así muestra exactamente lo mismo que la fila que tocaste.
function msOpenCat(catId){
  if(!catId) return;
  if(viewYear !== msYear || viewMonth !== msMonth || activeGroup !== msScope){
    viewYear = msYear; viewMonth = msMonth; activeGroup = msScope;
    renderCatGroups();
    renderAll();
  }
  openCategoryDetail(catId);
}
// Recomendaciones: de dónde recortar para compensar lo que se pasó, repartido
// en proporción al margen que le queda a cada categoría (así no se vacía una sola).
function renderMsAdvice(rows){
  const box = document.getElementById('msAdvice');
  if(!box) return;
  const bloques = [];
  const pasadas = rows.filter(r=> r.limit != null && r.resto < 0);
  const conMargen = rows.filter(r=> r.limit != null && r.resto > 0).sort((a,b)=> b.resto - a.resto);
  const exceso = pasadas.reduce((s,r)=> s + Math.abs(r.resto), 0);
  const margen = conMargen.reduce((s,r)=> s + r.resto, 0);
  const sinTope = rows.filter(r=> r.limit == null && r.spent > 0);

  if(pasadas.length){
    const detalle = pasadas.length === 1
      ? pasadas[0].icon + ' ' + pasadas[0].name
      : pasadas.map(r=> r.icon + ' ' + r.name + ' (S/ ' + fmt(Math.abs(r.resto)) + ')').join(', ');
    if(margen >= exceso && exceso > 0){
      // Se recorta de las que más aire tienen, de a una, hasta cubrirlo: una o
      // dos categorías concretas son más fáciles de cumplir que migajas en todas.
      const cortes = [];
      let falta = exceso;
      for(const r of conMargen){
        if(falta <= 0.005 || cortes.length >= 3) break;
        const baja = Math.min(r.resto, falta);
        if(baja < 0.5) continue;
        cortes.push({r: r, baja: baja});
        falta -= baja;
      }
      bloques.push({clase:'bad', html:
        'Te pasaste <b>S/ ' + fmt(exceso) + '</b> en ' + detalle + '.<br>' +
        'Para cuadrar sin romper tu tope, recorta eso de lo que te sobra en las otras:' +
        '<ul>' + cortes.map(x=>
          '<li>' + x.r.icon + ' <b>' + x.r.name + '</b>: baja S/ ' + fmt(x.baja) +
          ' (te quedarían S/ ' + fmt(x.r.resto - x.baja) + ' en vez de S/ ' + fmt(x.r.resto) + ')</li>').join('') +
        '</ul>'});
    } else {
      bloques.push({clase:'bad', html:
        'Te pasaste <b>S/ ' + fmt(exceso) + '</b> en ' + detalle + ' y con lo que te queda en las demás (<b>S/ ' + fmt(margen) + '</b>) no alcanza a cubrirlo. ' +
        'Te faltarían <b>S/ ' + fmt(exceso - margen) + '</b>: o te pasas del mes, o recortas de algo que todavía no tiene tope.'});
    }
  } else if(rows.some(r=> r.limit != null)){
    bloques.push({clase:'good', html:
      'Ninguna categoría se pasó de su tope. Entre todas te queda <b>S/ ' + fmt(margen) + '</b> por gastar.'});
  }

  if(conMargen.length && !pasadas.length){
    bloques.push({clase:'info', html:
      'Donde más aire tienes: ' +
      conMargen.slice(0, 3).map(r=> r.icon + ' <b>' + r.name + '</b> S/ ' + fmt(r.resto)).join(' · ') + '.'});
  }

  // El tope del mes manda sobre la suma de los topes por categoría.
  const limitMes = msMonthLimit();
  if(limitMes != null){
    const gasto = yearMonthGross(msYear, msMonth, msScope);
    if(gasto <= limitMes && pasadas.length){
      bloques.push({clase:'info', html:
        'Ojo: aunque te hayas pasado por categoría, del tope del mes todavía te queda <b>S/ ' + fmt(limitMes - gasto) + '</b>. ' +
        'Puedes dejarlo así y recortar después, o subirle el tope a esa categoría si ya no era realista.'});
    }
  }

  if(sinTope.length){
    bloques.push({clase:'info', html:
      'Sin tope este mes: ' + sinTope.slice(0, 5).map(r=> r.icon + ' ' + r.name + ' (S/ ' + fmt(r.spent) + ')').join(' · ') +
      (sinTope.length > 5 ? ' y ' + (sinTope.length - 5) + ' más' : '') +
      '. Ponles uno desde la categoría (⚙️) y entran en este cálculo.'});
  }

  box.innerHTML = bloques.length
    ? bloques.map(b=> '<div class="ms-adv ' + b.clase + '">' + b.html + '</div>').join('')
    : '<div class="ms-adv info">Pon topes por categoría (entra a una categoría → ⚙️) y aquí te digo cuánto te queda en cada una y de dónde recortar.</div>';
}
function renderMonthSummary(){
  if(!document.getElementById('msLabel')) return;
  const nombre = new Date(msYear, msMonth, 1).toLocaleDateString('es-PE', {month:'long', year:'numeric'});
  document.getElementById('msLabel').textContent = cap(nombre);
  const next = document.getElementById('msNext');
  const hoy = new Date();
  const esFuturo = (msYear > hoy.getFullYear()) || (msYear === hoy.getFullYear() && msMonth >= hoy.getMonth());
  if(next) next.disabled = esFuturo;
  renderMsScope();
  const rows = msRows();
  renderMsTop();
  renderMsBalance();
  renderMsCats(rows);
  renderMsAdvice(rows);
}
function openMonthPage(){
  msYear = viewYear; msMonth = viewMonth; msScope = activeGroup;
  const page = document.getElementById('monthPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
  renderMonthSummary();
}
function closeMonthPage(){
  const page = document.getElementById('monthPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
}
document.getElementById('monthBack').addEventListener('click', closeMonthPage);
document.getElementById('msPrev').addEventListener('click', ()=>{
  msMonth--; if(msMonth < 0){ msMonth = 11; msYear--; }
  renderMonthSummary();
});
document.getElementById('msNext').addEventListener('click', ()=>{
  const hoy = new Date();
  if(msYear > hoy.getFullYear() || (msYear === hoy.getFullYear() && msMonth >= hoy.getMonth())) return;
  msMonth++; if(msMonth > 11){ msMonth = 0; msYear++; }
  renderMonthSummary();
});

/* ---------- Cuadrar los topes con el presupuesto del mes ----------
   El presupuesto del mes (general o de un grupo, ej. "Personal" S/ 1,800) y los
   topes por categoría son cosas separadas: al subir el tope de una categoría
   (Ropa 129 → 258) la suma de los topes puede pasarse del presupuesto del mes.
   Aquí se DETECTA (aviso en el resumen del mes y un "!" en el 🗓️) y se ayuda a
   cuadrar: subir el presupuesto del mes y/o bajar otras categorías, mirando el
   margen real de cada una (tope − gastado − fijos que faltan) y su ritmo. */
let lastRaisedCat = null; // {id, year, month}: la categoría a la que se le subió el tope por última vez (no se sugiere bajarla)

// Por cada categoría, lo que falta pagar de gastos fijos (🔁) en ese mes; y los ids
// de gastos ya registrados desde un fijo (para sacarlos del ritmo del día a día).
function msFixedByCat(year, month){
  const mk = budgetMonthKey(year, month);
  const pagadosIds = {}, pendByCat = {};
  (typeof recurring !== 'undefined' ? recurring : []).forEach(r=>{
    const p = r.paid ? r.paid[mk] : null;
    if(p){ if(typeof p === 'string') pagadosIds[p] = true; }
    else pendByCat[r.category] = (pendByCat[r.category] || 0) + (r.amount || 0);
  });
  // Un mes que ya pasó no "debe" fijos: solo cuentan en el mes en curso y los futuros.
  const hoy = new Date();
  const pasado = year < hoy.getFullYear() || (year === hoy.getFullYear() && month < hoy.getMonth());
  return {pagadosIds: pagadosIds, pendByCat: pasado ? {} : pendByCat};
}
// Revisión de un mes: una entrada por cada presupuesto (general y/o de grupo) cuyo
// total de topes por categoría pasa el presupuesto.
function msBalanceChecks(year, month){
  const mk = budgetMonthKey(year, month);
  const mb = monthBudgets[mk] || {};
  const cb = categoryBudgets[mk] || {};
  const out = [];
  const sumar = (ids)=> ids.reduce((s,id)=> s + (cb[id] > 0 ? cb[id] : 0), 0);
  if(mb.general > 0){
    const ids = Object.keys(cb);
    const suma = sumar(ids);
    if(suma > mb.general + 0.005) out.push({scope: 'general', name: 'general', limit: mb.general, suma: suma, exceso: suma - mb.general});
  }
  catGroups.forEach(g=>{
    if(!(mb[g.id] > 0)) return;
    const ids = Object.keys(cb).filter(id=> g.cats.indexOf(id) !== -1);
    const suma = sumar(ids);
    if(suma > mb[g.id] + 0.005) out.push({scope: g.id, name: g.name, limit: mb[g.id], suma: suma, exceso: suma - mb[g.id]});
  });
  return out;
}
function renderMsBalance(){
  const box = document.getElementById('msBalance');
  if(!box) return;
  const checks = msBalanceChecks(msYear, msMonth).filter(c=> !msScope ? true : c.scope === msScope);
  if(!checks.length){ box.innerHTML = ''; return; }
  box.innerHTML = checks.map(c=>
    '<div class="ms-balance" data-scope="' + c.scope + '">' +
      '<div class="ms-balance-txt">⚠️ Tus categorías' + (c.scope === 'general' ? '' : ' de ' + c.name) + ' suman <b>S/ ' + fmt(c.suma) + '</b>: ' +
      '<b>S/ ' + fmt(c.exceso) + '</b> más que tu presupuesto' + (c.scope === 'general' ? '' : ' de ' + c.name) + ' de <b>S/ ' + fmt(c.limit) + '</b>.</div>' +
      '<button type="button" class="cd-budget-btn ms-balance-btn">Cuadrar</button>' +
    '</div>').join('');
  box.querySelectorAll('.ms-balance').forEach(el=>{
    el.querySelector('.ms-balance-btn').addEventListener('click', ()=> openCuadrar(el.getAttribute('data-scope')));
  });
}
// "!" sobre el 🗓️ cuando el mes que se está viendo en la pantalla principal no cuadra.
function renderMsAlertBadge(){
  const b = document.getElementById('msAlertBadge');
  if(!b) return;
  b.style.display = msBalanceChecks(viewYear, viewMonth).length ? '' : 'none';
}

// Contexto de un mes/alcance para calcular el margen y el ritmo de cada categoría.
function cqCtx(year, month, g, raisedId){
  return {year: year, month: month, cb: categoryBudgets[budgetMonthKey(year, month)] || {},
          d: msDays(year, month), fx: msFixedByCat(year, month),
          lista: yearMonthExpenses(year, month, g ? g.id : null), raised: raisedId || null};
}
// Una categoría con su tope, gastado, fijos que faltan, cierre proyectado y margen duro
// (tope − gastado − fijos). Sirve también para una sin tope (limit 0).
function cqCatInfo(id, ctx){
  const c = catById(id) || {icon:'🗂️', name:'Otros'};
  const spentList = ctx.lista.filter(e=> e.category === id);
  const spent = spentList.reduce((s,e)=> s + e.amount, 0);
  const suelto = spentList.filter(e=> !ctx.fx.pagadosIds[e.id]).reduce((s,e)=> s + e.amount, 0);
  const fijos = ctx.fx.pendByCat[id] || 0;
  const d = ctx.d;
  const porDia = d.corridos > 0 ? suelto / d.corridos : 0;
  const proy = spent + (d.enCurso ? porDia * Math.max(0, d.total - d.corridos) : 0) + fijos;
  const limit = ctx.cb[id] > 0 ? ctx.cb[id] : 0;
  return {id: id, icon: c.icon, name: c.name, limit: limit, spent: spent, fijos: fijos, proy: proy,
          margen: Math.max(0, limit - spent - fijos), raised: id === ctx.raised};
}
// Margen "a su ritmo": lo que sobra del tope si sigue gastando como hasta ahora.
function cqMargenRitmo(c){ return Math.max(0, c.limit - Math.max(c.spent + c.fijos, c.proy)); }
// Reparte `falta` soles entre varias categorías en proporción a su margen (devuelve {id: baja}).
// Primero usa solo el margen a su ritmo; si no alcanza, el margen duro (puede quedar en ámbar).
function cqReparto(filasTodas, falta){
  const baja = {};
  const set = (c, v)=>{
    v = Math.max(0, Math.min(isFinite(v) ? v : 0, c.margen));
    v = Math.round(v * 100) / 100;
    if(v > 0) baja[c.id] = v; else delete baja[c.id];
  };
  const total = ()=> Object.keys(baja).reduce((s,k)=> s + baja[k], 0);
  const falta0 = Math.round(falta * 100) / 100;
  falta = falta0;
  if(falta <= 0.005) return baja;
  const filas = filasTodas.filter(c=> c.margen >= 1);
  const pasadas = [
    c=> Math.min(c.margen, cqMargenRitmo(c)),
    c=> c.margen - (baja[c.id] || 0)
  ];
  pasadas.forEach(capFn=>{
    if(falta <= 0.005) return;
    const caps = filas.map(c=> ({c: c, cap: Math.floor(capFn(c) + 0.0001)})).filter(x=> x.cap >= 1);
    const tot = caps.reduce((s,x)=> s + x.cap, 0);
    if(tot <= 0) return;
    const quiero = Math.min(falta, tot);
    // Proporcional al margen en soles enteros; lo que sobra por redondeo va de a 1 sol
    // a las de más margen y la última se ajusta para que la suma dé exacta.
    caps.forEach(x=>{ x.dar = Math.min(x.cap, Math.floor(quiero * x.cap / tot)); });
    let resto = Math.round((quiero - caps.reduce((s,x)=> s + x.dar, 0)) * 100) / 100;
    const orden = caps.slice().sort((a,b)=> b.cap - a.cap);
    for(let guard = 0; resto > 0.004 && guard < 1000; guard++){
      let hecho = false;
      for(const x of orden){
        if(resto <= 0.004) break;
        const hueco = x.cap - x.dar;
        if(hueco <= 0) continue;
        const paso = Math.min(1, resto, hueco);
        x.dar += paso; resto = Math.round((resto - paso) * 100) / 100; hecho = true;
      }
      if(!hecho) break;
    }
    caps.forEach(x=>{ set(x.c, (baja[x.c.id] || 0) + x.dar); });
    falta = Math.round((falta0 - total()) * 100) / 100;
  });
  return baja;
}

let cq = null; // estado del panel Cuadrar
function openCuadrar(scope){
  const year = msYear, month = msMonth;
  const mk = budgetMonthKey(year, month);
  const mb = monthBudgets[mk] || {};
  const cb = categoryBudgets[mk] || {};
  const g = scope === 'general' ? null : catGroups.find(x=>x.id === scope);
  if(scope !== 'general' && !g) return;
  const limit = mb[scope] > 0 ? mb[scope] : 0;
  const d = msDays(year, month);
  const fx = msFixedByCat(year, month);
  const raised = (lastRaisedCat && lastRaisedCat.year === year && lastRaisedCat.month === month) ? lastRaisedCat.id : null;
  const ctx = cqCtx(year, month, g, raised);
  const cats = Object.keys(cb).filter(id=> cb[id] > 0 && (!g || g.cats.indexOf(id) !== -1)).map(id=> cqCatInfo(id, ctx));
  const suma = cats.reduce((s,c)=> s + c.limit, 0);
  cq = {scope: scope, year: year, month: month, nombre: g ? g.name : 'general', limit: limit, suma: suma,
        cats: cats, baja: {}, subir: 0, enCurso: d.enCurso};
  // Se ordena por margen (la que se acaba de subir no se ofrece para bajarla).
  cq.filas = cats.filter(c=> !c.raised).sort((a,b)=> b.margen - a.margen);
  const page = document.getElementById('cuadrarPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
  renderCuadrar();
}
function cqBajasTotal(){ return cq.cats.reduce((s,c)=> s + (cq.baja[c.id] || 0), 0); }
// Lo que falta cuadrar con lo elegido hasta ahora (puede quedar negativo = sobra presupuesto).
function cqFalta(){ return (cq.suma - cqBajasTotal()) - (cq.limit + cq.subir); }
function cqSetBaja(id, v){
  const c = cq.cats.find(x=>x.id === id);
  if(!c) return;
  v = Math.max(0, Math.min(isFinite(v) ? v : 0, c.margen));
  v = Math.round(v * 100) / 100;
  if(v > 0) cq.baja[id] = v; else delete cq.baja[id];
}
function cqSugerir(){
  // Reparte SOLO lo que falta (Z = suma − bajas − presupuesto), nunca más.
  cq.baja = cqReparto(cq.filas, cq.suma - (cq.limit + cq.subir));
  renderCuadrar();
}
function renderCuadrar(){
  const box = document.getElementById('cuadrarBody');
  if(!box || !cq) return;
  const mes = cap(new Date(cq.year, cq.month, 1).toLocaleDateString('es-PE', {month:'long', year:'numeric'}));
  const falta = cqFalta();
  const justo = Math.max(0, cq.suma - cqBajasTotal() - cq.limit); // lo que haría falta subir si no se sube nada
  const ced = (n)=> Math.ceil(n / 50) * 50;
  const subir50 = ced(cq.limit + justo) - cq.limit, subir100 = Math.ceil((cq.limit + justo) / 100) * 100 - cq.limit;
  const opciones = [];
  if(justo > 0.005){
    opciones.push({v: Math.round(justo * 100) / 100, t: '+S/ ' + fmt(justo) + ' (lo justo)'});
    if(subir50 > justo + 0.005) opciones.push({v: subir50, t: '+S/ ' + fmt(subir50) + ' (a 50)'});
    if(subir100 > justo + 0.005 && subir100 !== subir50) opciones.push({v: subir100, t: '+S/ ' + fmt(subir100) + ' (a 100)'});
  }
  let html =
    '<div class="rec-hint">' + mes + ' · presupuesto ' + (cq.scope === 'general' ? 'general' : 'de ' + cq.nombre) + ' de S/ ' + fmt(cq.limit) +
    '. Tus categorías suman S/ ' + fmt(cq.suma) + '. Solo cambia ese mes.</div>' +
    '<div class="cq-counter ' + (falta > 0.005 ? 'bad' : 'ok') + '" id="cqCounter">' +
      (falta > 0.005 ? 'Te falta cuadrar S/ ' + fmt(falta) : (falta < -0.005 ? '✅ Cuadra (te sobran S/ ' + fmt(-falta) + ' de presupuesto)' : '✅ Cuadra justo')) + '</div>' +
    '<div class="cd-color-title cd-budget-title">Subir el presupuesto del mes</div>' +
    '<div class="cq-quick">' + opciones.map(o=>
      '<button type="button" class="pref-toggle cq-up' + (Math.abs(cq.subir - o.v) < 0.005 ? ' on' : '') + '" data-v="' + o.v + '">' + o.t + '</button>').join('') +
      '<button type="button" class="pref-toggle cq-up0' + (cq.subir === 0 ? ' on' : '') + '" data-v="0">No subir</button></div>' +
    '<div class="cq-free"><span>Otro monto: +S/</span><input type="number" id="cqSubirInp" inputmode="decimal" step="1" min="0" placeholder="0" value="' + (cq.subir > 0 ? cq.subir : '') + '"></div>' +
    '<div class="rg-exp-hint">Quedaría en S/ ' + fmt(cq.limit + cq.subir) + '.</div>' +
    '<div class="cq-title-row"><div class="cd-color-title cd-budget-title">Bajar otras categorías</div>' +
    '<button type="button" class="cd-budget-btn" id="cqSugerir">Sugerirme</button></div>' +
    '<div class="cq-cats">' + (cq.filas.length ? cq.filas.map(c=>{
      const baja = cq.baja[c.id] || 0, nuevo = c.limit - baja;
      const corta = baja > 0 && nuevo < c.proy - 0.005;
      return '<div class="cq-cat' + (corta ? ' warn' : '') + '" data-id="' + c.id + '">' +
        '<div class="cq-cat-head"><span>' + c.icon + ' <b>' + c.name + '</b></span><span class="cq-margen">margen S/ ' + fmt(c.margen) + '</span></div>' +
        '<div class="cq-cat-ctl">' +
          '<span class="cq-new">S/ ' + fmt(c.limit) + ' → <b>S/ ' + fmt(nuevo) + '</b></span>' +
          '<input type="number" class="cq-inp" inputmode="decimal" step="1" min="0" placeholder="bajar" value="' + (baja > 0 ? baja : '') + '"' + (c.margen < 0.005 ? ' disabled' : '') + '>' +
        '</div>' +
        '<div class="cq-cat-btns">' +
          '<button type="button" class="pref-toggle cq-b" data-n="10"' + (c.margen < 0.005 ? ' disabled' : '') + '>−10</button>' +
          '<button type="button" class="pref-toggle cq-b" data-n="50"' + (c.margen < 0.005 ? ' disabled' : '') + '>−50</button>' +
          '<button type="button" class="pref-toggle cq-b" data-n="all"' + (c.margen < 0.005 ? ' disabled' : '') + '>todo el margen</button>' +
          '<button type="button" class="pref-toggle cq-b" data-n="0"' + (baja > 0 ? '' : ' disabled') + '>quitar</button>' +
        '</div>' +
        '<div class="cq-ctx">Llevas S/ ' + fmt(c.spent) + ' de S/ ' + fmt(c.limit) +
          (c.fijos > 0 ? ' (+S/ ' + fmt(c.fijos) + ' de fijos que faltan)' : '') +
          (cq.enCurso ? '; con tu ritmo cerrarías en S/ ' + fmt(c.proy) : '; cerró en S/ ' + fmt(c.proy)) + '.' +
          (corta ? ' <span class="cq-warn">ojo: a este ritmo te faltaría</span>' : '') + '</div>' +
      '</div>';
    }).join('') : '<div class="empty">No hay otras categorías con tope en este presupuesto.</div>') + '</div>' +
    '<div class="cq-actions"><button type="button" class="cd-budget-btn" id="cqApply">Aplicar</button>' +
    '<button type="button" class="cd-budget-btn cd-budget-clear" id="cqCancel">Cancelar</button></div>';
  // Se conserva el foco/valor de un campo al repintar sería molesto: los campos repintan solo en "change".
  box.innerHTML = html;
  box.querySelectorAll('.cq-up, .cq-up0').forEach(b=> b.addEventListener('click', ()=>{
    cq.subir = parseFloat(b.getAttribute('data-v')) || 0; renderCuadrar();
  }));
  document.getElementById('cqSubirInp').addEventListener('change', e=>{
    const v = parseFloat(e.target.value); cq.subir = v > 0 ? Math.round(v * 100) / 100 : 0; renderCuadrar();
  });
  document.getElementById('cqSugerir').addEventListener('click', cqSugerir);
  box.querySelectorAll('.cq-cat').forEach(row=>{
    const id = row.getAttribute('data-id');
    const c = cq.cats.find(x=>x.id === id);
    row.querySelector('.cq-inp').addEventListener('change', e=>{ cqSetBaja(id, parseFloat(e.target.value)); renderCuadrar(); });
    row.querySelectorAll('.cq-b').forEach(b=> b.addEventListener('click', ()=>{
      const n = b.getAttribute('data-n');
      if(n === 'all') cqSetBaja(id, c.margen);
      else if(n === '0') cqSetBaja(id, 0);
      else cqSetBaja(id, (cq.baja[id] || 0) + parseFloat(n));
      renderCuadrar();
    }));
  });
  document.getElementById('cqApply').addEventListener('click', cqAplicar);
  document.getElementById('cqCancel').addEventListener('click', closeCuadrar);
}
function cqAplicar(){
  if(!cq) return;
  const falta = cqFalta();
  if(falta > 0.005 && !window.confirm('Todavía te faltan S/ ' + fmt(falta) + ' por cuadrar. ¿Aplicar de todos modos?')) return;
  const mk = budgetMonthKey(cq.year, cq.month);
  if(cq.subir > 0){
    if(!monthBudgets[mk]) monthBudgets[mk] = {};
    monthBudgets[mk][cq.scope] = Math.round((cq.limit + cq.subir) * 100) / 100;
  }
  const hayBajas = Object.keys(cq.baja).length > 0;
  if(hayBajas){
    if(!categoryBudgets[mk]) categoryBudgets[mk] = {};
    Object.keys(cq.baja).forEach(id=>{
      categoryBudgets[mk][id] = Math.max(0, Math.round((categoryBudgets[mk][id] - cq.baja[id]) * 100) / 100);
    });
  }
  // Se guardan igual que cuando se editan a mano (cada uno manda su syncContext).
  if(cq.subir > 0) saveMonthBudgets();
  if(hayBajas) saveCategoryBudgets();
  lastRaisedCat = null;
  closeCuadrar();
  renderAll();
  renderMonthSummary();
  showToast('Presupuestos de ' + cap(new Date(cq.year, cq.month, 1).toLocaleDateString('es-PE', {month:'long'})) + ' cuadrados');
}
function closeCuadrar(){
  const page = document.getElementById('cuadrarPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
  cq = null;
}
document.getElementById('cuadrarBack').addEventListener('click', closeCuadrar);

/* ---------- Cubrir / mover presupuesto entre categorías (Resumen del mes) ----------
   Para cuando UNA categoría se pasa de su propio tope (Pasajes 35, gastado 41.50): se
   le sube el tope y se baja el de otra(s) por el MISMO total, solo ese mes. La suma de
   los topes no cambia, así que el estado de "Cuadrar" tampoco. */
let cv = null; // {year, month, g, ctx, target, monto, modo:'una'|'varias', origen, fromOver, justo0}
function cvEsc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function openCubrir(catId){
  const g = msScope ? catGroups.find(x=>x.id === msScope) : null;
  const ctx = cqCtx(msYear, msMonth, g, null);
  cv = {year: msYear, month: msMonth, g: g, ctx: ctx, target: null, monto: 0, modo: 'una', origen: null,
        fromOver: !!catId, titulo: ''};
  if(catId){
    cv.target = catId;
    const t = cqCatInfo(catId, ctx);
    cv.monto = Math.round(Math.max(0, t.spent - t.limit) * 100) / 100;
    cv.titulo = 'Cubrir S/ ' + fmt(cv.monto) + ' de ' + t.name;
  } else {
    cv.titulo = 'Mover presupuesto';
    const ids = cvScopeIds();
    // Por defecto, la que más se acerca a su tope (o la primera).
    const infos = ids.map(id=> cqCatInfo(id, ctx)).sort((a,b)=> (b.limit > 0 ? b.spent / b.limit : 0) - (a.limit > 0 ? a.spent / a.limit : 0));
    cv.target = infos.length ? infos[0].id : null;
    cv.monto = 0;
  }
  cvElegirOrigenPorDefecto();
  document.getElementById('cubrirTitle').textContent = cv.titulo;
  const page = document.getElementById('cubrirPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
  renderCubrir();
}
// Categorías del alcance (grupo o general) entre las que se puede mover.
function cvScopeIds(){
  const cb = cv ? cv.ctx.cb : {};
  const ids = {};
  allCategories().forEach(c=>{
    if(cv.g && cv.g.cats.indexOf(c.id) === -1) return;
    ids[c.id] = true;
  });
  Object.keys(cb).forEach(id=>{ if(cb[id] > 0 && (!cv.g || cv.g.cats.indexOf(id) !== -1)) ids[id] = true; });
  return Object.keys(ids);
}
// Posibles orígenes: las demás con tope, ordenadas por margen a su ritmo.
function cvFuentes(){
  const cb = cv.ctx.cb;
  return Object.keys(cb).filter(id=> cb[id] > 0 && id !== cv.target && (!cv.g || cv.g.cats.indexOf(id) !== -1))
    .map(id=> cqCatInfo(id, cv.ctx))
    .sort((a,b)=> cqMargenRitmo(b) - cqMargenRitmo(a) || b.margen - a.margen);
}
function cvElegirOrigenPorDefecto(){
  const f = cvFuentes().filter(c=> c.margen >= 0.005);
  cv.origen = f.length ? f[0].id : null;
}
// Lo que baja cada origen con lo elegido: {id: baja}.
function cvBajas(fuentes){
  if(cv.monto <= 0.005) return {};
  if(cv.modo === 'varias') return cqReparto(fuentes, cv.monto);
  const f = fuentes.find(c=> c.id === cv.origen);
  if(!f) return {};
  const v = Math.round(Math.min(cv.monto, f.margen) * 100) / 100;
  const out = {}; if(v > 0) out[f.id] = v;
  return out;
}
function renderCubrir(){
  const box = document.getElementById('cubrirBody');
  if(!box || !cv) return;
  const mes = cap(new Date(cv.year, cv.month, 1).toLocaleDateString('es-PE', {month:'long', year:'numeric'}));
  const t = cv.target ? cqCatInfo(cv.target, cv.ctx) : null;
  const fuentes = cvFuentes();
  const bajas = cvBajas(fuentes);
  const cubierto = Math.round(Object.keys(bajas).reduce((s,k)=> s + bajas[k], 0) * 100) / 100;
  const falta = Math.round((cv.monto - cubierto) * 100) / 100;
  document.getElementById('cubrirTitle').textContent = cv.titulo;
  let html = '<div class="rec-hint">' + mes + ' · solo cambia ese mes. Sube el tope de una categoría y baja el de otra(s) por el mismo total: la suma de tus topes no cambia.</div>';
  if(!cv.fromOver){
    html += '<div class="cd-color-title cd-budget-title">Para</div>' +
      '<select class="cv-sel" id="cvPara">' + cvScopeIds().map(id=>{
        const c = catById(id) || {icon:'🗂️', name:'Otros'};
        return '<option value="' + id + '"' + (id === cv.target ? ' selected' : '') + '>' + c.icon + ' ' + cvEsc(c.name) + '</option>';
      }).join('') + '</select>';
  }
  if(!t){ box.innerHTML = html + '<div class="empty">No hay categorías para mover.</div>'; return; }
  const justo = Math.max(0, t.spent - t.limit);
  html += '<div class="cq-ctx">' + t.icon + ' <b>' + cvEsc(t.name) + '</b>: ' + (t.limit > 0 ? 'tope S/ ' + fmt(t.limit) : 'sin tope') + ', gastado S/ ' + fmt(t.spent) +
    (justo > 0.005 ? ' (te pasaste S/ ' + fmt(justo) + ')' : '') +
    (t.fijos > 0 ? ', fijos que faltan S/ ' + fmt(t.fijos) : '') +
    (cv.ctx.d.enCurso ? '; con su ritmo cerraría en S/ ' + fmt(t.proy) : '') + '.</div>';
  // Botones rápidos: redondear el NUEVO tope de esa categoría.
  const base = t.limit + justo;
  const opts = [];
  const add = (v, txt)=>{
    v = Math.round(v * 100) / 100;
    if(v <= 0.005 || opts.some(o=> Math.abs(o.v - v) < 0.005)) return;
    opts.push({v: v, t: txt});
  };
  if(justo > 0.005) add(justo, 'Lo justo +S/ ' + fmt(justo));
  [5, 10].forEach(n=>{
    const nuevo = Math.ceil(base / n - 1e-9) * n;
    if(nuevo - t.limit > 0.005) add(nuevo - t.limit, 'Tope a S/ ' + fmt(nuevo));
  });
  if(cv.ctx.d.enCurso && t.proy > base + 0.005){
    const nuevo = Math.ceil(t.proy);
    add(nuevo - t.limit, 'A su ritmo: tope S/ ' + fmt(nuevo));
  }
  html += '<div class="cd-color-title cd-budget-title">Monto a mover</div>' +
    '<div class="cv-inp-row"><span>S/</span><input type="number" id="cvMonto" inputmode="decimal" step="0.5" min="0" placeholder="0" value="' + (cv.monto > 0 ? cv.monto : '') + '">' +
    '<span class="cq-new">tope: S/ ' + fmt(t.limit) + ' → <b>S/ ' + fmt(t.limit + cv.monto) + '</b></span></div>' +
    '<div class="cq-quick">' + opts.map(o=>
      '<button type="button" class="pref-toggle cv-q' + (Math.abs(cv.monto - o.v) < 0.005 ? ' on' : '') + '" data-v="' + o.v + '">' + o.t + '</button>').join('') + '</div>';
  html += '<div class="cq-title-row"><div class="cd-color-title cd-budget-title">Sacarlo de</div>' +
    '<button type="button" class="pref-toggle cv-modo' + (cv.modo === 'varias' ? ' on' : '') + '" id="cvModo">Repartir entre varias</button></div>';
  html += '<div class="cq-cats">' + (fuentes.length ? fuentes.map(c=>{
    const baja = bajas[c.id] || 0, nuevo = c.limit - baja;
    const ritmo = cqMargenRitmo(c);
    const corta = baja > 0 && nuevo < c.proy - 0.005;
    const sel = cv.modo === 'una' ? (cv.origen === c.id) : baja > 0;
    const dis = c.margen < 0.005;
    return '<div class="cv-src' + (sel && !dis ? ' sel' : '') + (corta ? ' warn' : '') + '" data-id="' + c.id + '"' + (dis ? ' style="opacity:.45"' : '') + '>' +
      (cv.modo === 'una' ? '<input type="radio" name="cvOrigen"' + (sel ? ' checked' : '') + (dis ? ' disabled' : '') + '>' : '') +
      '<div class="cv-src-main"><div class="cq-cat-head"><span>' + c.icon + ' <b>' + cvEsc(c.name) + '</b></span>' +
      '<span class="cq-margen">margen S/ ' + fmt(c.margen) + ' · a su ritmo S/ ' + fmt(ritmo) + '</span></div>' +
      (baja > 0 ? '<div class="cq-new">S/ ' + fmt(c.limit) + ' → <b>S/ ' + fmt(nuevo) + '</b> (−S/ ' + fmt(baja) + ')</div>' : '') +
      '<div class="cv-ctx">Llevas S/ ' + fmt(c.spent) + ' de S/ ' + fmt(c.limit) + (c.fijos > 0 ? ' (+S/ ' + fmt(c.fijos) + ' de fijos)' : '') +
      (cv.ctx.d.enCurso ? '; a su ritmo cierra en S/ ' + fmt(c.proy) : '') + '.' +
      (corta ? ' <span class="cq-warn">ojo: a este ritmo le faltaría</span>' : '') + '</div></div></div>';
  }).join('') : '<div class="empty">No hay otras categorías con tope de dónde sacar.</div>') + '</div>';
  html += '<div class="cq-counter ' + (cv.monto > 0.005 && falta <= 0.005 ? 'ok' : 'bad') + '" id="cvCounter">' +
    (cv.monto <= 0.005 ? 'Pon el monto a mover' : (falta > 0.005 ? 'Faltan S/ ' + fmt(falta) + ' por cubrir (no hay más margen)' : '✅ Cubierto S/ ' + fmt(cubierto))) + '</div>' +
    '<div class="cq-actions"><button type="button" class="cd-budget-btn" id="cvApply"' + (cv.monto > 0.005 && falta <= 0.005 && cubierto > 0 ? '' : ' disabled') + '>Aplicar</button>' +
    '<button type="button" class="cd-budget-btn cd-budget-clear" id="cvCancel">Cancelar</button></div>';
  box.innerHTML = html;
  const para = document.getElementById('cvPara');
  if(para) para.addEventListener('change', e=>{ cv.target = e.target.value; cv.monto = 0; cvElegirOrigenPorDefecto(); renderCubrir(); });
  const inp = document.getElementById('cvMonto');
  inp.addEventListener('change', e=>{ const v = parseFloat(String(e.target.value).replace(',', '.')); cv.monto = v > 0 ? Math.round(v * 100) / 100 : 0; renderCubrir(); });
  box.querySelectorAll('.cv-q').forEach(b=> b.addEventListener('click', ()=>{ cv.monto = parseFloat(b.getAttribute('data-v')) || 0; renderCubrir(); }));
  document.getElementById('cvModo').addEventListener('click', ()=>{ cv.modo = cv.modo === 'una' ? 'varias' : 'una'; renderCubrir(); });
  box.querySelectorAll('.cv-src').forEach(row=> row.addEventListener('click', ()=>{
    if(cv.modo !== 'una') return;
    const c = fuentes.find(x=> x.id === row.getAttribute('data-id'));
    if(!c || c.margen < 0.005) return;
    cv.origen = c.id; renderCubrir();
  }));
  document.getElementById('cvApply').addEventListener('click', cvAplicar);
  document.getElementById('cvCancel').addEventListener('click', closeCubrir);
}
function cvAplicar(){
  if(!cv) return;
  const fuentes = cvFuentes();
  const bajas = cvBajas(fuentes);
  const ids = Object.keys(bajas);
  const cubierto = Math.round(ids.reduce((s,k)=> s + bajas[k], 0) * 100) / 100;
  if(!cv.target || cubierto <= 0.005 || Math.abs(cubierto - cv.monto) > 0.005) return; // solo mueve si cubre todo el monto
  const mk = budgetMonthKey(cv.year, cv.month);
  if(!categoryBudgets[mk]) categoryBudgets[mk] = {};
  const cb = categoryBudgets[mk];
  cb[cv.target] = Math.round(((cb[cv.target] || 0) + cubierto) * 100) / 100;
  ids.forEach(id=>{ cb[id] = Math.max(0, Math.round((cb[id] - bajas[id]) * 100) / 100); });
  saveCategoryBudgets(); // igual que una edición a mano: guarda y manda syncContext('presupuestos')
  const t = catById(cv.target) || {name: 'la categoría'};
  const de = ids.map(id=> (catById(id) || {name: id}).name).join(', ');
  closeCubrir();
  renderAll();
  renderMonthSummary();
  showToast('S/ ' + fmt(cubierto) + ' pasaron a ' + t.name + ' desde ' + de);
}
function closeCubrir(){
  const page = document.getElementById('cubrirPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
  cv = null;
}
document.getElementById('cubrirBack').addEventListener('click', closeCubrir);

/* ---------- Página de Cashback ---------- */
let cbEditingId = null;
let cbShowHistory = false; // el histórico acumulado va oculto tras un botón; por defecto se ve solo el mes

// Pills para elegir el grupo "negocio" que NO recibe cashback.
function renderCbScope(){
  const box = document.getElementById('cbScopeOpts');
  if(!box) return;
  if(catGroups.length === 0){
    box.innerHTML = '<span class="cb-scope-none">Aún no tienes grupos creados.</span>';
    return;
  }
  let html = '<div class="gt-opt' + (!cashbackExcludeGroup ? ' selected' : '') + '" data-g="">Ninguno</div>';
  catGroups.forEach(g=>{
    html += '<div class="gt-opt' + (cashbackExcludeGroup === g.id ? ' selected' : '') + '" data-g="' + g.id + '">' + g.name + '</div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('.gt-opt').forEach(el=>{
    el.onclick = ()=>{
      cashbackExcludeGroup = el.getAttribute('data-g') || null;
      saveCashbackExclude();
      renderCbScope();
      renderCashbackList();
      renderAll();
    };
  });
}

function renderCashbackList(){
  const box = document.getElementById('cashbackList');
  const balanceEl = document.getElementById('cbBalance');
  const totalRegistered = cashback.reduce((s,c)=>s+c.amount, 0);
  const withdrawnThisMonth = cashbackInMonth(viewYear, viewMonth);
  const usedThisMonth = cashbackUsedInMonth(viewYear, viewMonth);
  const usedAllTime = cashbackUsedAllTime();
  const monthName = new Date(viewYear, viewMonth, 1).toLocaleDateString('es-PE', {month:'long'});

  let html = 'Recuperado en ' + cap(monthName) + ': S/ ' + fmt(usedThisMonth) +
    '<span class="cb-used">Retirado en ' + cap(monthName) + ': S/ ' + fmt(withdrawnThisMonth) + '</span>';
  if(withdrawnThisMonth - usedThisMonth > 0.005){
    html += '<span class="cb-used">El cashback se refleja solo dentro de ' + monthName + ' — lo que no alcanzó a cubrirse con gastos de ese mes no pasa al siguiente.</span>';
  }
  // El histórico acumulado de toda la app va oculto tras un botón.
  html += '<button class="cb-hist-btn" id="cbHistBtn" type="button">' +
    (cbShowHistory ? 'Ocultar histórico ▴' : 'Ver histórico ▾') + '</button>';
  if(cbShowHistory){
    html += '<span class="cb-hist-title">Histórico (toda la app)</span>' +
      '<span class="cb-used">Retirado en total: S/ ' + fmt(totalRegistered) + '</span>' +
      '<span class="cb-used">Recuperado en total: S/ ' + fmt(usedAllTime) + '</span>';
  }
  balanceEl.innerHTML = html;
  const histBtn = document.getElementById('cbHistBtn');
  if(histBtn) histBtn.addEventListener('click', ()=>{ cbShowHistory = !cbShowHistory; renderCashbackList(); });

  renderCbScope();

  if(cashback.length === 0){
    box.innerHTML = '<div class="empty">Aún no registras cashback. Agrega tu primer retiro con el botón de abajo.</div>';
    return;
  }
  // Por defecto se listan solo los retiros del mes que se está viendo (mes tras
  // mes, igual que el resumen de arriba). Con "Ver histórico" se ven todos.
  let shown = [...cashback].sort((a,b)=> new Date(b.date) - new Date(a.date));
  if(!cbShowHistory){
    shown = shown.filter(c=>{ const d = new Date(c.date); return d.getFullYear() === viewYear && d.getMonth() === viewMonth; });
  }
  if(shown.length === 0){
    box.innerHTML = '<div class="empty">Sin retiros de cashback en ' + cap(monthName) + '. Toca "Ver histórico" para ver todos.</div>';
    return;
  }
  box.innerHTML = shown.map(c=>{
    const d = new Date(c.date);
    const dateStr = d.toLocaleDateString('es-PE', {day:'2-digit', month:'short', year:'numeric'});
    return '<div class="rec-item" data-id="' + c.id + '">' +
             '<div class="rec-info"><div class="rec-name">💰 S/ ' + fmt(c.amount) + '</div>' +
               '<div class="rec-meta">' + dateStr + (c.note ? ' · ' + c.note : '') + '</div></div>' +
             '<div class="rec-actions">' +
               '<span class="rec-edit" data-id="' + c.id + '" title="Editar">✏️</span>' +
             '</div>' +
           '</div>';
  }).join('');
  box.querySelectorAll('.rec-edit').forEach(b=>{
    b.addEventListener('click', ()=> openCbForm(b.getAttribute('data-id')));
  });
}

function showCbList(){
  document.getElementById('cbListWrap').style.display = '';
  document.getElementById('cbFormWrap').style.display = 'none';
}

function openCbForm(id){
  cbEditingId = id;
  const c = id ? cashback.find(x=>x.id === id) : null;
  document.getElementById('cbAmount').value = c ? c.amount : '';
  document.getElementById('cbNote').value = c ? (c.note || '') : '';
  document.getElementById('cbDate').value = c ? c.date.slice(0,10) : '';
  document.getElementById('cbDeleteBtn').style.display = c ? '' : 'none';
  document.getElementById('cbListWrap').style.display = 'none';
  document.getElementById('cbFormWrap').style.display = '';
}

function resolveCbDate(){
  const dv = document.getElementById('cbDate').value;
  if(dv){
    const d = new Date(dv + 'T12:00:00');
    if(!isNaN(d.getTime())) return d.toISOString();
  }
  return new Date().toISOString();
}

function saveCbItem(){
  const amount = parseFloat(document.getElementById('cbAmount').value);
  if(!(amount > 0)){ alert('Ingresa un monto válido.'); return; }
  const note = document.getElementById('cbNote').value.trim();
  const date = resolveCbDate();
  if(cbEditingId){
    const c = cashback.find(x=>x.id === cbEditingId);
    if(c){ c.amount = amount; c.note = note; c.date = date; }
  } else {
    cashback.push({id:'cb_' + Date.now(), amount:amount, note:note, date:date});
  }
  saveCashback();
  syncCashbackToSheets(); // manda la lista al dashboard
  showCbList();
  renderCashbackList();
  renderAll(); // el total general puede haber cambiado
}

function deleteCbItem(){
  if(!cbEditingId) return;
  if(!window.confirm('¿Eliminar este registro de cashback?')) return;
  cashback = cashback.filter(x=>x.id !== cbEditingId);
  saveCashback();
  syncCashbackToSheets(); // manda la lista actualizada al dashboard
  showCbList();
  renderCashbackList();
  renderAll();
}

function openCashbackPage(){
  cbEditingId = null;
  showCbList();
  renderCashbackList();
  const page = document.getElementById('cashbackPage');
  page.classList.add('open');
  page.setAttribute('aria-hidden', 'false');
  bringToFront(page);
  lockBg();
  page.scrollTop = 0;
}
function closeCashbackPage(){
  const page = document.getElementById('cashbackPage');
  page.classList.remove('open');
  page.setAttribute('aria-hidden', 'true');
  page.style.zIndex = '';
  unlockBg();
}

document.getElementById('cashbackBtn').addEventListener('click', openCashbackPage);
document.getElementById('cashbackBack').addEventListener('click', closeCashbackPage);
document.getElementById('cashbackAddBtn').addEventListener('click', ()=> openCbForm(null));
document.getElementById('cbSaveBtn').addEventListener('click', saveCbItem);
document.getElementById('cbDeleteBtn').addEventListener('click', deleteCbItem);
document.getElementById('cbCancelBtn').addEventListener('click', showCbList);
(function(){
  const di = document.getElementById('cbDate');
  if(di) di.max = new Date().toISOString().slice(0,10);
})();

document.getElementById('editAmount').addEventListener('input', validateEditForm);
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && document.getElementById('editPage').classList.contains('open')) closeEditExpense();
});

document.getElementById('amountInput').addEventListener('input', validateForm);

// Fecha del gasto: la elegida en el selector (si hay) o ahora mismo.
// Se usa mediodía local para evitar corrimientos de día por zona horaria.
function resolveGastoDate(){
  const dv = document.getElementById('dateInput').value; // "YYYY-MM-DD" o ""
  if(dv){
    const d = new Date(dv + 'T12:00:00');
    if(!isNaN(d.getTime())) return d.toISOString();
  }
  return new Date().toISOString();
}

// Alta de un gasto nuevo (la usan el formulario y la puerta del atajo del iPhone):
// arma el gasto, lo guarda y lo encola para Sheets. Quien la llama hace renderAll().
function guardarGastoNuevo(o){
  const gasto = {
    id: Date.now().toString(),
    amount: o.amount,
    category: o.category,
    note: o.note || '',
    date: o.date
  };
  if(o.groups && o.groups.length) gasto.groups = o.groups.slice();
  if(isCashbackExemptCategory(o.category)) gasto.stockOnly = !!o.stockOnly;
  expenses.push(gasto);
  saveExpenses();
  queueForSheets(gasto);
  return gasto;
}

document.getElementById('saveBtn').addEventListener('click', ()=>{
  const amount = parseFloat(document.getElementById('amountInput').value);
  const note = document.getElementById('noteInput').value.trim();
  if(!(amount>0) || !selectedCat) return;

  const gasto = guardarGastoNuevo({
    amount: amount,
    category: selectedCat,
    note: note,
    date: resolveGastoDate(),
    groups: selectedGroupTags,
    stockOnly: (selectedStockOnly === 'product')
  });

  if(pendingReminderId){
    const r = reminders.find(x=>x.id === pendingReminderId);
    if(r){ r.done[monthKey(new Date())] = gasto.id; saveReminders(); }
    pendingReminderId = null;
    hideRemPendingBanner();
  }

  if(pendingRecId){
    const r = recurring.find(x=>x.id === pendingRecId);
    if(r){ r.paid[monthKey(new Date())] = gasto.id; saveRecurring(); renderRecAlertBadge(); }
    pendingRecId = null;
    hideRemPendingBanner();
  }

  document.getElementById('amountInput').value = '';
  document.getElementById('noteInput').value = '';
  document.getElementById('dateInput').value = '';
  selectedCat = null;
  selectedGroupTags = [];
  selectedStockOnly = null;
  lastNoteHintCat = undefined;
  renderCats();
  validateForm();
  renderAll();
});

let savedTheme = 'azul';
try{ savedTheme = localStorage.getItem(THEME_KEY) || 'azul'; }catch(e){ savedTheme = 'azul'; }
try{ lastAccentTheme = localStorage.getItem(ACCENT_THEME_KEY) || (NEUTRAL_THEMES.indexOf(savedTheme) === -1 ? savedTheme : 'azul'); }catch(e){ lastAccentTheme = 'azul'; }
if(!THEMES[lastAccentTheme] || NEUTRAL_THEMES.indexOf(lastAccentTheme) !== -1){ lastAccentTheme = 'azul'; }
initEyebrow();
try{ applyTheme(savedTheme); }catch(e){}
loadCustomCategories();
loadCatOverrides();
loadFrequentNotes();
loadDeletedBaseCats();
loadCatOrder();
loadCategoryColors();
loadCategoryBudgets();
loadMonthBudgets();
loadCatGroups();
loadRecurring();
renderRecAlertBadge();
loadReminders();
loadCashback();
loadCashbackExclude();
loadAvoidable();
loadSimAutoAvoidCats();
loadAvoidableExceptions();
loadRangeGoal();
loadRangeBarHidden();
loadRangeView();
loadRangeRemaining();
loadRangeButtons();
loadRangeAdvOpen();
renderRangeButtonChecks();
renderRgAdv();
renderRangeBarToggle();
loadShowCatCompare();
document.getElementById('mtCompareToggleBtn').classList.toggle('active', showCatCompare);
document.getElementById('cdCompareToggleBtn').classList.toggle('active', showCatCompare);
renderCats();
loadExpenses();
flushSheetsQueue(); // reintenta envíos a Sheets que quedaron pendientes
flushCashbackIfDirty(); // reintenta el envío del cashback si quedó pendiente
syncAllContextIfStale(); // re-manda la configuración a la hoja si ya pasó un día
pintarAvisoSync();
(function(){
  const est = leerSyncEstado();
  const hace = est.cuando ? Date.now() - est.cuando : Infinity;
  // Si hace rato que no se confirma nada, se pregunta al servidor con el tipo
  // que no existe: si la clave quedó vieja, aparece el "!" ANTES de que se
  // pierda un gasto, no después.
  if(hace > 12 * 60 * 60 * 1000) setTimeout(() => { probarConexionSheets(); }, 4000);
})();
// Al abrir ⚙️ se ve el estado actualizado.
document.getElementById('gearBtn').addEventListener('click', pintarAvisoSync);

// (La franja roja de la pantalla principal se quitó el 17-oct-2026: ahora el aviso es el "!" del engranaje.)

/* ---------- ⚙️ > Conexión con el dashboard ----------
 * Botones de verdad para lo que antes pedía escribir #clave o #reenviar en la
 * dirección: desde el acceso directo del celular no hay barra de dirección,
 * así que eso era imposible de hacer (17-oct-2026).
 */
function syncEstadoPintar(texto, clase){
  const el = document.getElementById('syncEstado');
  if(!el) return;
  el.textContent = texto;
  el.className = 'sync-estado' + (clase ? ' ' + clase : '');
}

// Pregunta al servidor con un tipo que no existe: NO escribe nada en el
// Sheets. Si la clave está mal responde {error:'clave'}; si está bien, el
// servidor pasa el control de clave y responde "Tipo no reconocido".
function probarConexionSheets(){
  if(!sheetsSyncEnabled()) return Promise.resolve('sin-config');
  return fetch(SHEETS_WEBHOOK_URL, {
    method: 'POST',
    headers: {'Content-Type': 'text/plain;charset=utf-8'},
    body: cuerpoApi({type: 'probarConexion'})
  }).then(r => r.text()).then(txt => {
    let resp = null; try{ resp = JSON.parse(txt); }catch(e){}
    if(resp && resp.error === 'clave'){ marcarSyncError('clave'); return 'clave'; }
    if(resp){
      // La clave está bien. Si no hay nada trabado, se borra cualquier error viejo.
      if(loadSheetsQueue().length === 0 || leerSyncEstado().motivo === 'clave') marcarSyncOk();
      return 'ok';
    }
    return 'raro';
  }).catch(() => 'sin-red');
}

function probarYMostrar(){
  syncEstadoPintar('Probando...', '');
  return probarConexionSheets().then(res => {
    const pend = loadSheetsQueue().length;
    if(res === 'ok'){
      syncEstadoPintar('✅ Conectado: la clave de este aparato está bien.' +
        (pend ? ' Hay ' + pend + ' esperando para enviarse.' : ''), 'ok');
      if(pend) flushSheetsQueue();
    } else if(res === 'clave'){
      syncEstadoPintar('❌ La clave de este aparato NO coincide. Tus gastos no están llegando al dashboard. Toca "Cambiar clave" y escribe la del bloc de notas.', 'mal');
    } else if(res === 'sin-red'){
      syncEstadoPintar('Sin internet. Vuelve a probar cuando tengas conexión.', '');
    } else {
      syncEstadoPintar('El servidor respondió algo raro. Avísale a Claude.', 'mal');
    }
    return res;
  });
}

function seguirEnvioCola(total){
  syncEstadoOcupado = true;
  syncEstadoPintar('Enviando ' + total + ' gastos... no cierres la app.', '');
  const inicio = Date.now();
  const tic = setInterval(() => {
    const quedan = loadSheetsQueue().length;
    const est = leerSyncEstado();
    const rech = loadRechazados().length;
    if(quedan === 0){
      clearInterval(tic); syncEstadoOcupado = false;
      if(rech > 0) syncEstadoPintar('Se terminó de enviar, pero ' + rech + ' no se pudieron enviar. Error: ' + (loadRechazados().slice(-1)[0].error || '') + '. Avísale a Claude.', 'mal');
      else syncEstadoPintar('✅ Listo: llegaron los ' + total + ' gastos al dashboard.', 'ok');
      pintarAvisoSync();
    } else if(est.ok === false && est.motivo === 'clave'){
      clearInterval(tic); syncEstadoOcupado = false;
      syncEstadoPintar('❌ Se cortó con ' + quedan + ' sin enviar (la clave no coincide). Avísale a Claude.', 'mal');
    } else if(Date.now() - inicio > 180000){
      clearInterval(tic); syncEstadoOcupado = false;
      syncEstadoPintar('Van ' + Math.max(0, total - quedan) + ' de ' + total + '. Los demás se siguen enviando solos la próxima vez que abras la app.', '');
    } else {
      syncEstadoPintar('Enviando... ' + Math.max(0, total - quedan) + ' de ' + total + '. No cierres la app.', '');
    }
  }, 1000);
}

(function(){
  const bProbar = document.getElementById('syncProbarBtn');
  const bClave = document.getElementById('syncClaveBtn');
  const bReenviar = document.getElementById('syncReenviarBtn');
  if(bProbar) bProbar.addEventListener('click', probarYMostrar);
  const bRech = document.getElementById('syncRechazadosBtn');
  if(bRech) bRech.addEventListener('click', () => {
    const n = reintentarRechazados();
    if(n === 0){ syncEstadoPintar('No hay rechazados para reintentar.', 'ok'); return; }
    seguirEnvioCola(loadSheetsQueue().length || n);
  });

  if(bClave) bClave.addEventListener('click', () => {
    const v = prompt('Escribe la clave de Timeless (la del bloc de notas):', '');
    if(v === null || !String(v).trim()) return;
    try{ localStorage.setItem(CLAVE_API_KEY, String(v).trim()); }catch(e){}
    probarYMostrar();
  });

  if(bReenviar) bReenviar.addEventListener('click', () => {
    const desde = (document.getElementById('syncDesde') || {}).value || '';
    if(!/^\d{4}-\d{2}-\d{2}$/.test(desde)){ showToast('Elige una fecha'); return; }
    // Primero se comprueba la clave: con la clave mala, reenviar no serviría.
    probarYMostrar().then(res => {
      if(res !== 'ok') return;
      marcarSyncOk(); // borra un error viejo para que no corte el envío al toque
      const n = reenviarGastosDesde(desde);
      let total = n;
      if(n === 0){
        const enCola = loadSheetsQueue().length;
        if(enCola === 0){ syncEstadoPintar('No hay gastos desde esa fecha para reenviar.', 'ok'); return; }
        total = enCola;
        syncEstadoPintar('Hay ' + enCola + ' esperando en la cola; enviándolos...', '');
        flushSheetsQueue();
      }
      seguirEnvioCola(total);
    });
  });
})();

// Abrir la app con #reenviar al final de la dirección para volver a mandar al
// Sheets todos los gastos desde una fecha. Sirve cuando algo se perdió en el
// camino: repetir un gasto no lo duplica, el servidor actualiza la fila por ID.
if(typeof location !== 'undefined' && location.hash === '#reenviar'){
  setTimeout(() => {
    const d = prompt('Reenviar al dashboard todos los gastos desde qué fecha?\n\nEscríbela como 2026-10-09 (año-mes-día).', '2026-10-09');
    if(!d || !/^\d{4}-\d{2}-\d{2}$/.test(d.trim())) return;
    const n = reenviarGastosDesde(d.trim());
    alert(n === 0
      ? 'No había ningún gasto desde esa fecha para reenviar.'
      : 'Se pusieron ' + n + ' gastos en cola. Deja la app abierta un minuto.\n\nSi la franja roja no desaparece, la clave de este aparato está mal.');
  }, 400);
}

/* ---------- Puerta de entrada para el atajo del iPhone (app Atajos) ----------
 * El atajo abre  <app>/?gasto=1&monto=12.50&cat=Pasajes&nota=texto&t=<marca única>
 * y aquí se guarda el gasto con la fecha de hoy (12:00 local) por la MISMA función que
 * el formulario (guardarGastoNuevo). Para no duplicar (recargas, el atajo corrido dos
 * veces) se recuerdan las últimas 50 marcas `t`; sin `t` vale monto+cat+nota dentro de
 * 2 minutos. Ojo iOS: si el atajo abre la dirección en Safari y no en la app instalada,
 * el gasto queda en el almacenamiento de Safari (ver ATAJO-IPHONE.md).
 */
function normCatTxt(t){
  return String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
function buscarCategoriaTxt(txt){
  const n = normCatTxt(txt);
  if(!n) return null;
  return allCategories().find(c=> normCatTxt(c.id) === n || normCatTxt(c.name) === n) || null;
}
function atajoYaProcesado(t, firma){
  let lista = [];
  try{ lista = JSON.parse(localStorage.getItem(ATAJO_DONE_KEY)) || []; }catch(e){ lista = []; }
  if(!Array.isArray(lista)) lista = [];
  const ahora = Date.now();
  const k = t ? 't:' + t : 's:' + firma;
  const visto = lista.some(x=> x && x.k === k && (t ? true : ahora - x.at < 120000));
  if(!visto){
    lista.push({k: k, at: ahora});
    try{ localStorage.setItem(ATAJO_DONE_KEY, JSON.stringify(lista.slice(-50))); }catch(e){}
  }
  return visto;
}
function procesarAtajoURL(){
  if(typeof location === 'undefined') return;
  let q;
  try{ q = new URLSearchParams(location.search); }catch(e){ return; }
  if(q.get('gasto') !== '1') return;
  const limpiar = ()=>{ try{ history.replaceState(null, '', location.pathname + location.hash); }catch(e){} };
  const montoTxt = String(q.get('monto') || '').trim();
  const monto = /^\d+([.,]\d+)?$/.test(montoTxt) ? Math.round(parseFloat(montoTxt.replace(',', '.')) * 100) / 100 : NaN;
  const cat = buscarCategoriaTxt(q.get('cat'));
  const nota = String(q.get('nota') || '').trim();
  const t = String(q.get('t') || '').trim();
  limpiar();
  if(!(monto > 0) || !cat){
    // Algo no cuadra: no se guarda nada; se abre el formulario con lo que sí se pudo rellenar.
    selectedCat = cat ? cat.id : null;
    document.getElementById('amountInput').value = monto > 0 ? monto : '';
    document.getElementById('noteInput').value = nota;
    renderCats();
    validateForm();
    window.scrollTo({top: 0});
    showToast(!cat ? (monto > 0 ? 'Revisa la categoría' : 'Revisa la categoría y el monto') : 'Revisa el monto', 'err');
    return;
  }
  if(atajoYaProcesado(t, monto + '|' + cat.id + '|' + nota)){
    showToast('Ese gasto del atajo ya estaba guardado');
    return;
  }
  const hoy = new Date();
  const gasto = guardarGastoNuevo({
    amount: monto, category: cat.id, note: nota,
    date: new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), 12, 0, 0).toISOString(),
    stockOnly: false
  });
  renderAll();
  const enSafari = /iPhone|iPad|iPod/.test(navigator.userAgent || '') &&
    !(navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches));
  showUndoToast('✅ Guardado S/ ' + fmt(monto) + ' en ' + cat.name + (enSafari ? ' (en Safari, no en la app)' : ''), ()=>{
    expenses = expenses.filter(e=> e.id !== gasto.id);
    saveExpenses();
    queueDeleteForSheets(gasto.id);
    renderAll();
    showToast('Gasto deshecho');
  });
}
document.getElementById('atajoCopyBtn').addEventListener('click', ()=>{
  const txt = allCategories().map(c=> c.name).join('\n');
  const ok = ()=> showToast('Copiadas ' + allCategories().length + ' categorías');
  const viejo = ()=>{
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); ok(); }catch(e){ showToast('No se pudo copiar', 'err'); }
    document.body.removeChild(ta);
  };
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, viejo);
  else viejo();
});
procesarAtajoURL();

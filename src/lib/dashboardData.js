import { calculatePlanning } from "./planningEngine";
let familiaDataCache = null;
let estoqueCacheRef = null;

export async function loadAllData() {
console.time("loadAllData");
  const response = await fetch(
  "https://smartstocksight-backend.onrender.com/api/dados",
  {
    cache: "no-store",
  }
);

  if (!response.ok) {
    throw new Error("Erro ao carregar dados.");
  }

  const data = await response.json();
  console.log("CHAVES:", Object.keys(data));

console.log("EADI:", data.EADI);
console.log("PARAGUAI:", data.PARAGUAI);

console.log("Qtd EADI:", data.EADI?.length);
console.log("Qtd PARAGUAI:", data.PARAGUAI?.length);
  console.log(Object.keys(data));
  console.log(data.estoqueBases);
console.log("Qtd Bases:", data.estoqueBases?.length);
  console.timeEnd("loadAllData");
  console.log(data.consumo[0]);

  return {
    estoque: [
      
    ...(data.estoque || []),
    ...(data.estoqueBR || [])
].map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  qtd_fisica: Number(r["Qtd.física"]) || 0,
  vlr_tot_est: Number(r["Vlr.tot.est"]) || 0,
  grupo: r["Grupo"],
  subgrupo: r["Subgrupo"],
  sig_emp: r["Sig.emp"],
  colecao: r["Coleção"]
})),

eadi: (data.EADI || []).map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  qtd_fisica: Number(r["Qtd.física"]) || 0,
  vlr_tot_est: Number(r["Vlr.tot.est"]) || 0,
  grupo: r["Grupo"],
  subgrupo: r["Subgrupo"],
  sig_emp: r["Sig.emp"],
  colecao: r["Coleção"]
})),

paraguai: (data.PARAGUAI || []).map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  qtd_fisica: Number(r["Qtd.física"]) || 0,
  vlr_tot_est: Number(r["Vlr.tot.est"]) || 0,
  grupo: r["Grupo"],
  subgrupo: r["Subgrupo"],
  sig_emp: r["Sig.emp"],
  colecao: r["Coleção"]
})),

estoqueBases: (data.estoqueBases || []).map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  familia: r["Familia"],
  qtd_fisica: Number(r["Qtd.física"]) || 0,
  vlr_tot_est: Number(r["Vlr.tot.est"]) || 0,
  grupo: "13",
  subgrupo: r["Subgrupo"],
  sig_emp: "BASES"
})),

paraguaiBases: (data.PARAGUAI || [])
    .filter(r => r["Grupo"] === "BASES")
    .map(r => ({
        produto: r["Produto"],
        desc_completa: r["Desc.completa"],
        familia: r["Familia"],
        qtd_fisica: Number(r["Qtd.física"]) || 0,
        vlr_tot_est: Number(r["Vlr.tot.est"]) || 0
    })),

    eadiBases: (data.EADI || [])
    .filter(r => r["Grupo"] === "BASES")
    .map(r => ({
        produto: r["Produto"],
        desc_completa: r["Desc.completa"],
        familia: r["Familia"],
        qtd_fisica: Number(r["Qtd.física"]) || 0,
        vlr_tot_est: Number(r["Vlr.tot.est"]) || 0
    })),

    compras: (data.compras || []).map(r => ({
      produto: r["Produto"],
      desc_completa: r["Desc.completa"],
      qtde: Number(r["Qtde"]) || 0,
      qtd_aberto: Number(r["Qtd.aberto"]) || 0,
      vlr_un: Number(r["Vlr.un"]) || 0,
      dt_prazo_ent: r["Dt.prazo ent"],
      grupo: r["Grupo"],
      subgrupo: r["Subgrupo"]
    })),

    comprasBases: (data.comprasBases || []).map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  familia: r["Familia"],
  qtd_aberto: Number(r["Qtd.aberto"]) || 0,
  vlr_un: Number(r["Vlr.un"]) || 0
})),
    

    consumo: (data.consumo || []).map(r => ({
      cod_prod: r["Cód.prod"],
      produto: r["Cód.prod"],
      desc_completa: r["Desc.completa"],
      qtd_movimentada: Number(r["Qtd.movimentada"]) || 0,
      dt_movto: r["Dt.movto"],
      grupo: r["Grupo"],
      subgrupo: r["Subgrupo"],
      orig_movto: r["Orig.movto"],
      descr_orig_movto: r["Descr.Orig.movto"]
    })),

    consumoBases: (data.consumoBases || []).map(r => ({

  produto: r["Cód.prod"],
  desc_completa: r["Desc.completa"],
  familia: r["Familia"],
  qtd_movimentada: Number(r["Qtd.movimentada"]) || 0,
  dt_movto: r["Dt.movto"]
})),

estoqueTransfer: (data.estoqueTransfer || []).map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  familia: r["Familia"],
  qtd_fisica: Number(r["Qtd.física"]) || 0,
  vlr_tot_est: Number(r["Vlr.tot.est"]) || 0,
  grupo: "13",
  subgrupo: r["Subgrupo"],
  sig_emp: "TRANSFER"
})),

comprasTransfer: (data.comprasTransfer || []).map(r => ({
  produto: r["Produto"],
  desc_completa: r["Desc.completa"],
  familia: r["Familia"],
  qtd_aberto: Number(r["Qtd.aberto"]) || 0,
  vlr_un: Number(r["Vlr.un"]) || 0
})),

consumoTransfer: (data.consumoTransfer || []).map(r => ({
  produto: r["Cód.prod"],
  desc_completa: r["Desc.completa"],
  familia: r["Familia"],
  qtd_movimentada: Number(r["Qtd.movimentada"]) || 0,
  dt_movto: r["Dt.movto"]
})),

    vendas: [
  ...(data.vendas || []).map(r => ({
    produto: r["Produto"],
    desc_completa: r["Desc.completa"],
    qtd_faturada: Number(r["Qtd.faturada"]) || 0,
    vlr_un: Number(r["Vlr.un"]) || 0,
    dt_faturam: r["Dt.faturam"],
    grupo: r["Grupo"],
    subgrupo: r["Subgrupo"],
    sig_emp: r["Sig.emp"] || "SMT"
  })),

  ...(data.vendasBR || []).map(r => ({
    produto: r["Produto"],
    desc_completa: r["Desc.completa"],
    qtd_faturada: Number(r["Qtd.faturada"]) || 0,
    vlr_un: Number(r["Vlr.un"]) || 0,
    dt_faturam: r["Dt.faturam"],
    grupo: r["Grupo"],
    subgrupo: r["Subgrupo"],
    sig_emp: "SM3"
  }))
],

ordensProducao: [
  ...(data.op || []).map(r => ({
    produto: r["Produto"],
    desc_completa: r["Desc.completa"],
    qtd_produzir: Number(r["Qtd.produzir"]) || 0,
    dt_saida: r["Dt.entr.(data saída)"],
    grupo: r["Grupo"],
    subgrupo: r["Subgrupo"],
    empresa: "SMART"
  })),

  ...(data.opBR || []).map(r => ({
    produto: r["Produto"],
    desc_completa: r["Desc.completa"],
    qtd_produzir: Number(r["Qtd.produzir"]) || 0,
    dt_saida: r["Dt.entr.(data saída)"],
    grupo: r["Grupo"],
    subgrupo: r["Subgrupo"],
    empresa: "BEIRA_RIO"
  }))
]
  };
}

function normalizeDesc(desc) {
  return (desc || '').toUpperCase().trim()
    .replace(/\s+/g, ' ')
    .replace(/(\d[.,]\d)\s+MM/g, '$1MM');
}

function extractFamiliaWithColecao(desc, colecao) {
  const d = normalizeDesc(desc);
  if (d.includes(' - ')) return cleanSpecs(d.split(' - ')[0]);
  if (colecao) {
    const c = colecao.toUpperCase().trim();
    const idx = d.indexOf(c);
    if (idx >= 0) {
      let end = idx + c.length;
      while (end < d.length && d[end] !== ' ') end++;
      return d.substring(0, end).trim();
    }
  }
  const words = d.split(' ').filter(w => w);
  if (words.length >= 3) return words.slice(0, 2).join(' ');
  return words[0] || '';
}

function extractCor(desc, familia) {
  const d = normalizeDesc(desc);
  let cor = d;
  if (familia && cor.startsWith(familia)) cor = cor.substring(familia.length).trim();
  if (cor.includes(' - ')) cor = cor.split(' - ').slice(1).join(' - ').trim();
  else cor = cleanSpecs(cor);
  return cor;
}

const MULTIWORD_COLORS = ['OFF WHITE'];

export function buildFamiliaData(estoque) {
  const descLookup = {};
  const knownFamilias = new Set();

  // Pass 1: clean family extraction from dash descriptions
  estoque.forEach(r => {
    if (!r.desc_completa) return;
    const d = normalizeDesc(r.desc_completa);
    if (descLookup[d]) return;
    if (d.includes(' - ')) {
      const familia = cleanSpecs(d.split(' - ')[0]);
      descLookup[d] = { familia, cor: d.split(' - ').slice(1).join(' - ').trim() };
      knownFamilias.add(familia);
    }
  });

  let familiaList = [...knownFamilias].sort((a, b) => b.length - a.length);

  // Pass 2: resolve non-dash descriptions via longest-prefix match against known families
  estoque.forEach(r => {
    if (!r.desc_completa) return;
    const d = normalizeDesc(r.desc_completa);
    if (descLookup[d]) return;
    const matched = familiaList.find(f => d.startsWith(f));
    if (matched) {
      descLookup[d] = { familia: matched, cor: cleanSpecs(d.substring(matched.length)) };
      return;
    }
    let familia, cor;
    let mc = null;
    for (const c of MULTIWORD_COLORS) { if (d.endsWith(' ' + c)) { mc = c; break; } }
    if (mc) {
      familia = cleanSpecs(d.slice(0, d.length - mc.length - 1));
      cor = mc;
    } else {
      familia = extractFamiliaWithColecao(r.desc_completa, r.colecao);
      cor = extractCor(r.desc_completa, familia);
    }
    descLookup[d] = { familia, cor };
    knownFamilias.add(familia);
  });

  const familiaMap = new Map();

familiaList.forEach(f => {
  const chave = f.substring(0, 2);

  if (!familiaMap.has(chave)) {
    familiaMap.set(chave, []);
  }

  familiaMap.get(chave).push(f);
});

return {
  descLookup,
  familiaList,
  familiaMap
};
}

export function parseFamiliaCor(desc, familiaData) {
  if (!desc) return { familia: '', cor: '' };
  const d = normalizeDesc(desc);

  // 1. Exact description match from estoque
  if (familiaData.descLookup[d]) return familiaData.descLookup[d];

  // 2. Dash — extract family from before the dash
  if (d.includes(' - ')) {
    return { familia: cleanSpecs(d.split(' - ')[0]), cor: d.split(' - ').slice(1).join(' - ').trim() };
  }

  // 2.5 Known multi-word color at end (e.g. "OFF WHITE")
  for (const mc of MULTIWORD_COLORS) {
    if (d.endsWith(' ' + mc)) {
      return { familia: cleanSpecs(d.slice(0, d.length - mc.length - 1)), cor: mc };
    }
  }

  // 3. No dash — match against known families (longest first)
  const lista =
    familiaData.familiaMap.get(d.substring(0, 2)) || [];

const matched = lista.find(f => d.startsWith(f));
  if (matched) {
    return { familia: matched, cor: cleanSpecs(d.substring(matched.length)) };
  }

  // 4. Heuristic
  const words = d.split(' ').filter(w => w);
  if (words.length >= 3) return { familia: words.slice(0, 2).join(' '), cor: words.slice(2).join(' ') };
  return { familia: words[0] || '', cor: words.slice(1).join(' ') };
}

export function getOrigem(subgrupo) {
  return Number(subgrupo) === 40 ? 'Importado' : 'Nacional';
}

const CONSUMO_NOW = new Date();
const MONTH_LABELS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const CONSUMO_CUTOFFS = {
  m1: new Date(CONSUMO_NOW.getFullYear(), CONSUMO_NOW.getMonth() - 1, CONSUMO_NOW.getDate()),
  m3: new Date(CONSUMO_NOW.getFullYear(), CONSUMO_NOW.getMonth() - 3, CONSUMO_NOW.getDate()),
  m6: new Date(CONSUMO_NOW.getFullYear(), CONSUMO_NOW.getMonth() - 6, CONSUMO_NOW.getDate()),
  m12: new Date(CONSUMO_NOW.getFullYear(), CONSUMO_NOW.getMonth() - 12, CONSUMO_NOW.getDate()),
};

export function consumoWindows(dt_movto) {
  if (!dt_movto) return { m1: false, m3: false, m6: false, m12: true };
  const d = new Date(dt_movto);
  if (isNaN(d.getTime())) return { m1: false, m3: false, m6: false, m12: true };
  return {
    m1: d >= CONSUMO_CUTOFFS.m1,
    m3: d >= CONSUMO_CUTOFFS.m3,
    m6: d >= CONSUMO_CUTOFFS.m6,
    m12: d >= CONSUMO_CUTOFFS.m12,
  };
}

const WINDOW_MONTHS = { consumo_1m: 1, consumo_3m: 3, consumo_6m: 6, consumo_12m: 12 };
const pad2 = n => String(n).padStart(2, '0');

  function excelDateToString(excelDate) {
  if (!excelDate) return "";

  if (typeof excelDate === "string") return excelDate;

  const date = new Date((excelDate - 25569) * 86400 * 1000);

  return date.toISOString().split("T")[0];
}

export function buildWindowTrend(consumoByDay, vendasByDay, windowKey) {
  const months = WINDOW_MONTHS[windowKey] || 12;
  const cutoff = CONSUMO_CUTOFFS['m' + months];
  const granularity = months <= 1 ? 'day' : months <= 3 ? 'week' : 'month';

  function bucketKey(d) {
    if (granularity === 'day') return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    if (granularity === 'week') {
      const tmp = new Date(d);
      const wd = (tmp.getDay() + 6) % 7;
      tmp.setDate(tmp.getDate() - wd);
      return `${tmp.getFullYear()}-${pad2(tmp.getMonth() + 1)}-${pad2(tmp.getDate())}`;
    }
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
  }
  function label(k) {
    const [y, m, d] = k.split('-');
    if (granularity === 'month') return MONTH_LABELS[Number(m) - 1];
    return `${d}/${m}`;
  }

  const dayMap = {};
  Object.entries(consumoByDay || {}).forEach(([day, qty]) => {
    const d = new Date(day.slice(0, 10) + 'T00:00:00');
    if (d < cutoff) return;
    const k = bucketKey(d);
    dayMap[k] = dayMap[k] || { consumo: 0, vendas: 0 };
    dayMap[k].consumo += qty;
  });
  Object.entries(vendasByDay || {}).forEach(([day, qty]) => {
    const d = new Date(day.slice(0, 10) + 'T00:00:00');
    if (d < cutoff) return;
    const k = bucketKey(d);
    dayMap[k] = dayMap[k] || { consumo: 0, vendas: 0 };
    dayMap[k].vendas += qty;
  });

  const result = [];
  const seen = new Set();
  const cur = new Date(cutoff);
  cur.setHours(0, 0, 0, 0);
  const end = new Date(CONSUMO_NOW);
  while (cur <= end) {
    const k = bucketKey(cur);
    if (!seen.has(k)) {
      seen.add(k);
      result.push({ label: label(k), consumo: (dayMap[k] || {}).consumo || 0, vendas: (dayMap[k] || {}).vendas || 0 });
    }
    if (granularity === 'day') cur.setDate(cur.getDate() + 1);
    else if (granularity === 'week') cur.setDate(cur.getDate() + 7);
    else cur.setMonth(cur.getMonth() + 1);
  }
  return result;
}

function cleanSpecs(str) {
  return str
    .replace(/PU\s*[\d,]*\s*MM/i, '')
    .replace(/[\d,.]+\s*MM/i, '')
    .replace(/\bPU\b/i, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function fmtQty(n) {
  return (n || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
}

export function fmtMoney(n) {
  return (n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

const LEAD_TIME = { Importado: 90, Nacional: 15 };
const SAFETY_DAYS = 30;

export function calcCobertura(item) {
  const consumoDiario = (item.consumo_12m || 0) / 365;
  const lead = LEAD_TIME[item.origem] || LEAD_TIME.Nacional;
  const disponivel = (item.estoque || 0) + (item.compras || 0) + (item.op || 0);
  if (consumoDiario <= 0) {
    return { consumoDiario: 0, coberturaDias: Infinity, criticidade: 'ok', quandoComprar: '—', qtdSugerida: 0, lead };
  }
  const cobertura = disponivel / consumoDiario;
  let criticidade = 'ok';
  let quandoComprar = '—';
  if (cobertura < lead) {
    criticidade = 'critico';
    quandoComprar = 'Imediato';
  } else if (cobertura < lead * 1.5) {
    criticidade = 'atencao';
    quandoComprar = 'Breve';
  }
  const qtdSugerida = Math.max(0, Math.ceil(consumoDiario * (lead + SAFETY_DAYS) - disponivel));
  return { consumoDiario, coberturaDias: cobertura, criticidade, quandoComprar, qtdSugerida, lead };
}

function getFamiliaData(estoque) {
  if (estoqueCacheRef !== estoque) {
    estoqueCacheRef = estoque;
    familiaDataCache = buildFamiliaData(estoque);
  }

  return familiaDataCache;
}

export function aggregateData(rawData, sigFilter, origemFilter) {
  console.time("aggregateData");
  const familiaData = getFamiliaData(rawData.estoque);
  const families = {};

function getFam(grupo, familia, origem) {

    const key = `${grupo}|${familia}`;

    if (!families[key]) {

        families[key] = {
            grupo,
            familia,
            origens: new Set(),

            estoque: 0,
            estoqueEadi: 0,
            estoqueParaguai: 0,

            compras: 0,
            op: 0,
            vendas: 0,
            consumo: 0,
            valorEstoque: 0,

            estoqueRS: 0,
            estoqueSC: 0,

            cores: {},

            consumoByDay: {},
            vendasByDay: {},

            consumo_1m: 0,
            consumo_3m: 0,
            consumo_6m: 0,
            consumo_12m: 0,

            vendas_1m: 0,
            vendas_3m: 0,
            vendas_6m: 0,
            vendas_12m: 0,
            precoMedio_3m: 0,
precoMedio_6m: 0,
precoMedio_12m: 0,

_valorVenda3m: 0,
_valorVenda6m: 0,
_valorVenda12m: 0,

_qtdVenda3m: 0,
_qtdVenda6m: 0,
_qtdVenda12m: 0,
        };

    }

    families[key].origens.add(origem);

    return families[key];
}


  function getCor(fam, cor) {
    if (!fam.cores[cor]) {
      fam.cores[cor] = {
        cor, estoque: 0, estoqueEadi: 0, estoqueParaguai: 0, compras: 0, op: 0, vendas: 0, consumo: 0, valorEstoque: 0,
        estoqueRS: 0, estoqueSC: 0, itens: {},
        consumoByMonth: {}, vendasByMonth: {},
        consumoByDay: {}, vendasByDay: {},
        consumo_1m: 0, consumo_3m: 0, consumo_6m: 0, consumo_12m: 0,
        vendas_1m: 0, vendas_3m: 0, vendas_6m: 0, vendas_12m: 0,
      };
    }
    return fam.cores[cor];
  }

  function getItem(cor, produto, desc) {
    if (!cor.itens[produto]) {
  cor.itens[produto] = {
    produto,
    desc,
    origem: "",
    estoque: 0,
    estoqueEadi: 0,
    estoqueParaguai: 0,

    compras: 0,
    op: 0,
    vendas: 0,
    consumo: 0,

    valorEstoque: 0,
    estoqueRS: 0,
    estoqueSC: 0,

    consumo_1m: 0,
    consumo_3m: 0,
    consumo_6m: 0,
    consumo_12m: 0,

    vendas_1m: 0,
    vendas_3m: 0,
    vendas_6m: 0,
    vendas_12m: 0,

    precoMedio_3m: 0,
    precoMedio_6m: 0,
    precoMedio_12m: 0,

    _valorVenda3m: 0,
    _valorVenda6m: 0,
    _valorVenda12m: 0,

    _qtdVenda3m: 0,
    _qtdVenda6m: 0,
    _qtdVenda12m: 0,
  };
}
    return cor.itens[produto];
  }

  rawData.estoque.forEach(r => {
    const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
    const origem = getOrigem(r.subgrupo);
    if (origemFilter && origem !== origemFilter) return;
    if (sigFilter && r.sig_emp !== sigFilter) return;
    const fam = getFam(r.grupo, familia, origem);
    const c = getCor(fam, cor);
    const qty = r.qtd_fisica || 0;
    fam.estoque += qty; c.estoque += qty;
    fam.valorEstoque += r.vlr_tot_est || 0; c.valorEstoque += r.vlr_tot_est || 0;
    if (r.sig_emp === 'SMT') { fam.estoqueRS += qty; c.estoqueRS += qty; }
    if (r.sig_emp === 'SM3') { fam.estoqueSC += qty; c.estoqueSC += qty; }
    const item = getItem(c, r.produto, r.desc_completa);
    item.origem = item.origem || origem;
    item.estoque += qty; item.valorEstoque += r.vlr_tot_est || 0;
    if (r.sig_emp === 'SMT') item.estoqueRS += qty;
    if (r.sig_emp === 'SM3') item.estoqueSC += qty;
  });

  console.log("RAW EADI", rawData.eadi.length);
console.log(rawData.eadi.slice(0,5));

  rawData.eadi.forEach(r => {

    const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
    const origem = getOrigem(r.subgrupo);

    if (origemFilter && origem !== origemFilter) return;
    if (sigFilter && r.sig_emp !== sigFilter) return;

    const fam = getFam(r.grupo, familia, origem);
    const c = getCor(fam, cor);

    const qty = r.qtd_fisica || 0;

    fam.estoqueEadi += qty;
    c.estoqueEadi += qty;

    const item = getItem(c, r.produto, r.desc_completa);
    item.estoqueEadi += qty;

});

console.log("RAW PARAGUAI", rawData.paraguai.length);
console.log(rawData.paraguai.slice(0,5));

rawData.paraguai.forEach(r => {

    const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
    const origem = getOrigem(r.subgrupo);

    if (origemFilter && origem !== origemFilter) return;
    if (sigFilter && r.sig_emp !== sigFilter) return;

    const fam = getFam(r.grupo, familia, origem);
    const c = getCor(fam, cor);

    const qty = r.qtd_fisica || 0;

    fam.estoqueParaguai += qty;
    c.estoqueParaguai += qty;

    const item = getItem(c, r.produto, r.desc_completa);
    item.estoqueParaguai += qty;

});

  rawData.compras.forEach(r => {
    const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
    const origem = getOrigem(r.subgrupo);
    if (origemFilter && origem !== origemFilter) return;
    const fam = getFam(r.grupo, familia, origem);
    const c = getCor(fam, cor);
    const qty = r.qtd_aberto || 0;
    fam.compras += qty; c.compras += qty;
    getItem(c, r.produto, r.desc_completa).compras += qty;
  });

  rawData.consumo.forEach(r => {
    const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
    const origem = getOrigem(r.subgrupo);
    if (origemFilter && origem !== origemFilter) return;
    const fam = getFam(r.grupo, familia, origem);
    const c = getCor(fam, cor);
    const qty = r.qtd_movimentada || 0;
    fam.consumo += qty; c.consumo += qty;
    const item = getItem(c, r.cod_prod, r.desc_completa);
    item.consumo += qty;
const data = excelDateToString(r.dt_movto);

const cm = data.substring(0, 7);
if (cm) {
  c.consumoByMonth[cm] = (c.consumoByMonth[cm] || 0) + qty;
}

const cd = data.substring(0, 10);
if (cd) {
  c.consumoByDay[cd] = (c.consumoByDay[cd] || 0) + qty;
  fam.consumoByDay[cd] = (fam.consumoByDay[cd] || 0) + qty;
}

const w = consumoWindows(data);
    if (w.m1) { fam.consumo_1m += qty; c.consumo_1m += qty; item.consumo_1m += qty; }
    if (w.m3) { fam.consumo_3m += qty; c.consumo_3m += qty; item.consumo_3m += qty; }
    if (w.m6) { fam.consumo_6m += qty; c.consumo_6m += qty; item.consumo_6m += qty; }
    if (w.m12) { fam.consumo_12m += qty; c.consumo_12m += qty; item.consumo_12m += qty; }
  });

  rawData.ordensProducao.forEach(r => {
    const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
    const origem = getOrigem(r.subgrupo);
    if (origemFilter && origem !== origemFilter) return;
    const fam = getFam(r.grupo, familia, origem);
    const c = getCor(fam, cor);
    const qty = r.qtd_produzir || 0;
    fam.op += qty; c.op += qty;
    getItem(c, r.produto, r.desc_completa).op += qty;
  });

rawData.vendas.forEach(r => {
  const { familia, cor } = parseFamiliaCor(r.desc_completa, familiaData);
  const origem = getOrigem(r.subgrupo);

  if (origemFilter && origem !== origemFilter) return;
  if (sigFilter && r.sig_emp !== sigFilter) return;

  const fam = getFam(r.grupo, familia, origem);
  const c = getCor(fam, cor);

  const qty = r.qtd_faturada || 0;
  const vlrUnit = r.vlr_un || 0;

  fam.vendas += qty;
  c.vendas += qty;

  const item = getItem(c, r.produto, r.desc_completa);
  item.vendas += qty;

  const dataVenda = excelDateToString(r.dt_faturam);

  const vm = dataVenda.substring(0, 7);
  if (vm) {
    c.vendasByMonth[vm] = (c.vendasByMonth[vm] || 0) + qty;
  }

  const vd = dataVenda.substring(0, 10);
  if (vd) {
    c.vendasByDay[vd] = (c.vendasByDay[vd] || 0) + qty;
    fam.vendasByDay[vd] = (fam.vendasByDay[vd] || 0) + qty;
  }

  const w = consumoWindows(dataVenda);

  if (w.m1) {
    fam.vendas_1m += qty;
    c.vendas_1m += qty;
    item.vendas_1m += qty;
  }

  if (w.m3) {
    fam.vendas_3m += qty;
    c.vendas_3m += qty;
    item.vendas_3m += qty;

    item._valorVenda3m += qty * vlrUnit;
    item._qtdVenda3m += qty;
}

  if (w.m6) {
    fam.vendas_6m += qty;
    c.vendas_6m += qty;
    item.vendas_6m += qty;

    item._valorVenda6m += qty * vlrUnit;
    item._qtdVenda6m += qty;
}

  if (w.m12) {
    fam.vendas_12m += qty;
    c.vendas_12m += qty;
    item.vendas_12m += qty;

    item._valorVenda12m += qty * vlrUnit;
    item._qtdVenda12m += qty;
}
});
  const listaFamilias = Object.values(families).map(fam => {
    fam.origem = fam.origens.size === 1 ? [...fam.origens][0] : 'Misto';
    fam.estoqueTotal =
    fam.estoque +
    fam.estoqueEadi +
    fam.estoqueParaguai;

    fam.estoqueGeral =
    fam.estoqueTotal +
    fam.compras +
    fam.op; 
    fam.cores = Object.values(fam.cores).map(cor => {
      cor.estoqueTotal =
  cor.estoque +
  cor.estoqueEadi +
  cor.estoqueParaguai;

cor.estoqueGeral =
  cor.estoqueTotal +
  cor.compras +
  cor.op;
      cor.planejamento = calculatePlanning({
  origem: fam.origem,
  estoque:
    cor.estoque +
    cor.estoqueEadi +
    cor.estoqueParaguai,
  compras: cor.compras,
  op: cor.op,
  consumo_3m: cor.consumo_3m,
  vendas_3m: cor.vendas_3m
});
fam.planejamento = calculatePlanning({
  origem: "Importado",
  estoque: fam.estoqueTotal,
  compras: fam.compras,
  op: 0,
  consumo_3m: fam.consumo_3m,
  vendas_3m: 0
});
      cor.itens = Object.values(cor.itens)
  .filter(i =>
    i.estoque || i.compras || i.op || i.vendas || i.consumo
  )
.map(i => ({
  ...i,

  precoMedio_3m:
    i._qtdVenda3m > 0
      ? i._valorVenda3m / i._qtdVenda3m
      : 0,

  precoMedio_6m:
    i._qtdVenda6m > 0
      ? i._valorVenda6m / i._qtdVenda6m
      : 0,

  precoMedio_12m:
    i._qtdVenda12m > 0
      ? i._valorVenda12m / i._qtdVenda12m
      : 0,

  planejamento: calculatePlanning({
    ...i,
    estoque:
        i.estoque +
        i.estoqueEadi +
        i.estoqueParaguai,
    vendas_3m: i.vendas_3m,
    consumo_3m: i.consumo_3m
})
  }))
  .sort((a, b) =>
    (b.estoque + b.compras + b.op) -
    (a.estoque + a.compras + a.op)
  );
      return cor;
    }).sort((a, b) => b.estoqueGeral - a.estoqueGeral);
    return fam;
}).sort((a, b) => b.estoqueGeral - a.estoqueGeral);

const grupos = {};

listaFamilias.forEach(fam => {

    const nomeGrupo =
    String(fam.grupo) === "39"
        ? "STK"
        : (fam.grupo || "Sem Grupo");

    if (!grupos[nomeGrupo]) {
        grupos[nomeGrupo] = {
            grupo: nomeGrupo,
            familias: []
        };
    }

    grupos[nomeGrupo].familias.push(fam);

});

return Object.values(grupos).filter(
    g => g.grupo !== "Sem Grupo"
);
}

export function getSummary(rawData, sigFilter, origemFilter) {
  let estoque = 0, compras = 0, op = 0, vendas = 0, consumo = 0, valorEstoque = 0;

  rawData.estoque.forEach(r => {
    if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;
    if (sigFilter && r.sig_emp !== sigFilter) return;
    estoque += r.qtd_fisica || 0;
    valorEstoque += r.vlr_tot_est || 0;
  });

  rawData.eadi.forEach(r => {
  if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;
  if (sigFilter && r.sig_emp !== sigFilter) return;

  estoque += r.qtd_fisica || 0;
  valorEstoque += r.vlr_tot_est || 0;
});

rawData.paraguai.forEach(r => {
  if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;
  if (sigFilter && r.sig_emp !== sigFilter) return;

  estoque += r.qtd_fisica || 0;
  valorEstoque += r.vlr_tot_est || 0;
});

  rawData.compras.forEach(r => {
    if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;
    compras += r.qtd_aberto || 0;
  });

rawData.consumo.forEach(r => {
  if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;

  consumo += r.qtd_movimentada || 0;
});

console.log({
  consumo,
  totalRegistros: rawData.consumo.length,
  primeiro: rawData.consumo[0]
}); 

  rawData.ordensProducao.forEach(r => {
    if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;
    op += r.qtd_produzir || 0;
  });

  rawData.vendas.forEach(r => {
    if (origemFilter && getOrigem(r.subgrupo) !== origemFilter) return;
    if (sigFilter && r.sig_emp !== sigFilter) return;
    vendas += r.qtd_faturada || 0;
  });

  return {
    estoque,
    compras,
    op,
    vendas,
    consumo,
    valorEstoque,
    estoqueGeral: estoque + compras + op
  };
}

export function aggregateBases(rawData) {

  const familias = {};

  function getFamilia(familia, cor) {

  if (!familias[familia]) {
    familias[familia] = {
  grupo: "BASES SMART",
  familia,
  origem: "BASES",

  estoque: 0,
  compras: 0,
  op: 0,
  vendas: 0,
  consumo: 0,
  consumo_1m: 0,
consumo_3m: 0,
consumo_6m: 0,
consumo_12m: 0,

  estoqueRS: 0,
  estoqueSC: 0,

  valorEstoque: 0,
  estoqueGeral: 0,

  planejamento: {},

  consumoByDay: {},
  vendasByDay: {},

  cores: {}
};
  }

  const fam = familias[familia];

  if (!fam.cores[cor]) {
    fam.cores[cor] = {
  cor,

  estoque: 0,
  estoqueEadi: 0,
  estoqueParaguai: 0,
  compras: 0,
  op: 0,
  vendas: 0,
  consumo: 0,
  consumo_1m: 0,
consumo_3m: 0,
consumo_6m: 0,
consumo_12m: 0,

  estoqueRS: 0,
  estoqueSC: 0,

  valorEstoque: 0,
  estoqueGeral: 0,

  planejamento: {},

  consumoByDay: {},
  vendasByDay: {},

  itens: []
};
  }

  return {
    fam,
    c: fam.cores[cor]
  };
}

  console.log(rawData.estoqueBases[0]);
  console.log(rawData.comprasBases[0]);
  console.log(rawData.consumoBases[0]);
  console.log("CONSUMO BASE:", rawData.consumoBases[0]);

  rawData.estoqueBases.forEach(r => {


  console.log(rawData.consumoBases.slice(0,5));
  const familia = (r.familia || "SEM FAMÍLIA").trim();
  const cor = (r.desc_completa || "SEM DESCRIÇÃO").trim();

  const { fam, c } = getFamilia(familia, cor);

  fam.estoque += r.qtd_fisica || 0;
  fam.valorEstoque += r.vlr_tot_est || 0;

  c.estoque += r.qtd_fisica || 0;
  c.valorEstoque += r.vlr_tot_est || 0;

let item = c.itens.find(i => i.produto === r.produto);

if (!item) {
    item = {
        produto: r.produto,
        desc: r.desc_completa,

        estoque: 0,
        estoqueEadi: 0,
        estoqueParaguai: 0,

        compras: 0,
        op: 0,
        vendas: 0,
        consumo: 0,

        valorEstoque: 0,

        origem: "BASES"
    };

    c.itens.push(item);
}

item.estoque += r.qtd_fisica || 0;
item.valorEstoque += r.vlr_tot_est || 0;
}); 

rawData.eadiBases.forEach(r => {

    const familia = (r.familia || "SEM FAMÍLIA").trim();
    const cor = (r.desc_completa || "SEM DESCRIÇÃO").trim();

    const { fam, c } = getFamilia(familia, cor);

    const qtd = r.qtd_fisica || 0;

    fam.estoqueEadi += qtd;
    c.estoqueEadi += qtd;

    let item = c.itens.find(i => i.produto === r.produto);

    if (!item) {
        item = {
            produto: r.produto,
            desc: r.desc_completa,
            estoque: 0,
            estoqueEadi: 0,
            estoqueParaguai: 0,
            compras: 0,
            op: 0,
            vendas: 0,
            consumo: 0,
            valorEstoque: 0,
            origem: "BASES"
        };

        c.itens.push(item);
    }

    item.estoqueEadi += qtd;

});

rawData.paraguaiBases.forEach(r => {

    const familia = (r.familia || "SEM FAMÍLIA").trim();
    const cor = (r.desc_completa || "SEM DESCRIÇÃO").trim();

    const { fam, c } = getFamilia(familia, cor);

    const qtd = r.qtd_fisica || 0;

    fam.estoqueParaguai += qtd;
    c.estoqueParaguai += qtd;

    let item = c.itens.find(i => i.produto === r.produto);

    if (!item) {
        item = {
            produto: r.produto,
            desc: r.desc_completa,
            estoque: 0,
            estoqueEadi: 0,
            estoqueParaguai: 0,
            compras: 0,
            op: 0,
            vendas: 0,
            consumo: 0,
            valorEstoque: 0,
            origem: "BASES"
        };

        c.itens.push(item);
    }

    item.estoqueParaguai += qtd;

});

rawData.comprasBases.forEach(r => {

    const familia = (r.familia || "SEM FAMÍLIA").trim();
   const cor = (r.desc_completa || "SEM DESCRIÇÃO").trim();

    const { fam, c } = getFamilia(familia, cor);

    const qtd = Number(r.qtd_aberto) || 0;

    fam.compras += qtd;
    c.compras += qtd;

    const item = c.itens.find(
    i => normalizeDesc(i.desc) === normalizeDesc(r.desc_completa)
);

    if (item) {
        item.compras += qtd;
    }

});

rawData.consumoBases.forEach(r => {

    const familia = (r.familia || "SEM FAMÍLIA").trim();
    const cor = (r.desc_completa || "SEM DESCRIÇÃO").trim();

    const { fam, c } = getFamilia(familia, cor);

    const qtd = Number(r.qtd_movimentada) || 0;
    
    const dia = excelDateToString(r.dt_movto);

fam.consumoByDay[dia] = (fam.consumoByDay[dia] || 0) + qtd;
c.consumoByDay[dia] = (c.consumoByDay[dia] || 0) + qtd;

    fam.consumo += qtd;
    c.consumo += qtd;

    const w = consumoWindows(dia);

if (w.m1) c.consumo_1m = (c.consumo_1m || 0) + qtd;
if (w.m3) c.consumo_3m = (c.consumo_3m || 0) + qtd;
if (w.m6) c.consumo_6m = (c.consumo_6m || 0) + qtd;
if (w.m12) c.consumo_12m = (c.consumo_12m || 0) + qtd;

if (w.m1) fam.consumo_1m = (fam.consumo_1m || 0) + qtd;
if (w.m3) fam.consumo_3m = (fam.consumo_3m || 0) + qtd;
if (w.m6) fam.consumo_6m = (fam.consumo_6m || 0) + qtd;
if (w.m12) fam.consumo_12m = (fam.consumo_12m || 0) + qtd;

let item = c.itens.find(i => i.produto === r.produto);

if (!item) {
    item = {
        produto: r.produto,
        desc: r.desc_completa,

        estoque: 0,
        estoqueEadi: 0,
        estoqueParaguai: 0,

        compras: 0,
        op: 0,
        vendas: 0,
        consumo: 0,

        valorEstoque: 0,

        origem: "BASES"
    };

    c.itens.push(item);
}

item.consumo += qtd;

if (w.m1) item.consumo_1m = (item.consumo_1m || 0) + qtd;
if (w.m3) item.consumo_3m = (item.consumo_3m || 0) + qtd;
if (w.m6) item.consumo_6m = (item.consumo_6m || 0) + qtd;
if (w.m12) item.consumo_12m = (item.consumo_12m || 0) + qtd;

});

console.table(
  Object.values(familias).map(f => ({
    familia: f.familia,
    estoque: f.estoque,
    compras: f.compras,
    consumo: f.consumo
  }))
);

  Object.values(familias).forEach(fam => {

    fam.estoqueGeral =
    fam.estoqueEadi +
    fam.estoqueParaguai;
    fam.estoque +
    fam.compras +
    fam.op;

    fam.planejamento = calculatePlanning({
  origem: "Importado",
  estoque: fam.estoqueTotal,
  compras: fam.compras,
  op: 0,
  consumo_3m: fam.consumo_3m,
  vendas_3m: 0
});

    fam.cores = Object.values(fam.cores).map(cor => {

      cor.estoqueGeral =
    cor.estoque +
    cor.estoqueEadi +
    cor.estoqueParaguai +
    cor.compras +
    cor.op;

      cor.planejamento = calculatePlanning({
  origem: "Importado",
  estoque: cor.estoque,
  compras: cor.compras,
  op: 0,
  consumo_3m: cor.consumo_3m,
  vendas_3m: 0
});
cor.itens = cor.itens.filter(
    i =>
        i.estoque ||
        i.estoqueEadi ||
        i.estoqueParaguai ||
        i.compras ||
        i.consumo ||
        i.vendas ||
        i.op
);
      return cor;

    });

  });

  return [{
  grupo: "BASES",
  familias: Object.values(familias).sort(
    (a, b) => b.estoque - a.estoque
  )
}];

}

export function aggregateTransfer(rawData) {
  console.log("aggregateTransfer executou");

console.log("===== TRANSFER =====");
console.log("estoque:", rawData.estoqueTransfer?.length);
console.log("compras:", rawData.comprasTransfer?.length);
console.log("consumo:", rawData.consumoTransfer?.length);

   const familias = {};

  function getFamilia(familia, cor) {

  if (!familias[familia]) {
    familias[familia] = {
  grupo: "TRANSFER SMART",
  familia,
  origem: "TRANSFER",

  estoque: 0,
  compras: 0,
  op: 0,
  vendas: 0,
  consumo: 0,
  consumo_1m: 0,
consumo_3m: 0,
consumo_6m: 0,
consumo_12m: 0,

  estoqueRS: 0,
  estoqueSC: 0,

  valorEstoque: 0,
  estoqueGeral: 0,

  planejamento: {},

  consumoByDay: {},
  vendasByDay: {},

  cores: {}
};
  }

  const fam = familias[familia];

  if (!fam.cores[cor]) {
    fam.cores[cor] = {
  cor,

  estoque: 0,
  estoqueEadi: 0,
  estoqueParaguai: 0,
  compras: 0,
  op: 0,
  vendas: 0,
  consumo: 0,
  consumo_1m: 0,
consumo_3m: 0,
consumo_6m: 0,
consumo_12m: 0,

  estoqueRS: 0,
  estoqueSC: 0,

  valorEstoque: 0,
  estoqueGeral: 0,

  planejamento: {},

  consumoByDay: {},
  vendasByDay: {},

  itens: []
};
  }
  console.log("Famílias criadas:", Object.keys(familias));
console.table(
  Object.values(familias).map(f => ({
    familia: f.familia,
    estoque: f.estoque,
    compras: f.compras,
    consumo: f.consumo
  }))
);

  return {
    fam,
    c: fam.cores[cor]
  };
}
rawData.estoqueTransfer.forEach(r => {

    const familia = (r.familia || "SEM FAMÍLIA").trim();
    const descricao = (r.desc_completa || "").trim();

    const { fam, c } = getFamilia(familia, descricao);
    

  fam.estoque += r.qtd_fisica || 0;
  fam.valorEstoque += r.vlr_tot_est || 0;

  c.estoque += r.qtd_fisica || 0;
  c.valorEstoque += r.vlr_tot_est || 0;

  c.itens.push({
    produto: r.produto,
    desc: r.desc_completa,
    estoque: r.qtd_fisica || 0,
    compras: 0,
    op: 0,
    vendas: 0,
    consumo: 0,
    valorEstoque: r.vlr_tot_est || 0,
    origem: "TRANSFER"
  });

}); 

rawData.comprasTransfer.forEach(r => {

const familia = (r.familia || "SEM FAMÍLIA").trim();
const descricao = (r.desc_completa || "").trim();

const { fam, c } = getFamilia(familia, descricao);

    const qtd = Number(r.qtd_aberto) || 0;

    fam.compras += qtd;
    c.compras += qtd;

const item = c.itens.find(
    i => i.produto === r.produto
);

    if (item) {
        item.compras += qtd;
    }

});
console.log(rawData.consumoTransfer);
rawData.consumoTransfer.forEach(r => {
  if (r.desc_completa?.includes("DOTS FILM LASER")) {
    console.log("ACHEI O CONSUMO", r);
}

const familia = (r.familia || "SEM FAMÍLIA").trim();
const descricao = (r.desc_completa || "").trim();

const { fam, c } = getFamilia(familia, descricao);
let item = c.itens.find(
    i => normalizeDesc(i.desc) === normalizeDesc(r.desc_completa)
);

    const qtd = Number(r.qtd_movimentada) || 0;
    
    const dia = excelDateToString(r.dt_movto);

fam.consumoByDay[dia] = (fam.consumoByDay[dia] || 0) + qtd;
c.consumoByDay[dia] = (c.consumoByDay[dia] || 0) + qtd;

    fam.consumo += qtd;
    c.consumo += qtd;

    const w = consumoWindows(dia);

if (w.m1) c.consumo_1m = (c.consumo_1m || 0) + qtd;
if (w.m3) c.consumo_3m = (c.consumo_3m || 0) + qtd;
if (w.m6) c.consumo_6m = (c.consumo_6m || 0) + qtd;
if (w.m12) c.consumo_12m = (c.consumo_12m || 0) + qtd;

if (w.m1) fam.consumo_1m = (fam.consumo_1m || 0) + qtd;
if (w.m3) fam.consumo_3m = (fam.consumo_3m || 0) + qtd;
if (w.m6) fam.consumo_6m = (fam.consumo_6m || 0) + qtd;
if (w.m12) fam.consumo_12m = (fam.consumo_12m || 0) + qtd;

if (!item) {
    item = {
        produto: r.produto,
        desc: r.desc_completa,
        estoque: 0,
        compras: 0,
        op: 0,
        vendas: 0,
        consumo: 0,
        valorEstoque: 0,
        origem: "TRANSFER"
    };

    c.itens.push(item);
}

item.consumo += qtd;

});

console.table(
  Object.values(familias).map(f => ({
    familia: f.familia,
    estoque: f.estoque,
    compras: f.compras,
    consumo: f.consumo
  }))
);

  Object.values(familias).forEach(fam => {

    fam.estoqueGeral =
    fam.estoque +
    fam.compras +
    fam.op;

    fam.planejamento = calculatePlanning({
  origem: "Importado",
  estoque: fam.estoqueTotal,
  compras: fam.compras,
  op: 0,
  consumo_3m: fam.consumo_3m,
  vendas_3m: 0
});

    fam.cores = Object.values(fam.cores).map(cor => {

      cor.estoqueGeral =
    cor.estoque +
    cor.compras +
    cor.op;

      cor.planejamento = calculatePlanning({
  origem: "Importado",
  estoque: cor.estoqueTotal,
  compras: cor.compras,
  op: 0,
  consumo_3m: cor.consumo_3m,
  vendas_3m: 0
});

      return cor;

    });

  });

  

  return [{
  grupo: "TRANSFER SMART",
  familias: Object.values(familias).sort(
    (a, b) => b.estoque - a.estoque
  )
}];

}

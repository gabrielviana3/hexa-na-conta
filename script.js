// ── NAVEGAÇÃO ──
function show(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
}

// ── HELPERS ──
function fmt(n) {
  return Math.round(n).toLocaleString('pt-BR');
}

function fmtBRL(n) {
  return 'R$\u00a0' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showResult(id) {
  document.getElementById(id).classList.add('show');
}

// Série harmônica parcial: soma de N/i para i = start até N
function harmonicPartial(N, start) {
  let sum = 0;
  for (let i = start; i <= N; i++) {
    sum += N / i;
  }
  return sum;
}

// ── ÁLBUM COMPLETO ──
function calcAlbum() {
  const coletadas = parseInt(document.getElementById('album-coletadas').value) || 0;
  const N         = parseInt(document.getElementById('album-total').value)     || 980;
  const k         = parseInt(document.getElementById('album-porpacote').value) || 7;
  const preco     = parseFloat(document.getElementById('album-preco').value)   || 7;

  if (coletadas >= N) {
    alert('Álbum já completo!');
    return;
  }

  if (coletadas < 0 || N < 1 || k < 1 || preco < 0) {
    alert('Valores inválidos.');
    return;
  }

  // Esperança total de figurinhas individuais a partir do estado atual
  const esperanca  = harmonicPartial(N, coletadas + 1);
  const figurinhas = Math.ceil(esperanca);
  const pacotes    = Math.ceil(figurinhas / k);
  const custo      = pacotes * preco;
  const pct        = ((coletadas / N) * 100).toFixed(1);

  document.getElementById('r-figurinhas').textContent = fmt(figurinhas);
  document.getElementById('r-pacotes').textContent    = fmt(pacotes);
  document.getElementById('r-custo').textContent      = fmtBRL(custo);
  document.getElementById('r-nota').innerHTML =
    `Ponto de partida: <strong>${fmt(coletadas)} figurinhas</strong> já coletadas (${pct}% do álbum). ` +
    `O valor é a <em>esperança matemática</em> — na prática pode variar. ` +
    `Baseado no Problema do Colecionador: E(T) = N &times; H(N).`;

  showResult('album-result');
}

// ── JOGADOR ESPECÍFICO ──
function calcJogador() {
  const nome  = document.getElementById('jogador-nome').value.trim() || 'essa figurinha';
  const N     = parseInt(document.getElementById('jogador-total').value)     || 980;
  const k     = parseInt(document.getElementById('jogador-porpacote').value) || 7;
  const preco = parseFloat(document.getElementById('jogador-preco').value)   || 7;

  if (N < 1 || k < 1) { alert('Valores inválidos.'); return; }

  // P de achar em um pacote de k figurinhas (sem reposição no pacote)
  // P = 1 - C(N-1, k) / C(N, k) = k/N
  // Mais preciso com sorteio com reposição: P = 1 - (1 - 1/N)^k
  const probPacote   = 1 - Math.pow(1 - 1 / N, k);
  const pacotesMedio = Math.ceil(1 / probPacote);
  const custo        = pacotesMedio * preco;

  document.getElementById('j-result-title').textContent =
    'Para encontrar ' + (nome !== 'essa figurinha' ? nome : 'a figurinha');

  document.getElementById('j-prob').textContent   = (probPacote * 100).toFixed(2) + '%';
  document.getElementById('j-pacotes').textContent = fmt(pacotesMedio);
  document.getElementById('j-custo').textContent   = fmtBRL(custo);
  document.getElementById('j-nota').innerHTML =
    `Cada pacote tem <strong>${(probPacote * 100).toFixed(2)}%</strong> de chance de conter ` +
    `<em>${nome}</em>. Fórmula: P = 1 &minus; (1 &minus; 1/${N})<sup>${k}</sup>. ` +
    `Distribuição geométrica: em média <strong>${fmt(pacotesMedio)} pacotes</strong>.`;

  showResult('jogador-result');
}

// ── PACOTE SEM REPETIÇÃO ──
function calcRepetida() {
  const c = parseInt(document.getElementById('rep-coletadas').value);
  const N = parseInt(document.getElementById('rep-total').value)     || 980;
  const k = parseInt(document.getElementById('rep-porpacote').value) || 7;

  if (isNaN(c) || c < 0) { alert('Informe quantas figurinhas você já tem.'); return; }
  if (N < 1 || k < 1)    { alert('Valores inválidos.'); return; }

  const faltam   = N - c;
  const pctAlbum = ((c / N) * 100).toFixed(1);

  let prob = 1;
  if (faltam < k) {
    prob = 0;
  } else {
    // P = produto (N-c-i)/(N-i) para i=0..k-1  (sem reposição dentro do pacote)
    for (let i = 0; i < k; i++) {
      prob *= (faltam - i) / (N - i);
    }
  }

  let interpretacao;
  if (prob > 0.7)       interpretacao = 'Excelente! Fase inicial — repetidas são raras.';
  else if (prob > 0.4)  interpretacao = 'Boa chance. O álbum ainda tem bastante espaço.';
  else if (prob > 0.1)  interpretacao = 'Chances moderadas. Repetidas começam a aparecer.';
  else if (prob > 0.01) interpretacao = 'Probabilidade baixa. A maioria dos pacotes terá repetidas.';
  else                  interpretacao = 'Quase impossível. Álbum quase completo — só faltam ' + faltam + '.';

  document.getElementById('rp-prob').textContent   = (prob * 100).toFixed(prob < 0.001 ? 4 : 2) + '%';
  document.getElementById('rp-faltam').textContent = fmt(faltam);
  document.getElementById('rp-pct').textContent    = pctAlbum + '%';
  document.getElementById('rp-nota').textContent   = interpretacao;

  showResult('rep-result');
}

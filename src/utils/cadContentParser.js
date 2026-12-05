// src/utils/cadContentParser.js
// Decompositor Determinístico de Conteúdo Técnico para o "Simon AutoCAD Workbench".
// Invariante Semântico: 100% do conteúdo de `conteudo_html`, `tabelas_html`, `infobox_campo` e `descricao`
// é preservado integralmente, porém fatiado em Nós de Bancada Interativos (Zero-Scroll) e enriquecido
// com a filosofia prática/bem-humorada do Professor Simon e os beats do Papo de Balcão.

import { gerarNotaBancadaParaNo } from '../data/bancada/notasDeBancada.js';

// Unidades case-sensitive (A, V, W, K) separadas das case-insensitive para impedir falsos positivos
// como "3 a 5 anos", "1.1 A gestão..." ou "R-410A" virarem "Ampères".
const NUM_FAIXA = String.raw`(?:(?<=[\s(\[])-|^-)?\d+(?:[.,]\d+)?(?:\s*(?:a|até|-|–)\s*-?\d+(?:[.,]\d+)?)?`;
const UNIDADES_MULTI =
  '°C|°F|psig|PSIG|PSI|psi|PSIA|psia|bar|BAR|kPa|KPA|MPa|MPA|mmHg|Vcc|VCC|Vca|VCA|VAC|VDC|mA|HP|hp|kW|KW|BTU\\/lb|BTU\\/h|Btu\\/h|BTU|TR|µm|μm|mícrons|microns|%|mm²|mm|cm|m³\\/h|m³|m\\/s|CFM|cfm|FPM|SCFH|L\\/min|ppm|PPM|UFC\\/m³|MΩ|kΩ|Ω|Hz|HZ|kHz|RPM|rpm|N·m|Nm|ft·lbs|kgf·cm|cSt';
const UNIDADES_SINGLE_CASE = 'A|V|W|K';
const REGEX_GRANDEZAS = new RegExp(
  `(?:R\\$\\s*\\d+(?:[.,]\\d+)*|(?<![Rr]-?)(?:(?<![A-Za-z0-9À-ú])${NUM_FAIXA}\\s*(?:${UNIDADES_MULTI})\\b|(?<![A-Za-z0-9À-ú])${NUM_FAIXA}(?:${UNIDADES_SINGLE_CASE})\\b|(?<![A-Za-z0-9À-ú])${NUM_FAIXA}\\s+(?:V|W|K)\\b|(?<![A-Za-z0-9À-ú])${NUM_FAIXA}\\s+A\\b(?!\\s+[a-zà-ú]{2,})))`,
  'g'
);

function limparContextoGrandeza(textoPlano, index, length) {
  const inicio = Math.max(0, index - 42);
  const fim = Math.min(textoPlano.length, index + length + 42);
  let trecho = textoPlano.slice(inicio, fim).trim();
  if (inicio > 0) {
    const primeiroEspaco = trecho.indexOf(' ');
    if (primeiroEspaco > 0 && primeiroEspaco < 14) trecho = trecho.slice(primeiroEspaco + 1);
    trecho = `…${trecho}`;
  }
  if (fim < textoPlano.length) {
    const ultimoEspaco = trecho.lastIndexOf(' ');
    if (ultimoEspaco > trecho.length - 14 && ultimoEspaco > 10) trecho = trecho.slice(0, ultimoEspaco);
    trecho = `${trecho}…`;
  }
  return trecho;
}

/**
 * Extrai grandezas físicas únicas com contexto curto da frase original.
 */
export function extrairGrandezasDetalhadas(textoPlano, limite = 8) {
  if (!textoPlano) return [];
  const resultados = [];
  const vistos = new Set();
  REGEX_GRANDEZAS.lastIndex = 0;

  let m;
  while ((m = REGEX_GRANDEZAS.exec(textoPlano)) !== null) {
    const bruto = m[0];
    const limpo = bruto.replace(/\s+/g, ' ').trim();
    // Bloqueia códigos de fluido refrigerante (ex.: "R-410A", "R410A", "R-32") caso algum prefixo escape
    const antes = textoPlano.slice(Math.max(0, m.index - 4), m.index);
    if (/\bR-?$/i.test(antes)) continue;
    // Bloqueia numeração de tópico seguida de artigo/sigla isolada (ex.: "1.1 A" ou "2.3 V")
    // e dígitos zero de código de modelo espaçado (ex.: "0 0 0 A A")
    if (/^\d+\.\d+\s+[AVWK]$/.test(limpo) || /^0\s+[AVWK]$/.test(limpo)) continue;
    // Normaliza vírgula/ponto na chave de deduplicação para não duplicar "0,6 HP" e "0.6 HP"
    const chave = limpo.toLowerCase().replace(/,/g, '.');
    if (!vistos.has(chave) && limpo.length >= 2) {
      vistos.add(chave);
      resultados.push({
        valor: limpo,
        contexto: limparContextoGrandeza(textoPlano, m.index, bruto.length),
      });
      if (resultados.length >= limite) break;
    }
  }
  return resultados;
}

/**
 * Remove tags HTML e decodifica entidades comuns para inspeção de texto plano e ancoragem.
 */
export function extrairTextoPlano(html) {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/?(?:strong|em|b|i|code|sub|sup|span|small|a)\b[^>]*>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&gt;/gi, '>')
    .replace(/&lt;/gi, '<')
    .replace(/&amp;/gi, '&')
    .replace(/&le;/gi, '≤')
    .replace(/&ge;/gi, '≥')
    .replace(/&mu;/gi, 'μ')
    .replace(/&Delta;/gi, 'Δ')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extrai grandezas físicas únicas (números + unidades técnicas) de um bloco de texto.
 */
export function extrairGrandezasFisicas(textoPlano, limite = 8) {
  return extrairGrandezasDetalhadas(textoPlano, limite).map((g) => g.valor);
}

/**
 * Extrai destaques práticos (itens de lista `<li>` ou sentenças completas com `<strong>`)
 * para compor um checklist acionável na bancada — evitando fragmentos soltos de 1–2 palavras.
 */
function extrairDestaquesPraticos(html, textoPlano) {
  const destaques = [];
  if (!html) return destaques;

  const adicionarUnico = (frase) => {
    const limpa = String(frase || '').replace(/\s+/g, ' ').trim();
    if (limpa.length < 24 || limpa.length > 240) return;
    const chave = limpa.toLowerCase();
    if (!destaques.some((d) => d.toLowerCase() === chave || d.toLowerCase().includes(chave.slice(0, 36)))) {
      destaques.push(limpa);
    }
  };

  // 1. Prioriza itens <li> (listas de passos, critérios e checklists reais)
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let match;
  while ((match = liRegex.exec(html)) !== null && destaques.length < 5) {
    adicionarUnico(extrairTextoPlano(match[1]));
  }

  // 2. Complementa com sentenças completas de <p> que contenham <strong> (termos técnicos enfatizados)
  if (destaques.length < 4) {
    const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    while ((match = pRegex.exec(html)) !== null && destaques.length < 5) {
      if (!/<strong\b/i.test(match[1])) continue;
      const textoP = extrairTextoPlano(match[1]);
      const sentencas = textoP
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 30 && s.length <= 220);
      for (const s of sentencas) {
        if (destaques.length >= 5) break;
        adicionarUnico(s);
      }
    }
  }

  // 3. Fallback para as primeiras frases completas do texto plano
  if (destaques.length === 0 && textoPlano) {
    const frases = textoPlano
      .split(/(?<=[.!?])\s+/)
      .map((f) => f.trim())
      .filter((f) => f.length >= 28 && f.length <= 220);
    for (const f of frases.slice(0, 4)) {
      adicionarUnico(f);
    }
  }

  return destaques;
}

/**
 * Divide um bloco HTML de seção em sub-nós clicáveis baseados em subtítulos (`<h3>`/`<h4>` ou só `<h4>`
 * quando o bloco principal já é um `<h3>`), evitando criar sub-seções "fantasma" vazias (< 80 chars).
 */
function extrairSubNosDeBloco(htmlBloco, tituloBloco, nivelCabecalhoBloco = 2) {
  if (!htmlBloco) return [];

  const regexSub =
    nivelCabecalhoBloco >= 3
      ? /<h(4)[^>]*>([\s\S]*?)<\/h\1>/gi
      : /<h([34])[^>]*>([\s\S]*?)<\/h\1>/gi;
  // Ignora <h4> que vivem dentro de callouts (.infobox-*) para não arrancar o título da caixa estilizada
  const matches = [...htmlBloco.matchAll(regexSub)].filter((m) => {
    if (m[1] !== '4') return true;
    const antes = htmlBloco.slice(Math.max(0, m.index - 120), m.index);
    return !/<div[^>]*class="[^"]*infobox[^"]*"[^>]*>\s*$/i.test(antes);
  });

  if (matches.length === 0) {
    return [
      {
        id: 'sub-unico',
        titulo: tituloBloco || 'Especificação Principal',
        html: htmlBloco,
        grandezas: extrairGrandezasFisicas(extrairTextoPlano(htmlBloco), 6),
      },
    ];
  }

  const subNos = [];
  const preambulo = htmlBloco.slice(0, matches[0].index).trim();
  // Remove o título principal (<h2> ou <h3>) antes de medir se existe texto introdutório real
  const preambuloSemTitulo = preambulo.replace(/^<h[23][^>]*>[\s\S]*?<\/h[23]>/i, '').trim();
  if (extrairTextoPlano(preambuloSemTitulo).length >= 80) {
    subNos.push({
      id: 'sub-intro',
      titulo: 'Fundamento & Visão Geral',
      html: preambulo,
      grandezas: extrairGrandezasFisicas(extrairTextoPlano(preambulo), 5),
    });
  }

  let htmlPendente = '';
  for (let i = 0; i < matches.length; i++) {
    const atual = matches[i];
    const proximo = matches[i + 1];
    const inicio = atual.index;
    const fim = proximo ? proximo.index : htmlBloco.length;
    const fatiaBruta = htmlBloco.slice(inicio, fim).trim();
    const corpoSemCabecalho = fatiaBruta.replace(/^<h[34][^>]*>[\s\S]*?<\/h[34]>/i, '').trim();
    const lenCorpo = extrairTextoPlano(corpoSemCabecalho).length;
    const lenTotalFatia = extrairTextoPlano(fatiaBruta).length;

    // Se um <h3> está colado num <h4> sem texto real ou tem menos de 80 chars no total, anexa ao próximo sub-nó
    if ((lenCorpo < 40 || lenTotalFatia < 80) && proximo) {
      htmlPendente = htmlPendente ? `${htmlPendente}\n${fatiaBruta}` : fatiaBruta;
      continue;
    }

    const fatiaHtml = htmlPendente ? `${htmlPendente}\n${fatiaBruta}` : fatiaBruta;
    htmlPendente = '';
    const tituloSub = extrairTextoPlano(atual[2]) || `Subtópico ${subNos.length + 1}`;

    subNos.push({
      id: `sub-${subNos.length + 1}`,
      titulo: tituloSub,
      html: fatiaHtml,
      grandezas: extrairGrandezasFisicas(extrairTextoPlano(fatiaHtml), 5),
    });
  }

  // Se sobrou algo pendente no final ou tudo colapsou em <= 1 sub-nó, devolve o bloco único limpo
  if (htmlPendente && subNos.length > 0) {
    subNos[subNos.length - 1].html = `${subNos[subNos.length - 1].html}\n${htmlPendente}`;
  }
  if (subNos.length <= 1) {
    return [
      {
        id: 'sub-unico',
        titulo: tituloBloco || 'Especificação Principal',
        html: htmlBloco,
        grandezas: extrairGrandezasFisicas(extrairTextoPlano(htmlBloco), 6),
      },
    ];
  }

  return subNos;
}

/**
 * Converte descrições em texto puro (como nos cursos `sistemavrf` e `tvrpro`)
 * em blocos HTML estruturados com `<h2>` e listas, mantendo 100% do texto literal original.
 */
function converterDescricaoParaHtmlEstruturado(descricao) {
  if (!descricao || typeof descricao !== 'string') return '';
  const linhas = descricao
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (linhas.length === 0) return '';

  const blocos = [];
  let blocoAtual = {
    titulo: 'Visão Geral & Fundamento de Campo',
    paragrafos: [],
  };

  for (const linha of linhas) {
    // Detecta marcadores principais ("• Pilar 1: ...", "• Eixo 1: ...", "• Etapa 1: ...", "Fase 1: ...", "Os Agentes de Trânsito: ...")
    const matchPilar = linha.match(/^(?:•\s*)?((?:Pilar|Eixo|Etapa|Fase)\s*\d+[^:]*|[A-ZÀ-Ú][^:]{3,48}):\s*(.*)$/);
    const isSubBullet = /^◦\s+/.test(linha) || /^\d+\.\s+/.test(linha);

    if (matchPilar && !isSubBullet) {
      if (blocoAtual.paragrafos.length > 0) {
        blocos.push(blocoAtual);
      }
      const tituloDetectado = matchPilar[1].replace(/^•\s*/, '').trim();
      const restoLinha = matchPilar[2]?.trim();
      blocoAtual = {
        titulo: tituloDetectado,
        paragrafos: restoLinha ? [`<p><strong>${tituloDetectado}:</strong> ${restoLinha}</p>`] : [],
      };
    } else if (isSubBullet) {
      const limpo = linha.replace(/^◦\s*/, '');
      blocoAtual.paragrafos.push(`<div class="cad-step-bullet"><p>${limpo}</p></div>`);
    } else {
      blocoAtual.paragrafos.push(`<p>${linha}</p>`);
    }
  }

  if (blocoAtual.paragrafos.length > 0) {
    blocos.push(blocoAtual);
  }

  return blocos
    .map((b) => `<h2>${b.titulo}</h2>\n${b.paragrafos.join('\n')}`)
    .join('\n\n');
}

/**
 * Decompõe `tabelas_html` em pranchas individuais clicáveis para que o técnico
 * alterne entre tabelas no Dock ou no Canvas sem rolar páginas gigantes.
 */
export function decomporTabelasHtml(tabelasHtml) {
  if (!tabelasHtml || typeof tabelasHtml !== 'string' || !tabelasHtml.trim()) {
    return [];
  }

  // Procura títulos <h2>, <h3>, <h4> ou blocos <table
  const regexCabecalhoTabela = /<h([234])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const matches = [...tabelasHtml.matchAll(regexCabecalhoTabela)];

  if (matches.length <= 1) {
    const tituloUnico = matches[0] ? extrairTextoPlano(matches[0][2]) : 'Tabela de Engenharia & Parâmetros';
    return [
      {
        id: 'tab-01',
        codigo: 'TBL-01',
        titulo: tituloUnico,
        html: tabelasHtml,
        grandezas: extrairGrandezasFisicas(extrairTextoPlano(tabelasHtml), 8),
      },
    ];
  }

  const pranchas = [];
  const preambulo = tabelasHtml.slice(0, matches[0].index).trim();

  for (let i = 0; i < matches.length; i++) {
    const atual = matches[i];
    const proximo = matches[i + 1];
    const inicio = i === 0 && preambulo ? 0 : atual.index;
    const fim = proximo ? proximo.index : tabelasHtml.length;
    const htmlFatia = tabelasHtml.slice(inicio, fim).trim();
    const titulo = extrairTextoPlano(atual[2]) || `Tabela Técnica ${i + 1}`;

    pranchas.push({
      id: `tab-${String(i + 1).padStart(2, '0')}`,
      codigo: `TBL-${String(i + 1).padStart(2, '0')}`,
      titulo,
      html: htmlFatia,
      grandezas: extrairGrandezasFisicas(extrairTextoPlano(htmlFatia), 6),
    });
  }

  return pranchas;
}

/**
 * Decompõe `infobox_campo` em cartões táticos de bancada sem deixar tags `<div class="infobox-...">`
 * abertas/vazias no rodapé de cartões vizinhos.
 */
export function decomporInfoboxCampo(infoboxHtml) {
  if (!infoboxHtml || typeof infoboxHtml !== 'string' || !infoboxHtml.trim()) {
    return [];
  }

  // 1. Prioriza blocos `<div class="...infobox...">...</div>` completos (preserva o container estilizado inteiro)
  const regexDivInfobox = /<div\b[^>]*class="[^"]*infobox[^"]*"[^>]*>[\s\S]*?<\/div>/gi;
  const divMatches = [...infoboxHtml.matchAll(regexDivInfobox)];
  if (divMatches.length > 0) {
    return divMatches
      .map((m, i) => {
        const htmlBloco = m[0].trim();
        const headingMatch = htmlBloco.match(/<h[234][^>]*>([\s\S]*?)<\/h[234]>/i);
        const titulo = headingMatch
          ? extrairTextoPlano(headingMatch[1])
          : `Diretriz de Campo ${i + 1}`;
        return {
          id: `info-${String(i + 1).padStart(2, '0')}`,
          codigo: `FLD-${String(i + 1).padStart(2, '0')}`,
          titulo,
          html: htmlBloco,
          grandezas: extrairGrandezasFisicas(extrairTextoPlano(htmlBloco), 6),
        };
      })
      .filter((c) => extrairTextoPlano(c.html).length >= 20);
  }

  const regexHeading = /<h([234])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const matches = [...infoboxHtml.matchAll(regexHeading)];

  if (matches.length <= 1) {
    const titulo = matches[0] ? extrairTextoPlano(matches[0][2]) : 'Protocolo & Alerta de Campo';
    return [
      {
        id: 'info-01',
        codigo: 'FLD-01',
        titulo,
        html: infoboxHtml,
        grandezas: extrairGrandezasFisicas(extrairTextoPlano(infoboxHtml), 6),
      },
    ];
  }

  const cards = [];
  const preambulo = infoboxHtml.slice(0, matches[0].index).trim();

  for (let i = 0; i < matches.length; i++) {
    const atual = matches[i];
    const proximo = matches[i + 1];
    const inicio = i === 0 && preambulo ? 0 : atual.index;
    const fim = proximo ? proximo.index : infoboxHtml.length;
    const htmlFatia = infoboxHtml.slice(inicio, fim).trim();
    const titulo = extrairTextoPlano(atual[2]) || `Diretriz de Campo ${i + 1}`;

    cards.push({
      id: `info-${String(i + 1).padStart(2, '0')}`,
      codigo: `FLD-${String(i + 1).padStart(2, '0')}`,
      titulo,
      html: htmlFatia,
      grandezas: extrairGrandezasFisicas(extrairTextoPlano(htmlFatia), 6),
    });
  }

  return cards;
}

/**
 * Vincula os `beats` do roteiro "Papo de Balcão" (`src/data/conversas/<curso>/<aula>.js`)
 * diretamente aos Nós de Bancada onde seus trechos-fonte (`fonte.trecho`) aparecem!
 * Garante que TODO o material técnico tenha diálogos bem-humorados, causos, filosofia
 * e desafios práticos da turma do Simon acoplados.
 */
export function vincularRoteiroAosNos(nos, pranchasTabela, cardsInfobox, roteiro) {
  if (!roteiro || !Array.isArray(roteiro.beats) || nos.length === 0) {
    return {
      nosEnriquecidos: nos,
      filosofiasAula: [],
      causosAula: [],
      desafiosAula: [],
      saideiraAula: null,
    };
  }

  const filosofiasAula = [];
  const causosAula = [];
  const desafiosAula = [];
  let saideiraAula = null;

  // Clona nós para adicionar falas e interações vinculadas
  const nosEnriquecidos = nos.map((no) => ({
    ...no,
    falasTurma: [],
    desafiosNo: [],
    causosNo: [],
    filosofiasNo: [],
  }));

  const falasSemAncoraDireta = [];

  for (const beat of roteiro.beats) {
    if (beat.tipo === 'filosofia') {
      filosofiasAula.push(beat);
    } else if (beat.tipo === 'causo') {
      causosAula.push(beat);
    } else if (beat.tipo === 'saideira') {
      saideiraAula = beat;
    } else if (['escolha', 'quiz', 'mitoVerdade', 'calculadora', 'inspecao'].includes(beat.tipo)) {
      desafiosAula.push(beat);
    }

    // Extrai possíveis trechos de ancoragem do beat
    const fontes = [];
    if (beat.fonte) {
      if (Array.isArray(beat.fonte)) fontes.push(...beat.fonte);
      else fontes.push(beat.fonte);
    }
    if (Array.isArray(beat.falas)) {
      for (const f of beat.falas) {
        if (f.fonte) fontes.push(f.fonte);
      }
    }
    if (Array.isArray(beat.explicacao)) {
      for (const e of beat.explicacao) {
        if (e.fonte) fontes.push(e.fonte);
      }
    }
    if (Array.isArray(beat.opcoes)) {
      for (const op of beat.opcoes) {
        if (op.fonte) fontes.push(op.fonte);
        if (Array.isArray(op.reacao)) {
          for (const r of op.reacao) {
            if (r.fonte) fontes.push(r.fonte);
          }
        }
        if (Array.isArray(op.feedback)) {
          for (const fb of op.feedback) {
            if (fb.fonte) fontes.push(fb.fonte);
          }
        }
      }
    }

    let noAlvoIdx = -1;
    for (const f of fontes) {
      if (f?.trecho) {
        const trechoNorm = extrairTextoPlano(f.trecho).toLowerCase();
        if (trechoNorm.length >= 8) {
          const idx = nosEnriquecidos.findIndex((n) =>
            n.textoPlanoLower.includes(trechoNorm.slice(0, Math.min(45, trechoNorm.length)))
          );
          if (idx >= 0) {
            noAlvoIdx = idx;
            break;
          }
        }
      }
    }

    if (noAlvoIdx >= 0) {
      const alvo = nosEnriquecidos[noAlvoIdx];
      if (beat.tipo === 'fala') alvo.falasTurma.push(beat);
      else if (beat.tipo === 'causo') alvo.causosNo.push(beat);
      else if (beat.tipo === 'filosofia') alvo.filosofiasNo.push(beat);
      else if (['escolha', 'quiz', 'mitoVerdade', 'calculadora', 'inspecao'].includes(beat.tipo)) {
        alvo.desafiosNo.push(beat);
      }
    } else if (beat.tipo === 'fala') {
      falasSemAncoraDireta.push(beat);
    }
  }

  // Distribui falas gerais e desafios nos nós que ainda não possuem interação direta,
  // para que CADA botão de seção técnica tenha comentários práticos da turma!
  if (falasSemAncoraDireta.length > 0 && nosEnriquecidos.length > 0) {
    falasSemAncoraDireta.forEach((fala, idx) => {
      const destino = nosEnriquecidos[idx % nosEnriquecidos.length];
      if (destino.falasTurma.length < 3) {
        destino.falasTurma.push(fala);
      }
    });
  }

  if (desafiosAula.length > 0 && nosEnriquecidos.length > 0) {
    desafiosAula.forEach((desafio, idx) => {
      const jaVinculado = nosEnriquecidos.some((n) => n.desafiosNo.some((d) => d.id === desafio.id));
      if (!jaVinculado) {
        const destino = nosEnriquecidos[idx % nosEnriquecidos.length];
        destino.desafiosNo.push(desafio);
      }
    });
  }

  if (causosAula.length > 0 && nosEnriquecidos.length > 0) {
    causosAula.forEach((causo, idx) => {
      const jaVinculado = nosEnriquecidos.some((n) => n.causosNo.some((c) => c.id === causo.id));
      if (!jaVinculado) {
        nosEnriquecidos[idx % nosEnriquecidos.length].causosNo.push(causo);
      }
    });
  }

  if (filosofiasAula.length > 0 && nosEnriquecidos.length > 0) {
    filosofiasAula.forEach((fil, idx) => {
      const jaVinculado = nosEnriquecidos.some((n) => n.filosofiasNo.some((f) => f.id === fil.id));
      if (!jaVinculado) {
        nosEnriquecidos[idx % nosEnriquecidos.length].filosofiasNo.push(fil);
      }
    });
  }

  // Enriquece cada bloco com filosofia real do roteiro C.A.F.É. v2 quando disponível
  for (const no of nosEnriquecidos) {
    const filBloco = no.filosofiasNo[0];
    if (filBloco?.principio && no.notaSimon) {
      no.notaSimon = {
        ...no.notaSimon,
        filosofia: filBloco.principio,
      };
    }
  }

  return {
    nosEnriquecidos,
    filosofiasAula,
    causosAula,
    desafiosAula,
    saideiraAula,
  };
}

/**
 * Função principal: Decompõe uma aula completa em estrutura CAD interativa Zero-Scroll.
 */
export function parseAulaParaBancadaCad(aula, roteiro = null) {
  if (!aula) {
    return {
      nos: [],
      tabelas: [],
      infoboxes: [],
      grandezasGerais: [],
      grandezasDetalhadas: [],
      htmlAulaCompleta: '',
      regraBancadaAula: null,
      filosofiasAula: [],
      causosAula: [],
      desafiosAula: [],
      saideiraAula: null,
    };
  }

  const fonteHtmlBruta =
    aula.conteudo_html && aula.conteudo_html.trim()
      ? aula.conteudo_html
      : converterDescricaoParaHtmlEstruturado(aula.descricao || '', aula.titulo);

  // Separa por <h2> preservando 100% do conteúdo.
  // Se a aula tiver 0 <h2> (ex.: m03-01..m07-03 de Manutenção) ou apenas 1 <h2> estrutural
  // envolvendo vários <h3> (ex.: 02-02, 02-03, 03-01 de Instalação), promove os <h3> a blocos!
  const regexH2 = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  const matchesH2 = [...fonteHtmlBruta.matchAll(regexH2)];
  const regexH3 = /<h3[^>]*>([\s\S]*?)<\/h3>/gi;
  const matchesH3 = [...fonteHtmlBruta.matchAll(regexH3)];

  const usarH3ComoBloco = matchesH2.length === 0 || (matchesH2.length === 1 && matchesH3.length >= 2);
  const matchesBloco = usarH3ComoBloco && matchesH3.length >= 2 ? matchesH3 : matchesH2;
  const nivelBloco = usarH3ComoBloco && matchesH3.length >= 2 ? 3 : 2;

  const nosBrutos = [];

  if (matchesBloco.length === 0) {
    const textoPlano = extrairTextoPlano(fonteHtmlBruta);
    const tituloBase = aula.titulo || 'Fundamento Técnico & Bancada';
    nosBrutos.push({
      id: 'no-01',
      codigoCad: 'BLK-01',
      indice: 1,
      titulo: tituloBase,
      htmlOriginal: fonteHtmlBruta,
      textoPlano,
      textoPlanoLower: textoPlano.toLowerCase(),
      grandezasDetalhadas: extrairGrandezasDetalhadas(textoPlano, 8),
      grandezas: extrairGrandezasFisicas(textoPlano, 8),
      destaquesPraticos: extrairDestaquesPraticos(fonteHtmlBruta, textoPlano),
      subNos: extrairSubNosDeBloco(fonteHtmlBruta, tituloBase, 2),
      notaSimon: gerarNotaBancadaParaNo(tituloBase, textoPlano, 0, aula.titulo),
    });
  } else {
    const preambulo = fonteHtmlBruta.slice(0, matchesBloco[0].index).trim();
    const preambuloSemH2 = preambulo.replace(/^<h2[^>]*>[\s\S]*?<\/h2>/i, '').trim();
    const preambuloTexto = extrairTextoPlano(preambulo);
    const preambuloCorpoLen = extrairTextoPlano(preambuloSemH2).length;

    // Se houver conteúdo real (> 120 chars de corpo) antes do primeiro bloco, cria o Bloco 00
    if (preambuloCorpoLen > 120) {
      const tituloPreambulo =
        (matchesH2.length === 1 && usarH3ComoBloco && extrairTextoPlano(matchesH2[0][1])) ||
        'Briefing Inicial & Contexto de Campo';
      nosBrutos.push({
        id: 'no-00',
        codigoCad: 'BLK-00',
        indice: 0,
        titulo: tituloPreambulo,
        htmlOriginal: preambulo,
        textoPlano: preambuloTexto,
        textoPlanoLower: preambuloTexto.toLowerCase(),
        grandezasDetalhadas: extrairGrandezasDetalhadas(preambuloTexto, 6),
        grandezas: extrairGrandezasFisicas(preambuloTexto, 6),
        destaquesPraticos: extrairDestaquesPraticos(preambulo, preambuloTexto),
        subNos: extrairSubNosDeBloco(preambulo, tituloPreambulo, nivelBloco),
        notaSimon: gerarNotaBancadaParaNo(tituloPreambulo, preambuloTexto, 0, aula.titulo),
      });
    }

    for (let i = 0; i < matchesBloco.length; i++) {
      const atual = matchesBloco[i];
      const proximo = matchesBloco[i + 1];
      const inicio = i === 0 && preambuloCorpoLen <= 120 ? 0 : atual.index;
      const fim = proximo ? proximo.index : fonteHtmlBruta.length;
      const htmlSecao = fonteHtmlBruta.slice(inicio, fim).trim();
      const tituloLimpo = extrairTextoPlano(atual[1]) || `Bloco Técnico ${i + 1}`;
      const textoPlano = extrairTextoPlano(htmlSecao);
      const numeroBloco = nosBrutos.length + 1;

      nosBrutos.push({
        id: `no-${String(numeroBloco).padStart(2, '0')}`,
        codigoCad: `BLK-${String(numeroBloco).padStart(2, '0')}`,
        indice: numeroBloco,
        titulo: tituloLimpo,
        htmlOriginal: htmlSecao,
        textoPlano,
        textoPlanoLower: textoPlano.toLowerCase(),
        grandezasDetalhadas: extrairGrandezasDetalhadas(textoPlano, 8),
        grandezas: extrairGrandezasFisicas(textoPlano, 8),
        destaquesPraticos: extrairDestaquesPraticos(htmlSecao, textoPlano),
        subNos: extrairSubNosDeBloco(htmlSecao, tituloLimpo, nivelBloco),
        notaSimon: gerarNotaBancadaParaNo(tituloLimpo, textoPlano, i, aula.titulo),
      });
    }
  }

  const tabelas = decomporTabelasHtml(aula.tabelas_html);
  const infoboxes = decomporInfoboxCampo(aula.infobox_campo);

  const textoTotal =
    nosBrutos.map((n) => n.textoPlano).join(' ') +
    ' ' +
    extrairTextoPlano(aula.tabelas_html) +
    ' ' +
    extrairTextoPlano(aula.infobox_campo);

  const grandezasDetalhadas = extrairGrandezasDetalhadas(textoTotal, 12);
  const grandezasGerais = grandezasDetalhadas.map((g) => g.valor);

  const {
    nosEnriquecidos,
    filosofiasAula,
    causosAula,
    desafiosAula,
    saideiraAula,
  } = vincularRoteiroAosNos(nosBrutos, tabelas, infoboxes, roteiro);

  const regraBancadaAula =
    filosofiasAula[0]?.principio ||
    nosEnriquecidos[0]?.notaSimon?.filosofia ||
    'Nunca decore um número solto sem entender qual fenômeno físico o governa.';

  return {
    nos: nosEnriquecidos,
    tabelas,
    infoboxes,
    grandezasGerais,
    grandezasDetalhadas,
    htmlAulaCompleta: fonteHtmlBruta,
    regraBancadaAula,
    filosofiasAula,
    causosAula,
    desafiosAula,
    saideiraAula,
  };
}

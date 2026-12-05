// src/data/conversas/tvr-pro-co-380v/06-03.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 06-03
// Troubleshooting Pressão/Temp/Fan/xL, Sensores NTC (10kΩ / 55kΩ a 25°C), Troca Compressor 8 Passos, Óleo FV50S e Louis Pasteur.

const F_P1 = {
  campo: 'conteudo_html',
  trecho:
    'P1 — Alta Pressão na Descarga Trigger: Pressão descarga ≥ 4,3 MPa. Recover: ≤ 4,0 MPa por 2 min. Reset: Automático. Sensor: CN17.',
};
const F_H8 = {
  campo: 'tabelas_html',
  trecho:
    'H8 Sensor HP com erro ≤ 0,3 MPa > 0,3 MPa Auto',
};
const F_PP = {
  campo: 'conteudo_html',
  trecho:
    'Trigger: Superheat ≤ 0°C por 20 min OU ≤ 5°C por 60 min. Sensores: CN4, CN5. ⚠️ PP indica risco de retorno de líquido ao compressor!',
};
const F_FAN_540 = {
  campo: 'conteudo_html',
  trecho:
    'xH9 = Proteção Escalada: xP9 aparece 10× em 120 min → reinício manual. Referência: Tensão DC normal entre P e N no fan module = 540V DC.',
};
const F_ESCAL = {
  campo: 'infobox_campo',
  trecho:
    'Quatro códigos usam proteção escalada: quando um erro simples se repete, o sistema ativa bloqueio com reinício manual. P2→H5 (3×/60min), P4→H6 (3×/100min), PL→C7 (3×/100min), xP9→xH9 (10×/120min).',
};
const F_DC_REF = {
  campo: 'infobox_campo',
  trecho:
    'Módulo inversor P-N = 450-650V (normal). 700V = xL2. Fan module P-N = 540V DC. Sempre medir com multímetro DC antes de substituir placas. Resistência fases compressor > 5Ω',
};
const F_SENS_25 = {
  campo: 'infobox_campo',
  trecho:
    'A 25°C: sensor ambiente/trocador = ~10 kΩ, sensor topo compressor/descarga = ~55 kΩ. Valor muito baixo = curto. MΩ/infinito = aberto. Inconsistente com temp. = defeituoso.',
};
const F_FV50S = {
  campo: 'infobox_campo',
  trecho:
    'Na substituição de compressor, usar exclusivamente FV50S. Óleo escuro/preto = contaminação, exigindo limpeza de todos compressores, separadores, acumuladores e filtros. Quantidades: 4L (8-12HP), 5L (14-16HP), 6L (18-22HP), 9L (24-30HP).',
};
const F_8PASSOS = {
  campo: 'conteudo_html',
  trecho:
    'Remover compressor e drenar óleo (agitar antes, drenar por tubo de descarga) Inspecionar óleo: Claro/transparente = OK. Escuro/preto = sistema contaminado Verificar óleo nos outros compressores: Limpo → Passo 6. Contaminado → Passos 4-5 Substituir separadores de óleo e acumuladores se contaminado',
};
const F_XL0 = {
  campo: 'conteudo_html',
  trecho:
    'xL0 — Inverter Module Protection Fiação compressor incorreta? → Reconectar Resistência entre 3 fases > 5Ω? → Substituir compressor Resistência isolação IPM soltos ou sem gel silicone? → Apertar/reaplicar',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '06-03',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 12,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Sexta, 8h30 na oficina. Compressor queimado em cima da bancada. Ao agitar e drenar pelo tubo de descarga, o óleo sai preto igual café passado de ontem. Juninho já traz um compressor novo e uma lata de óleo POE genérico na mão.',
      fonte: [F_8PASSOS, F_FV50S],
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Para tudo e esconde essa lata de POE! Primeiro: no TVR Pro CO só entra óleo exclusivo **FV50S**. Segundo: saiu óleo preto? O sistema inteiro tá contaminado — se soldar compressor novo assim, ele morre em semanas!',
      fonte: F_FV50S,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto:
        'Mas o outro compressor do gabinete ainda tava rodando! Mesmo assim eu tenho que conferir o óleo dele, trocar separador, acumulador e revisar filtros?',
      fonte: F_8PASSOS,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto:
        'Sem negociação! O protocolo dos 8 passos exige inspecionar todos os compressores: óleo escuro = substituir separadores de óleo e acumuladores, limpar filtros, lavar com óleo limpo e completar com **FV50S** exato pro porte!',
      fonte: [F_8PASSOS, F_FV50S],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'E antes de chegar no extremo de trocar compressor, o Tópico 06-03 amarra todos os alarmes que avisam o desastre antes: pressão (`P1`, `P2`, `H8`), temperatura (`P4`, `P5`, `PL`, `PP`), fan (`xP9`/`xH9`) e subcódigos `xL`!',
      fonte: [F_P1, F_H8, F_PP, F_FAN_540],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Falando em alarme que avisa cedo: eu nunca tinha visto esse código `PP` antes. Ele tem a ver com pressão alta ou com superaquecimento?',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'O display exibe o código `PP` (monitorado pelos sensores `CN4` e `CN5`). O que o `PP` está alertando e qual é o gatilho exato?',
      fonte: [F_PP, F_P1],
      opcoes: [
        {
          id: 'a',
          texto:
            'Superheat insuficiente (≤ 0°C por 20 min OU ≤ 5°C por 60 min) — alerta direto de risco de retorno de líquido ao compressor!',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Cirúrgico! `PP` grita "risco de golpe de líquido!" quando o superheat fica ≤ **0°C** por 20 min ou ≤ **5°C** por 60 min — cheque sensores `CN4`/`CN5`, isolamento térmico e excesso de carga!',
              fonte: F_PP,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Pressão de descarga altíssima acima de 4,3 MPa por falta de ventilação.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto:
                'Pressão ≥ **4,3 MPa** é `P1`! `PP` é o oposto no superheat: superheat baixo demais (≤ **0°C**/20 min ou ≤ **5°C**/60 min) ameaçando retorno de líquido!',
              fonte: [F_P1, F_PP],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Velocidade baixa do ventilador do condensador 10 vezes em 120 minutos.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'Velocidade baixa do fan é `xP9` (escalando pra `xH9` após 10× em 120 min). `PP` é superheat insuficiente com risco de liquid slugging!',
              fonte: [F_FAN_540, F_PP],
            },
          ],
        },
      ],
    },

    // ── 3. SENSORES, FAN & SUBCÓDIGOS xL NO GUARDANAPO ──────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Atalho de ouro pra testar sensor NTC no multímetro em temperatura ambiente (**25°C**): sensor ambiente/trocador bate perto de **10 kΩ**; sensor de topo/descarga do compressor bate perto de **55 kΩ**! Muito baixo = curto; MΩ/infinito = aberto!',
      fonte: F_SENS_25,
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Na linha do fan (`xP9` → `xH9`, 10× em 120 min), mede sempre a tensão DC entre `P` e `N` no fan module: o normal cravado é **540V** DC! Se fugiu disso, olhe alimentação e placa de filtro AC antes de trocar o fan module.',
      fonte: [F_FAN_540, F_DC_REF],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E quando cai num subcódigo `xL0` ou `xL2` no módulo inverter? O que eu meço primeiro pra não errar o culpado?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto:
        'Mediu `P-N` no inversor? Normal é **450-650V**; acima de **700V** é `xL2` (retificador/rede). No `xL0`, checa fiação, fases do compressor (> **5Ω** condena!), isolação, parafusos do IPM e gel silicone no heat sink!',
      fonte: [F_DC_REF, F_XL0],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Procedimento — Troca de Compressor e Tabela de Sensores',
      imagem: '/images/academia/trane-tvrpro-co/parte-06/topico06-03/infografico.jpg',
      enunciado:
        'Olha o guia dos 8 passos de troca de compressor e referência de sensores. A **25°C**, você mede um sensor de descarga (`T7C`) e o multímetro marca **10 kΩ**. Qual o veredito técnico?',
      fonte: [F_SENS_25, F_FV50S],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Sensor defeituoso (ou trocado por modelo errado!): a 25°C o de descarga deve marcar ~55 kΩ, enquanto ~10 kΩ é do sensor ambiente/trocador',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Olho de laboratório! **10 kΩ** a **25°C** é curva de ambiente/trocador (`T3`/`T4`). O de topo/descarga tem que marcar ~**55 kΩ** a **25°C** — alguém pôs o sensor errado ou ele desviou da curva!',
              fonte: F_SENS_25,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Leitura perfeita: todos os sensores NTC do TVR Pro CO valem 10 kΩ a 25°C',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Pegadinha clássica! Só ambiente/trocador vale ~**10 kΩ** a **25°C**; topo de compressor/descarga vale ~**55 kΩ**!',
              fonte: F_SENS_25,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Significa que o sensor está aberto (circuito rompido)',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto:
                'Sensor aberto marca MΩ ou infinito! **10 kΩ** a **25°C** num ponto que exige ~**55 kΩ** indica desvio severo ou sensor trocado de família.',
              fonte: F_SENS_25,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Logística — Estoque de Óleo Exclusivo FV50S pós-Contaminação',
      formula: 'Óleo Total (L) = Volume Módulo Grande + (2 × Volume Módulos Menores)',
      enunciado:
        'Numa bateria modular contaminada com óleo escuro, você precisa fazer limpeza completa e recarga de óleo exclusivo **FV50S** em **1** módulo **24-30HP** (9L) e **2** módulos **14-16HP** (5L cada). Quantos **litros** de `FV50S` você precisa levar pra obra?',
      unidade: 'litros',
      respostaCorreta: 19,
      tolerancia: 0.2,
      leituras: [
        { rotulo: '1× Módulo 24-30HP', valor: '9 L de FV50S' },
        { rotulo: '2× Módulos 14-16HP', valor: '5 L cada (FV50S)' },
        { rotulo: 'Óleo obrigatório', valor: 'Exclusivo FV50S (PVE)' },
      ],
      opcoesRapidas: [14, 15, 19, 27],
      fonte: F_FV50S,
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Almoxarifado redondo! `9 + (2 × 5)` = 19 litros de `FV50S` na carrinha — zero improviso com óleo errado e zero retorno por falta de fluido!',
          fonte: F_FV50S,
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto:
            'Puxa da tabela do `FV50S`: **24-30HP** leva 9L e cada **14-16HP** leva 5L (`2 × 5 = 10`). Soma `9 + 10` = 19 litros!',
          fonte: F_FV50S,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Compressor Novo que Durou 40 Dias Porque Ninguém Olhou o Óleo Velho',
      fonte: [F_8PASSOS, F_FV50S],
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto:
            'Uma empresa terceirizada trocou um compressor queimado numa **24-30HP**, botou o novo, fez vácuo rápido e entregou. Quarenta dias depois, o compressor novo travou igualzinho.',
          fonte: F_FV50S,
        },
        {
          quem: 'juninho',
          emocao: 'curioso',
          texto:
            'O que eles pularam na hora da troca?',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Não agitaram nem drenaram o óleo pra olhar a cor! O óleo estava preto de contaminação ácida — deixaram o separador velho, os acumuladores velhos e ainda completaram com óleo errado em vez de 9L de **FV50S**.',
          fonte: [F_8PASSOS, F_FV50S],
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'A economia de pular os passos 2 a 5 custou o dobro em compressor e mão de obra. Óleo preto exige limpeza sistêmica completa!',
          fonte: [F_8PASSOS, F_FV50S],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'A proteção escalada xH9 trava com reinício manual quando xP9 (falha de velocidade do fan) ocorre 10 vezes em 120 minutos.',
      verdade: true,
      fonte: [F_FAN_540, F_ESCAL],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! São 4 travamentos escalados: `P2→H5` (3×/60 min), `P4→H6` (3×/100 min), `PL→C7` (3×/100 min) e `xP9→xH9` (10×/120 min)!',
          fonte: F_ESCAL,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Se faltar óleo FV50S na hora de trocar o compressor do TVR Pro CO, posso completar com qualquer óleo sintético que tiver no carro.',
      verdade: false,
      fonte: F_FV50S,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito destruidor! O manual exige **exclusivamente FV50S** nas quantidades exatas (4L **8-12HP**, 5L **14-16HP**, 6L **18-22HP**, 9L **24-30HP**).',
          fonte: F_FV50S,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (LOUIS PASTEUR) ──────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Louis Pasteur na Oficina: Não Se Coloca Órgão Novo em Corpo Contaminado',
      principio:
        'Substituir o componente queimado sem eliminar a contaminação que o matou garante a repetição exata da falha em prazo ainda menor.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Se azedou o leite dentro da jarra, não adianta só derramar o que tá por cima e jogar leite fresco em cima do fundo sujo — em duas horas o leite bom vira coalhada igual.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Louis Pasteur provou que o inimigo invisível contamina tudo o que toca. Numa queima de compressor, óleo escuro significa circuito inteiro infectado: sem limpar filtros, trocar separador/acumulador e usar **FV50S** puro, o compressor novo já nasce condenado.',
          fonte: [F_8PASSOS, F_FV50S],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual conjunto de valores de diagnóstico do Tópico 06-03 fecha 100% com o manual?',
      fonte: [F_SENS_25, F_DC_REF, F_PP, F_FV50S, F_P1],
      opcoes: [
        {
          id: 'a',
          texto:
            'A 25°C: ambiente/trocador ~10 kΩ e descarga ~55 kΩ; Fan DC P-N = 540V DC; PP = superheat ≤ 0°C/20 min ou ≤ 5°C/60 min; óleo exclusivo FV50S (4/5/6/9L).',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Diagnóstico cirúrgico! **10 kΩ** vs **55 kΩ** a **25°C**, **540V** DC no fan module, `PP` protegendo contra golpe de líquido e **FV50S** nas doses exatas!',
              fonte: [F_SENS_25, F_DC_REF, F_PP, F_FV50S],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'A 25°C: descarga ~10 kΩ e ambiente ~55 kΩ; Fan DC P-N em baixa tensão; óleo mineral comum na troca.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Invertido nos sensores, errado na tensão (**540V** DC) e fatal no óleo (só **FV50S**)!',
              fonte: [F_SENS_25, F_DC_REF, F_FV50S],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'H8 indica pressão acima de 4,3 MPa e óleo preto dispensa trocar separador e acumulador.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                '`H8` dispara em pressão ≤ **0,3 MPa** (sensor HP), e óleo preto obriga trocar separadores, acumuladores e lavar todo o circuito!',
              fonte: [F_H8, F_8PASSOS],
            },
          ],
        },
      ],
    },

    // ── 8. REFERÊNCIA & SAIDEIRA ────────────────────────────────────────────
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto:
        'Quer as curvas completas R×T dos sensores (Tables 6-3.1 e 6-3.2), todos os subcódigos `xL` e a tabela de óleo `FV50S`? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Alertas críticos:** `P1` (≥ **4,3 MPa** / ≤ **4,0 MPa**), `H8` (≤ **0,3 MPa**), `PP` (superheat ≤ **0°C**/20 min ou ≤ **5°C**/60 min) e 4 travamentos (`H5`, `H6`, `C7`, `xH9`).',
        '**Multímetro rápido:** a **25°C**, ambiente/trocador = ~**10 kΩ** e descarga = ~**55 kΩ**; inversor `P-N` = **450-650V** (`xL2` > **700V**) e fan `P-N` = **540V** DC.',
        '**Troca de compressor:** agitar/drenar e olhar a cor do óleo — preto = trocar separadores/acumuladores e limpar tudo; usar só **FV50S** (4L **8-12HP**, 5L **14-16HP**, 6L **18-22HP**, 9L **24-30HP**).',
      ],
      proxima:
        'No último tópico do curso (06-04) fechamos com chave de ouro: RS-485 no osciloscópio, modo diodo no IPM, P-traps e a química mortal do Copper Plating!',
      fonte: [F_P1, F_H8, F_PP, F_ESCAL, F_SENS_25, F_DC_REF, F_8PASSOS, F_FV50S],
    },
  ],
};

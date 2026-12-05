// src/data/conversas/tvr-pro-co-380v/02-01.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 02-01
// Layout Físico dos 13 Componentes, Classes A/B/C, Inspeção por 5 Zonas e Leonardo da Vinci.

const F_13 = {
  campo: 'conteudo_html',
  trecho:
    'O manual (Figures 2-1.1, 2-1.2 e 2-1.3) identifica 13 componentes funcionais numerados que estão presentes em todas as classes de chassi. A numeração é idêntica nos três layouts',
};
const F_COMP = {
  campo: 'conteudo_html',
  trecho:
    '1 — Compressor: Componente motor do ciclo frigorígeno. Comprime o gás refrigerante R-410A de baixa pressão para alta pressão. No chassi 8-16HP, há 1 compressor; nos chassi 18-22HP e 24-30HP, há 2 compressores.',
};
const F_CLASSE_B = {
  campo: 'conteudo_html',
  trecho:
    'Chassi Classe B — Unidades de 18 a 22HP Configuração geral: 2 compressores (item 1, 1) — localizados lado a lado na parte inferior direita 2 ventiladores (item 8, 8) + 2 motores (item 7, 7) — lado a lado no topo 2 sensores de descarga (item 2, 2) — um para cada compressor',
};
const F_CLASSE_C = {
  campo: 'conteudo_html',
  trecho:
    'Chassi Classe C — Unidades de 24 a 30HP Configuração geral: 2 compressores (item 1, 1) — na parte inferior direita, com mais espaçamento 2 ventiladores (item 8, 8) + 2 motores (item 7, 7) — no topo 2 acumuladores (item 11, 11) — o gabinete ampliado permite dois acumuladores visíveis no topo',
};
const F_TAB_MULT = {
  campo: 'tabelas_html',
  trecho:
    'Multiplicidade por Classe de Chassi Classe HP Compressores Ventiladores Sensores de Descarga Acumuladores A 8-16 1 1 1 1 B 18-22 2 2 2 1 C 24-30 2 2 2 2',
};
const F_SEG = {
  campo: 'infobox_campo',
  trecho:
    'Os compressores (item 1) operam com tensão de alimentação de 380V e as tubulações de descarga podem atingir temperaturas superiores a 100°C. Ao realizar qualquer inspeção ou manutenção na Zona 4 (compressores), o técnico DEVE usar luvas isolantes, óculos de proteção e garantir que o disjuntor principal esteja desligado e sinalizado (Lock-Out/Tag-Out)',
};
const F_SENS_DESC = {
  campo: 'infobox_campo',
  trecho:
    'Nas unidades de 18 a 30HP, existem 2 sensores de temperatura de descarga (item 2), um para cada compressor. Um código de erro de superaquecimento pode estar vinculado a apenas UM dos compressores.',
};
const F_STOPS = {
  campo: 'infobox_campo',
  trecho:
    'As válvulas de serviço (stop valves) do lado líquido (9) e do lado gás (10) estão SEMPRE na parte inferior frontal do gabinete, em TODAS as classes de chassi.',
};
const F_HELICE = {
  campo: 'infobox_campo',
  trecho:
    'se a unidade tem 1 hélice visível no topo, ela possui 1 compressor (Classe A, 8-16HP). Se tem 2 hélices, ela possui 2 compressores (Classes B/C, 18-30HP).',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '02-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Quarta, 14h20 na cobertura de um shopping. Condensadora Classe C (**30HP**) aberta, sol a pino. Juninho já enfia o braço sem luva na parte de baixo pra tocar o tubo de descarga e ver "se tá quente".',
      fonte: F_CLASSE_C,
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Freia esse braço, campeão! A Zona 4 tem compressores em **380V** e tubo de descarga passando de **100°C**. Quer assar o antebraço ou testar o disjuntor no peito?',
      fonte: F_SEG,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Opa, valeu, Simon! Vou pôr luva isolante, óculos e travar o disjuntor. Mas abre o olho comigo: aqui dentro parece um labirinto de tubo de cobre — por onde eu começo sem me perder?',
      fonte: F_SEG,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'A boa notícia: nas três classes de chassi (A, B e C), o manual usa a MESMA numeração universal de 1 a 13. Decorou uma vez, você se acha em qualquer gabinete de **8-16HP** até **24-30HP**!',
      fonte: [F_13, F_COMP],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'E a vistoria nunca é caça ao tesouro aleatória: a gente trabalha de cima pra baixo em 5 zonas — Topo, Superior Interno, Central, Inferior dos compressores e Inferior Frontal das stop valves.',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'E qual a diferença real quando eu saio de uma Classe B (**18-22HP**) pra essa grandona Classe C (**24-30HP**), se as duas têm 2 ventiladores no topo?',
      fonte: F_COMP,
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Tanto o Chassi Classe B (**18** a **22HP**) quanto o Classe C (**24** a **30HP**) têm 2 compressores, 2 ventiladores e 2 sensores de descarga. Qual componente duplica só no Classe C?',
      fonte: [F_CLASSE_B, F_CLASSE_C, F_TAB_MULT],
      opcoes: [
        {
          id: 'a',
          texto: 'O Acumulador de sucção (item 11) — passa de 1 no Classe B para 2 no Classe C.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Olho de raio-X! O Classe C (**24** a **30HP**) ganha gabinete maior e 2 acumuladores (item 11), além de mais espaço pra manutenção e acesso lateral facilitado.',
              fonte: [F_CLASSE_C, F_TAB_MULT],
            },
          ],
        },
        {
          id: 'b',
          texto: 'As válvulas de serviço (stop valves 9 e 10) — vão para o topo no Classe C.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Jamais! Stop valves de líquido (9) e gás (10) ficam SEMPRE na parte inferior frontal em todas as classes. O que dobra no Classe C são os acumuladores (2 no topo)!',
              fonte: [F_STOPS, F_CLASSE_C],
            },
          ],
        },
        {
          id: 'c',
          texto: 'O Oil Separator (item 4) e a EXV (item 6) dobram no Classe C.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'Oil separator e EXV continuam 1 só! Quem dobra ao subir do Classe B pro Classe C é o acumulador de sucção (item 11: de 1 pra 2).',
              fonte: F_TAB_MULT,
            },
          ],
        },
      ],
    },

    // ── 3. ANATOMIA EM 5 ZONAS NO GUARDANAPO ────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'Bora descer o prédio interno: Zona 1 (Topo) tem hélice (8) e motor (7). Já sabe antes de abrir: 1 hélice = 1 compressor (**8-16HP**); 2 hélices = 2 compressores (**18-30HP**)!',
      fonte: F_HELICE,
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Zona 2 (Superior Interno): condensador (5), separador de óleo (4) e acumulador (11). Zona 3 (Central): cérebro hidráulico — `EXV` (6), pressostato de baixa (12) e solenoides (13).',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto:
        'Zona 4 (Inferior): compressores (1), sensores de descarga (2) e sensor de alta pressão (3). E Zona 5 (Inferior Frontal): stop valves de líquido (9) e gás (10) pro teu manifold — nunca mexa nas solenoides (13) na mão!',
      fonte: F_STOPS,
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto:
        'Atenção redobrada nas **18** a **30HP**: tem 2 sensores de descarga (item 2), um pra cada compressor! Erro de superaquecimento pode ser só de um — testar e trocar o sensor do vizinho não resolve nada.',
      fonte: F_SENS_DESC,
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Anatomia — Comparativo Classes A, B e C',
      imagem: '/images/academia/trane-tvrpro-co/parte-02/topico02-01/infografico.jpg',
      enunciado:
        'Olha o guia de layout interno das três classes de chassi. Você chega num sistema de **22HP** com alarme de superaquecimento na descarga. Qual postura segue o mapa corretamente?',
      fonte: [F_CLASSE_B, F_SENS_DESC, F_SEG, F_STOPS],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Reconhecer Classe B (2 compressores), aplicar LOTO/EPI (380V / >100°C) e testar ambos os sensores de descarga',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Padrão ouro! **18** a **22HP** é Classe B (2 compressores, 2 sensores de descarga). Travou disjuntor, vestiu EPI contra **380V** e **100°C**, e conferiu qual dos dois sensores tá fora!',
              fonte: [F_CLASSE_B, F_SEG, F_SENS_DESC],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Conectar o manifold nas válvulas solenoides (item 13) na zona central',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Nem pensar! Manifold entra SEMPRE nas stop valves (9 e 10) na parte inferior frontal; as solenoides (13) são automáticas e não têm operação manual.',
              fonte: F_STOPS,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Trocar logo o único sensor de descarga existente porque 22HP só tem 1 compressor',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Só tem 1 compressor até **16HP**! De **18** a **30HP** são 2 compressores e 2 sensores de descarga — trocar no chute dá 50% de chance de pagar mico!',
              fonte: [F_COMP, F_CLASSE_B, F_SENS_DESC],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Inventário — Acumuladores numa Casa de Máquinas Mista',
      formula: 'Total = (Qtd B × Acum_B) + (Qtd C × Acum_C)',
      enunciado:
        'Você faz preventiva numa bateria com **1** módulo Classe B (**18-22HP**) e **2** módulos Classe C (**24-30HP**). Pela tabela de multiplicidade por chassi, quantos **acumuladores de sucção** (item 11) existem ao todo pra inspecionar?',
      unidade: 'acumuladores',
      respostaCorreta: 5,
      tolerancia: 0.1,
      leituras: [
        { rotulo: '1× Chassi Classe B (18-22HP)', valor: '1 acumulador / módulo' },
        { rotulo: '2× Chassi Classe C (24-30HP)', valor: '2 acumuladores / módulo' },
        { rotulo: 'Item universal', valor: 'Item 11 (Accumulator)' },
      ],
      opcoesRapidas: [3, 4, 5, 6],
      fonte: [F_CLASSE_B, F_CLASSE_C, F_TAB_MULT],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Contagem afiada! 1 acumulador no Classe B + 2 em cada Classe C (`1 + 2×2`) = 5 acumuladores no checklist. Ninguém esquece o segundo vaso do Classe C!',
          fonte: F_TAB_MULT,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Cuidado com a pegadinha entre B e C: o Classe B tem 1 acumulador, mas cada Classe C tem 2. Então `1 + (2 × 2)` = 5 acumuladores!',
          fonte: F_TAB_MULT,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Sensor de Descarga Novo que Não Apagava o Erro — Porque Era o Vizinho',
      fonte: F_SENS_DESC,
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Um técnico passou o dia trocando o sensor de descarga de uma condensadora de **24HP**. Botava peça nova, ligava a máquina, e o alarme voltava em dez minutos. Jurou que a placa tava louca.',
          fonte: [F_SENS_DESC, F_CLASSE_C],
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'Deixa eu adivinhar: ele tava trocando o sensor do compressor bom enquanto o do outro compressor tava solto do poço!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Exatamente! Nas **18** a **30HP** existem 2 sensores de descarga (item 2). O erro apontava pro compressor 2, mas ele só olhou o primeiro tubo que viu pela frente.',
          fonte: F_SENS_DESC,
        },
        {
          quem: 'bia',
          emocao: 'confiante',
          texto:
            'Cinco minutos de mapa interno e pasta térmica no sensor certo resolveram o que um dia inteiro de troca de peças não conseguiu.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Basta contar as hélices no topo da condensadora (sem abrir o painel) para saber se ela tem 1 ou 2 compressores.',
      verdade: true,
      fonte: F_HELICE,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade prática! 1 hélice no topo = 1 compressor (Classe A, **8-16HP**); 2 hélices = 2 compressores (Classes B/C, **18-30HP**).',
          fonte: F_HELICE,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'A posição das stop valves de líquido (9) e gás (10) muda conforme a classe de chassi, subindo pro meio no Classe C.',
      verdade: false,
      fonte: F_STOPS,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'serio',
          texto:
            'Mito! Em TODAS as classes (A, B e C), as stop valves 9 e 10 ficam sempre na parte inferior frontal do gabinete, prontas pro manifold.',
          fonte: F_STOPS,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (LEONARDO DA VINCI) ──────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Leonardo da Vinci no Gabinete: Anatomia Antes do Bisturi',
      principio:
        'Abrir uma máquina sem mapa mental é cirurgia no escuro — conhecer a posição e a função de cada órgão transforma improviso em precisão.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Até pra consertar a masseira da padaria eu peço pro mecânico mostrar o desenho antes de desmontar. Quem sai tirando parafuso sem saber onde mora cada peça sempre termina com parafuso sobrando na mão.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Leonardo da Vinci passou anos desenhando anatomia antes de pintar um único músculo. No TVR Pro CO, os 13 componentes padronizados em 5 zonas são a anatomia da condensadora — salvam teu dedo dos **380V** e dos **100°C**, e encurtam o diagnóstico pela metade.',
          fonte: [F_13, F_SEG],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual trio resume corretamente a inspeção de um chassi Classe C (**24** a **30HP**) segundo o manual?',
      fonte: [F_CLASSE_C, F_SEG, F_STOPS, F_TAB_MULT],
      opcoes: [
        {
          id: 'a',
          texto:
            '2 compressores, 2 sensores de descarga, 2 acumuladores; stop valves (9/10) na inferior frontal; LOTO e EPI obrigatórios na Zona 4 (380V / >100°C).',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Impecável! Classe C (**24** a **30HP**) dobra compressores, ventiladores, sensores e acumuladores; stop valves na inferior frontal e LOTO/EPI contra **380V** e **100°C**.',
              fonte: [F_CLASSE_C, F_SEG, F_STOPS, F_TAB_MULT],
            },
          ],
        },
        {
          id: 'b',
          texto:
            '1 compressor grande, 2 ventiladores, 1 acumulador; stop valves na lateral esquerda; inspeção livre sem EPI.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Errado nos três! Classe C tem 2 compressores e 2 acumuladores, stop valves sempre na inferior frontal e Zona 4 exige EPI e LOTO (**380V** / **100°C**)!',
              fonte: [F_CLASSE_C, F_SEG, F_STOPS],
            },
          ],
        },
        {
          id: 'c',
          texto:
            '2 compressores e 1 acumulador idênticos ao Classe B, variando apenas a cor do gabinete.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'bem-humorado',
              texto:
                'Não é só pintura! O Classe C (**24** a **30HP**) traz 2 acumuladores (item 11) em gabinete ampliado, enquanto o Classe B tem apenas 1.',
              fonte: [F_CLASSE_C, F_TAB_MULT],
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
        'Quer o mapa numerado dos 13 componentes e a tabela completa de distribuição por zonas nas Classes A, B e C? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**13 componentes universais:** a numeração de 1 a 13 vale para todas as classes, inspecionadas de cima para baixo (Zonas 1 a 5).',
        '**Multiplicidade:** Classe A (**8-16HP**) = 1 comp/1 vent/1 acum; Classe B (**18-22HP**) = 2/2/1; Classe C (**24-30HP**) = 2/2/2.',
        '**Segurança e serviço:** Zona 4 opera em **380V** e acima de **100°C** (EPI + LOTO); stop valves 9 e 10 ficam sempre na parte inferior frontal.',
      ],
      proxima:
        'No Tópico 02-02 vamos ligar os pontos no diagrama de tubulação: conhecer T3, T4, EXVA e o trabalho das solenoides SV2, SV4 e SV7!',
      fonte: [F_13, F_COMP, F_TAB_MULT, F_SEG, F_STOPS],
    },
  ],
};

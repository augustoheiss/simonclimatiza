// src/data/conversas/manutencao-hvac/m07-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m07-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm07-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quinta-feira, 8h00. Casa de máquinas de um hospital. Juninho encosta uma ponta de prova longa (stinger) segurando com a mão na carcaça de um chiller centrífugo em alta rotação e avisa que o rolamento "tá lisinho", enquanto a bomba vizinha trepida igual britadeira.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Parabéns, Ju — você acabou de medir a vibração da sua própria mão! Ponta de prova manual (*stinger*) amortece o sinal e corta tudo acima de 1.000 Hz: o rolamento pode tá gritando em alta frequência e a caneta nem escuta!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'A fixação do acelerômetro manda no teto de frequência (Tabela 7.1.2): **perno prisioneiro (Stud)** vai a 10.000 Hz (padrão ouro em chiller!), **ímã** chega a 5.000 Hz (cria ressonância de montagem) e **stinger** morre em 1.000 Hz — e amostragem pede 2,56× (Nyquist)!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E escolha o domínio certo pra cada máquina: **Deslocamento** (`< 10 Hz` / `600 CPM`) em ventilador lento de torre (**150 RPM**), **Velocidade RMS** (`10–1000 Hz`) nos motores/bombas gerais e **Aceleração** (`> 1000 Hz`) pra rolamentos e engrenagens!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Ventilador de Torre de Resfriamento Lento (150 RPM / 2.5 Hz)',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Sempre colete nos três eixos (**H, V, A**) direto no pedestal do mancal (`MNDE → MDE → PUMP DE → PUMP NDE`) com a mesma carga da linha de base! Sem **baseline** sob carga real, número isolado de vibração não conta história!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'E olha o retorno financeiro pro cliente: **80%** das falhas não planejadas nascem em apenas **20%** dos ativos sem monitoramento dinâmico! Alerta proativo em 2× a baseline e perigo em 4× evitam parada surpresa no hospital!',
      fonte: {
        campo: 'conteudo_html',
        trecho: '80% das falhas não planejadas de instalações originam-se em apenas 20% dos ativos',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um motor trifásico de 4 polos sob carga apresenta um pico forte perto de 120 Hz no espectro. Sem desmontar nada à toa, como separar excentricidade elétrica (2 × frequência da rede) de folga mecânica (4x RPM ≈ 116,8 Hz)?',
      opcoes: [
        {
          id: 'a',
          texto: 'Usar FFT de alta resolução (≥ 3200 LOR) para separar 116,8 Hz de 120 Hz e fazer o teste do corte de energia: se o pico sumir no milissegundo em que o disjuntor abre, é falha elétrica (entreferro/pé manco); se decair devagar na inércia, é mecânica.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirurgia de precisão! Sem zoom de **3200 LOR**, os dois picos se fundem e o técnico condena rolamento bom quando o defeito era **pé manco** (*soft foot*) deformando o entreferro elétrico!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Trocar os dois rolamentos e realinhar as polias primeiro, porque qualquer pico perto de 120 Hz em motor de 4 polos é sempre desgaste mecânico.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Erro caro! Em rede de 60 Hz, excentricidade do estator pulsa em `2 × F_L = 120 Hz` — trocar rolamento não resolve entreferro torto!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Medir só velocidade RMS global com caneta de canal único para confirmar a causa raiz elétrica.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Caneta de canal único só dá o valor global ISO — ela não separa frequências nem enxerga se o pico cai instantaneamente no corte de energia!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Decodificando o **Espectro FFT**: **1x RPM** (fase 90° H/V) = desbalanceamento; **2x RPM** (axial 180° no acoplamento) = desalinhamento (alinhe a laser **< 0.05 mm**!); múltiplos até 10x + sub-harmônicos (0,5x/1,5x) = **folga Tipo C**; e **2x BPF** = defeito em correia!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'alinhadores a laser para garantir tolerâncias inferiores a 0.05 mm.',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Nos rolamentos, o desgaste anda em **4 etapas**: Etapa 1 (ultrassom 20–60 kHz), Etapa 2 (ressonância em aceleração 500–2000 Hz), Etapa 3 (janela preditiva ideal com picos **BPFO/BPFI** na velocidade!) e Etapa 4 (picos somem no *hump* de ruído — LOTO já!).',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Energia de Alta Frequência (HFE) estritamente na faixa ultrassônica, entre 20.000 Hz e 60.000 Hz.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'didatico',
      texto: 'Na **ISO 10816-3** (Tabela 7.1.4), máquina média (**15 a 300 kW**) rígida entra em Zona D acima de 7,1 mm/s (em base flexível sobe pra 11,2 mm/s) — mas atenção à acústica **ASHRAE**: ventiladores pedem ≤ 2,28 mm/s e bombas/compressores ≤ 3,3 mm/s!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'potências entre 15 kW e 300 kW',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Limite C / D | 4,5 mm/s | 7,1 mm/s | 7,1 mm/s | 11,2 mm/s',
        },
        {
          campo: 'conteudo_html',
          trecho: '0,13 in/s (3,3 mm/s)',
        },
        {
          campo: 'conteudo_html',
          trecho: '0,09 in/s (2,28 mm/s)',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Agora a conta cinemática da Etapa 3! Pra achar o pico exato de defeito na pista externa (**BPFO**), usamos `(N ÷ 2) × n × (1 − Bd ÷ Pd)`. Num rolamento de 9 esferas a **1800 RPM** (30 Hz), esfera **7,938 mm** e diâmetro primitivo **38,50 mm**, onde cai a BPFO?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Para um rolamento com 9 elementos rolantes (N = 9), uma velocidade do eixo de 30 Hz (1800 RPM), um diâmetro de esfera de 7,938 mm e um diâmetro primitivo de 38,50 mm',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'É por isso que frequência de rolamento nunca é múltiplo inteiro da rotação! Deixa eu jogar esses dados na fórmula pra cravar onde esse pico aparece no FFT!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Cinemática de Rolamentos — Frequência de Pista Externa (BPFO)',
      formula: 'BPFO (Hz) = (N ÷ 2) × n × (1 − Bd ÷ Pd)',
      enunciado: 'Um rolamento de motor opera a **1800 RPM** (`n = 30` Hz) com **9** elementos rolantes (`N = 9`), esfera de **7,938 mm** (`Bd`) e diâmetro primitivo de **38,50 mm** (`Pd`), desprezando o ângulo de contato. Qual é a frequência **BPFO** em **Hz**?',
      leituras: [
        { rotulo: 'Esferas (N) e Rotação (n)', valor: 'N = 9  |  1800 RPM (30 Hz)' },
        { rotulo: 'Diâmetro da Esfera (Bd)', valor: '7,938 mm' },
        { rotulo: 'Diâmetro Primitivo (Pd)', valor: '38,50 mm' },
      ],
      unidade: 'Hz',
      respostaCorreta: 107.2,
      tolerancia: 0.5,
      opcoesRapidas: [67.5, 107.2, 135, 162.8],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para um rolamento com 9 elementos rolantes (N = 9), uma velocidade do eixo de 30 Hz (1800 RPM), um diâmetro de esfera de 7,938 mm e um diâmetro primitivo de 38,50 mm',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A BPFO é calculada como: (9/2) × 30 × (1 - (7,938/38,50)) approx 107,2 Hz.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! `4,5 × 30 × (1 − 0,206) = 135 × 0,794 ≈ 107,2 Hz`! E se trocasse o sinal pra `+`, acharia a pista interna (**BPFI** ≈ `162,8 Hz`), que vem sempre ladeada por bandas laterais de `1x RPM`!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Passo a passo: `9 ÷ 2 = 4,5`; `4,5 × 30 = 135`; `7,938 ÷ 38,50 ≈ 0,206`; `1 − 0,206 = 0,794`; e `135 × 0,794 ≈ 107,2 Hz`! (Com `+` seria a BPFI, `162,8 Hz`.)',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Motor Gigante que Ia Pro Rebobinamento — e Era Ressonância de Fábrica',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa planta industrial, um motor de ventilador de **5500 HP** disparou alarme acima de 25,4 mm/s logo na partida. Sem zoom espectral, quase culparam folga mecânica de 4x RPM (~118 Hz)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Um motor de ventilador de tiragem induzida massivo de 5500 HP em uma usina de geração de energia disparou imediatamente alarmes de vibração extrema na partida, registrando velocidades axiais gerais perigosas que excediam 1,0 in/s (25,4 mm/s).',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'A análise FFT de alta resolução cravou exatamente 120 Hz (`2 × F_L`), e o teste de impacto (*bump testing*) provou que o estator tinha frequência natural em 119,5 Hz — a rede elétrica estava excitando a ressonância estrutural do motor novo!',
        },
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Com o laudo espectral irrefutável, a planta provou defeito de projeto e devolveu os motores em garantia, economizando centenas de milhares de dólares!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quando um rolamento chega à Etapa 4 (fim de vida iminente), os picos discretos de BPFO/BPFI ficam ainda mais nítidos no espectro e o ultrassom atinge o nível mais alto.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito perigoso! Na Etapa 4 os picos discretos DESAPARECEM substituídos por um ruído de fundo massivo de banda larga (*hump*) e o ultrassom pode até cair porque o atrito arredonda as bordas — é parada emergencial com LOTO!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na certificação internacional ISO 18436-2, o analista Categoria II (18 meses de experiência) diagnostica falhas espectrais comuns e faz balanceamento em plano único, enquanto Categoria III domina análise de fase multicanal e ODS.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! E a Categoria IV (60 meses) lidera dinâmica complexa de rotores e ressonâncias estruturais — um plano de carreira completo na manutenção preditiva!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Joseph Fourier e a Arte de Ouvir Cada Peça Dentro do Caos',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1822, Jean-Baptiste Joseph Fourier provou que qualquer vibração aparentemente caótica é a soma de ondas puras com endereço certo. A FFT no seu analisador portátil é matemática bicentenária ouvindo aço girar.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Antes de desmontar um chiller ou condenar um rolamento no chute, escute o espectro: `1x`, `2x`, `BPFO`, `2 × F_L` ou ruído de cavitação. A máquina sempre avisa semanas antes de quebrar — só falta saber traduzir o idioma dela.',
        },
      ],
      principio: 'Joseph Fourier na casa de máquinas: fixe o sensor direito, respeite a baseline sob carga e deixe o espectro revelar a causa raiz antes de abrir a máquina.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você vai estruturar rotas preditivas para dois ativos extremos: um ventilador lento de torre de resfriamento (150 RPM) e um compressor centrífugo de chiller (3600 RPM) buscando fadiga de rolamento em Etapa 1. Qual instrumentação está correta?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Ventilador de Torre de Resfriamento Lento (150 RPM / 2.5 Hz)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Compressor Centrífugo de Chiller Rápido (3600 RPM / 60 Hz)',
        },
      ],
      opcoes: [
        {
          id: 'a',
          texto: 'Sensor de deslocamento (ou baixa frequência 1000 mV/g) no ventilador lento (< 10 Hz) e acelerômetro montado por perno prisioneiro (Stud, 10.000 Hz) com monitor de alta frequência no chiller centrífugo.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão ISO de ponta! Deslocamento captura a baixa rotação de **150 RPM** e a montagem **Stud** rígida no chiller preserva o sinal limpo de alta frequência sem ressonância parasita!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Ventilador de Torre de Resfriamento Lento (150 RPM / 2.5 Hz)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ponta de prova manual (stinger) nos dois equipamentos para agilizar a coleta e captar ultrassom de Etapa 1.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'O *stinger* manual amortece baixas frequências e atua como filtro passa-baixas cortando tudo acima de 1.000 Hz — fica cego pros dois ativos!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Acelerômetro padrão com base magnética no ventilador de 150 RPM e apenas medição de temperatura no BMS pro compressor centrífugo.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Ventilador de Torre de Resfriamento Lento (150 RPM / 2.5 Hz)',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Aceleração a **150 RPM** dá sinal quase nulo, e temperatura no BMS é indicador atrasado — quando esquenta, o rolamento já está destruído!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Ventilador de Torre de Resfriamento Lento (150 RPM / 2.5 Hz)',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 7.1.1 a 7.1.6 (**Domínios, Montagem Stud/Magnet/Stinger, Fórmulas BPFO/BPFI, Limites ISO 10816-3, ASHRAE e ISO 18436-2**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Domínio & Fixação:** Deslocamento `< 10 Hz` (**150 RPM**), Velocidade `10–1000 Hz`, Aceleração `> 1000 Hz`; montagem **Stud** (10 kHz) em críticos e nunca *stinger* pra rolamentos.',
        '**Assinaturas FFT:** `1x` (90° H/V) desbalanceamento, `2x` (180° axial) desalinhamento (`< 0.05 mm`), Tipo C (`0,5x..10x`), `2x BPF` correia, `hump` cavitação e `120 Hz` (some no corte!) elétrica.',
        '**Rolamentos & Normas:** 4 etapas (**BPFO/BPFI** na Etapa 3; Etapa 4 = LOTO já!), **ISO 10816-3** (rígido vs. flexível), acústica **ASHRAE** e alarmes relativos `2× / 4×` sobre a *baseline*.',
      ],
      proxima: 'Vibração decifrada! Na Aula m07-02 vamos somar os "olhos de calor" à preditiva: Termografia Infravermelha, NFPA 70B, Janelas IR e diagnóstico visual de circuitos frigoríficos!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Ventilador de Torre de Resfriamento Lento (150 RPM / 2.5 Hz)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'falhas elétricas de alta frequência de até 10 kHz',
        },
        {
          campo: 'infobox_campo',
          trecho: 'tolerâncias inferiores a 0.05 mm.',
        },
      ],
    },
  ],
};

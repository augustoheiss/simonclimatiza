// src/data/conversas/manutencao-hvac/m06-01.js
// Roteiro Piloto v2.0 (Método C.A.F.É.) — Manutenção de Split Inverter (m06-01)
// Capacitor rancoroso (311 Vcc -> <10 Vcc), Hidrelétrica Back-EMF no BLDC, Ciclo de Óleo e Sêneca na Bancada.

const F_BACKEMF = {
  campo: 'infobox_campo',
  trecho: 'Evite que as hélices dos ventiladores de motores Brushless DC girem livremente sob ação de ventanias com o disjuntor desligado. O motor atua como gerador gerando tensão elétrica reversa (Back-EMF) que retroalimenta a placa eletrônica externa e queima os drivers lógicos.',
};

const F_CAP_300V = {
  campo: 'infobox_campo',
  trecho: 'Os capacitores de potência da placa condensadora retêm tensões perigosas superiores a 300Vcc mesmo após desligar a energia geral. O técnico deve testar a tensão entre os pontos P (positivo) e N (negativo) e confirmar que o valor está abaixo de 10Vcc antes de tocar na PCB',
};

const F_IPM_DIODO = {
  campo: 'tabelas_html',
  trecho: 'Terminais U, V, W Ponto de Teste P (DC+) 0.35 V ~ 0.50 V Diodo Aberto (IPM com falha)',
};

const F_OLEO_140 = {
  campo: 'conteudo_html',
  trecho: 'Por exemplo, após os primeiros 140 minutos acumulados e a cada 8 horas consecutivas, o sistema força a abertura das EEVs e acelera o compressor à rotação máxima para reabastecer o cárter [4].',
};

const F_TESTE_100PCT = {
  campo: 'conteudo_html',
  trecho: 'o técnico deve forçar o funcionamento estável a 100% de capacidade (via botões de serviço na PCB externa) e aguardar de 15 a 20 minutos completos antes de registrar qualquer dado [2].',
};

const F_311V = {
  campo: 'conteudo_html',
  trecho: 'Tensão Registrada: 311 Vcc (Barramento CC Máximo)',
};

const F_8V = {
  campo: 'conteudo_html',
  trecho: 'Tensão Registrada: 8 Vcc (Tensão segura &lt; 10Vcc)',
};

const F_EEV_OHM = {
  campo: 'conteudo_html',
  trecho: 'Par Medido: Pino Comum (Vermelho) para Fase (Azul) Resistência Lida: 47.2 Ω Status Físico: Aprovado (Faixa ideal: 45Ω a 50Ω)',
};

const F_NTC_DAIKIN = {
  campo: 'conteudo_html',
  trecho: 'Temperatura Alvo: 0°C Resistência Lida: 66.3 kΩ (Padrão Daikin) Desvio Estimado (Drift): 0.0% (Dentro da faixa) Parecer Técnico: ✔ Aprovado.',
};

const F_SPLIT_TERM = {
  campo: 'conteudo_html',
  trecho: 'Uma unidade evaporadora interna operando em plena carga sob fluxo de ar nominal deve registrar um diferencial de temperatura de bulbo seco (Split Térmico) de 10°C a 12°C através da serpentina evaporadora [22].',
};

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm06-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Piloto v2.0',
    data: '2026-12-04',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 10,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'abertura-inverter',
      tipo: 'cena',
      texto: 'Bancada da oficina, 7h40. Disjuntor desligado. Juninho aproxima a chave de fenda da placa Inverter com a coragem de quem nunca levou tranco de corrente contínua.',
    },
    {
      id: 'simon-para-juninho-300v',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Ô campeão, tá querendo virar lâmpada incandescente? Capacitor de placa Inverter é igual ex rancoroso: você desligou o disjuntor, mas ele guarda mais de **300Vcc** de mágoa esperando seu dedo.',
      fonte: F_CAP_300V,
    },
    {
      id: 'juninho-duvida-disjuntor',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'duvida',
      texto: 'Ué, Simon, mas eu derrubei o disjuntor geral com as duas mãos! De onde que essa placa tirou trezentos volts?',
    },
    {
      id: 'bia-explica-311v-10v',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'bem-humorado',
      texto: 'Da retificação da rede, Ju: o banco carrega até **311 Vcc**. Ponta de prova entre **P e N** até cair abaixo de **10Vcc** (tipo **8 Vcc**) — ou o único estalo aqui vai ser o da placa indo pro saco.',
      fonte: [F_CAP_300V, F_311V, F_8V],
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'escolha-seguranca-pcb',
      tipo: 'escolha',
      pergunta: 'Disjuntor desligado, cliente olhando no relógio e você precisa mexer na placa da condensadora Inverter. Qual é o primeiro passo obrigatório?',
      fonte: [F_CAP_300V, F_311V, F_8V],
      opcoes: [
        {
          id: 'a',
          texto: 'Encostar a chave de fenda nos polos do capacitor pra dar um estalo e descarregar rápido.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Aí você solda a ponta da chave na placa, explode a trilha com **311 Vcc** e ganha um boleto de presente. Nunca dê curto seco em banco CC!',
              fonte: F_311V,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Medir tensão CC entre P (positivo) e N (negativo) até confirmar leitura abaixo de 10Vcc.',
          ideal: true,
          fonte: [F_CAP_300V, F_8V],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Aí sim! Os resistores de sangria fazem o trabalho limpo; mão na PCB só abaixo de **10Vcc**.',
              fonte: F_CAP_300V,
            },
          ],
        },
        {
          id: 'c',
          texto: 'Encostar uma chave teste neon na entrada de energia e seguir o baile.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'A entrada CA já está zerada, mas o barramento CC interno continua armado acima de **300Vcc** só esperando um descuido!',
              fonte: F_CAP_300V,
            },
          ],
        },
      ],
    },

    // ── 3. FÍSICA NO GUARDANAPO + CALCULADORA REAL ──────────────────────────
    {
      id: 'calculadora-descarga-cc',
      tipo: 'calculadora',
      titulo: 'Bancada Segura — Quanto o Barramento CC Precisa Descarregar?',
      formula: 'ΔV_descarga = V_barramento − V_segura',
      enunciado: 'Logo após desligar o disjuntor, seu multímetro lê **311 Vcc** entre P e N. Dois minutos depois, os resistores de sangria trazem a leitura segura para **8 Vcc** (abaixo de **10Vcc**). Quantos volts o banco dissipou nessa espera?',
      unidade: 'V',
      respostaCorreta: 303,
      tolerancia: 0.5,
      leituras: [
        { rotulo: 'Leitura Inicial (P-N)', valor: '311 Vcc' },
        { rotulo: 'Leitura Segura Final', valor: '8 Vcc' },
        { rotulo: 'Limite Seguro PCB', valor: '< 10 Vcc' },
      ],
      opcoesRapidas: [10, 220, 303, 311],
      fonte: [F_311V, F_8V, F_CAP_300V],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Conta limpa: 311 menos 8 são 303 volts dissipados nos resistores de sangria até chegar na zona segura abaixo de **10Vcc**!',
          fonte: [F_311V, F_8V, F_CAP_300V],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Faz no guardanapo: saiu de **311 Vcc** e desceu até **8 Vcc**. Subtraindo os dois, foram 303 volts que deixaram de passar pela sua mão!',
          fonte: [F_311V, F_8V],
        },
      ],
    },
    {
      id: 'marta-pergunta-barulho-oleo',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'Simon, minha vizinha ligou jurando que o Inverter dela estava possuído: passou horas quietinho e, do nada, acelerou forte fazendo barulho de gás correndo e voltou ao normal!',
    },
    {
      id: 'simon-explica-retorno-oleo',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto: 'Avisa que não precisa chamar exorcista, Dona Marta! Em baixa rotação o óleo fica preguiçoso na linha. Após os primeiros 140 minutos e a cada 8 horas, o sistema abre a EEV e acelera pra buscar o óleo de volta.',
      fonte: F_OLEO_140,
    },
    {
      id: 'bia-explica-100pct-manometro',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E nada de medir pressão com o Inverter modulando à toa: trave a máquina a **100%** de capacidade pelo botão de serviço da PCB e aguarde de 15 a 20 minutos antes de anotar qualquer número!',
      fonte: F_TESTE_100PCT,
    },
    {
      id: 'simon-explica-ntc-daikin',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto: 'Desconfiou de sensor NTC? Banho de gelo a **0°C**: num padrão Daikin saudável o multímetro crava **66.3 kΩ** com **0.0%** de desvio. Sem chute!',
      fonte: F_NTC_DAIKIN,
    },

    // ── 4. CAUSO DE OBRA & MITO ─────────────────────────────────────────────
    {
      id: 'causo-jato-agua-bldc',
      tipo: 'causo',
      titulo: 'O Lavador Caprichoso e a Mini-Hidrelétrica de Quintal (Back-EMF)',
      fonte: F_BACKEMF,
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'O Zé foi lavar uma condensadora Inverter. Desligou o disjuntor bonitinho, mas meteu o jato da lavadora direto na hélice do motor Brushless DC — virou turbina de Boeing!',
          fonte: F_BACKEMF,
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto: 'Fala a verdade, todo mundo já teve vontade de ver a hélice voar no jato! Mas se tava desligada, deu ruim no rolamento?',
        },
        {
          quem: 'bia',
          emocao: 'ironico',
          texto: 'Pior: ele construiu uma mini-hidrelétrica na varanda do cliente! O motor BLDC tem ímãs permanentes — girando na marra, vira gerador e devolve tensão reversa (**Back-EMF**) que frita os drivers da placa!',
          fonte: F_BACKEMF,
        },
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Lei da lavagem Inverter: antes de bater água ou ar comprimido, trave a hélice fisicamente ou despluga o chicote do ventilador da placa.',
          fonte: F_BACKEMF,
        },
      ],
    },
    {
      id: 'mito-verdade-backemf',
      tipo: 'mitoVerdade',
      afirmacao: 'Com o disjuntor geral desligado, girar a hélice do ventilador Brushless DC com jato de água não oferece nenhum risco à placa da condensadora.',
      verdade: false,
      fonte: F_BACKEMF,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'Mito caríssimo! Hélice BLDC girando solta vira gerador e injeta tensão reversa (**Back-EMF**) na placa desligada.',
          fonte: F_BACKEMF,
        },
        {
          quem: 'bia',
          emocao: 'serio',
          texto: 'Essa energia retroalimenta os drivers lógicos fora de sequência e queima a PCB na hora.',
          fonte: F_BACKEMF,
        },
      ],
    },

    // ── 5. FILOSOFIA DE BALCÃO (SÊNECA NA BANCADA) ──────────────────────────
    {
      id: 'filosofia-bldc-ima',
      tipo: 'filosofia',
      titulo: 'Sêneca na Bancada: O Perigo que Não Faz Barulho',
      principio: 'Na eletrônica de potência, o risco real não mora no que faz barulho — mora no silêncio de 311 Vcc parados no capacitor e num ímã que nunca dorme.',
      fonte: [F_311V, F_BACKEMF],
      falas: [
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Sêneca dizia que a pressa é a inimiga da precisão. Esperar o barramento baixar de **10Vcc** e gastar dez segundos travando uma hélice separa o técnico veterano do apressado que paga placa do próprio bolso.',
          fonte: [F_CAP_300V, F_BACKEMF],
        },
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Coragem sem multímetro não é bravura, Juninho — é só pressa mal paga.',
        },
      ],
    },

    // ── 6. DESAFIOS PRÁTICOS & INSPEÇÃO ─────────────────────────────────────
    {
      id: 'inspecao-split-inverter',
      tipo: 'inspecao',
      titulo: 'Inspeção de Bancada: 4 Leituras no Split Inverter (Ache a Armadilha)',
      enunciado: 'Você pegou quatro medições numa preventiva de Split Inverter. Qual delas acende o alarme vermelho de perigo imediato?',
      fonte: [F_311V, F_CAP_300V, F_IPM_DIODO, F_EEV_OHM, F_SPLIT_TERM],
      pontos: [
        {
          id: 'a',
          rotulo: 'Tocar na placa condensadora com o multímetro marcando 311 Vcc nos pontos P e N',
          correta: true,
          fonte: [F_311V, F_CAP_300V],
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Perigo real! **311 Vcc** é barramento cheio; aguarde cair abaixo de **10Vcc** antes de pôr a mão na PCB.',
              fonte: [F_311V, F_CAP_300V],
            },
          ],
        },
        {
          id: 'b',
          rotulo: 'Teste de diodo do módulo IPM apresentando queda uniforme de 0.35 V ~ 0.50 V em U, V e W',
          fonte: F_IPM_DIODO,
          feedback: [
            {
              quem: 'bia',
              emocao: 'aprovando',
              texto: 'Saudável! Queda uniforme entre **0.35 V** ~ **0.50 V** mostra diodos do IPM íntegros.',
              fonte: F_IPM_DIODO,
            },
          ],
        },
        {
          id: 'c',
          rotulo: 'Bobina da válvula EEV medindo 47.2 Ω (dentro da janela de 45Ω a 50Ω)',
          fonte: F_EEV_OHM,
          feedback: [
            {
              quem: 'simon',
              emocao: 'aprovando',
              texto: 'Enrolamento zerado de bom! **47.2 Ω** bem no meio da faixa (**45Ω** a **50Ω**).',
              fonte: F_EEV_OHM,
            },
          ],
        },
        {
          id: 'd',
          rotulo: 'Split térmico de bulbo seco de 10°C a 12°C na evaporadora em plena carga',
          fonte: F_SPLIT_TERM,
          feedback: [
            {
              quem: 'bia',
              emocao: 'aprovando',
              texto: 'Troca térmica redondinha! **10°C** a **12°C** confirma evaporadora respirando bem.',
              fonte: F_SPLIT_TERM,
            },
          ],
        },
      ],
    },
    {
      id: 'quiz-estabilizacao-inverter',
      tipo: 'quiz',
      enunciado: 'Por que você não pode julgar a carga de refrigerante de um Split Inverter só conectando o manifold com ele rodando normal na sala?',
      fonte: F_TESTE_100PCT,
      opcoes: [
        {
          id: 'a',
          texto: 'Porque o compressor e a EEV ficam modulando; é preciso travar a 100% na PCB e esperar de 15 a 20 minutos.',
          correta: true,
          fonte: F_TESTE_100PCT,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cravado! Só travado a **100%** por 15 a 20 minutos o ciclo entra em regime firme pra ler pressão com honestidade.',
              fonte: F_TESTE_100PCT,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque Split Inverter não usa refrigerante gasoso, só eletrônico.',
          feedback: [
            {
              quem: 'juninho',
              emocao: 'rindo',
              texto: 'Essa nem o Zé Gambiarra manda no grupo do WhatsApp! Claro que tem gás e exige balança de precisão.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Basta ligar no controle remoto no 16 e anotar a pressão nos primeiros dois minutos.',
          fonte: F_TESTE_100PCT,
          feedback: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto: 'Em dois minutos o compressor ainda tá bocejando na rampa! Precisa travar a **100%** e aguardar de 15 a 20 minutos.',
              fonte: F_TESTE_100PCT,
            },
          ],
        },
      ],
    },
    {
      id: 'referencia-ipm-eev',
      tipo: 'referencia',
      texto: 'Quer as tabelas do teste de diodos do IPM (**0.35 V** ~ **0.50 V**) e faixa da bobina EEV (**45Ω** a **50Ω**) prontas na bancada? Abre a **Bancada de Campo**.',
      alvo: { aba: 'tabelas' },
      fonte: [F_IPM_DIODO, F_EEV_OHM],
    },
    {
      id: 'marta-elogia-cuidado-inverter',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'confiante',
      texto: 'Explicar pro cliente o ciclo de retorno de óleo (140 minutos e a cada 8 horas) evita chamado desnecessário e mostra que você domina a máquina por dentro!',
      fonte: F_OLEO_140,
    },
    {
      id: 'bia-destaca-split-termico',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'aprovando',
      texto: 'E fechar o atendimento conferindo o Split Térmico de **10°C** a **12°C** na evaporadora entrega prova numérica no laudo — sem achismo!',
      fonte: F_SPLIT_TERM,
    },
    {
      id: 'juninho-fechamento-humorado',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Anotado: multímetro em P e N abaixo de **10Vcc** antes de encostar e hélice travada na lavagem pra eu não virar gerente de usina hidrelétrica!',
      fonte: [F_BACKEMF, F_CAP_300V],
    },

    // ── 7. SAIDEIRA ─────────────────────────────────────────────────────────
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Capacitor rancoroso:** meça entre P e N (**311 Vcc** inicial) e só toque na PCB abaixo de **10Vcc** (ex.: **8 Vcc**).',
        '**Zero hidrelétrica na lavagem:** trave a hélice do motor BLDC ou desconecte o chicote pra evitar **Back-EMF** queimando a placa.',
        '**Diagnóstico firme:** valide IPM (**0.35 V** ~ **0.50 V**), bobina EEV (**45Ω** a **50Ω**), Split Térmico (**10°C** a **12°C**) e trave a **100%** por 15 a 20 minutos.',
      ],
      proxima: 'Na próxima aula subimos pro telhado pra encarar o irmão gigante do Inverter: o sistema VRF/VRV!',
      fonte: [F_CAP_300V, F_311V, F_8V, F_BACKEMF, F_EEV_OHM, F_IPM_DIODO, F_SPLIT_TERM, F_TESTE_100PCT],
    },
  ],
};

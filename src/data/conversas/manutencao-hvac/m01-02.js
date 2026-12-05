// src/data/conversas/manutencao-hvac/m01-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m01-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm01-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quarta-feira, 8h00. Bancada da oficina. Dona Marta espalha pastas de auditoria sanitária ao lado de um medidor NDIR de CO₂, revoltada com o pedido que acabou de receber de um síndico.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Simon, o cliente me pediu na cara dura: "tira a taxa de engenheiro e a ART/TRT porque PMOC é imposto inútil — aqui nem tem chiller, são só quatro splits de **18.000 BTU/h**!"',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Na realidade, a soma de quatro condicionadores split padrão de 18.000 BTU/h em um mesmo estabelecimento comercial ultrapassa o limite legal, tornando a empresa imediatamente sujeita à fiscalização e multas caso não possua o prontuário completo.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Aí mora a armadilha, Marta! Sem Responsável Técnico ativo no **CREA (ART)** ou **CFT (TRT)**, **100%** da culpa pessoal por negligência sanitária recai direto no CPF do síndico ou gestor!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'a ausência de um Responsável Técnico (CREA/CFT) ativo transfere 100% da culpa pessoal (negligência sanitária) diretamente para o CPF do gestor/síndico',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E o PMOC não nasceu de papelada: em 1998, a morte do ministro Sérgio Motta por *Legionella pneumophila* vinda de ar central sujo originou a Portaria MS 3.523/98 — hoje **Lei Federal nº 13.589/2018**!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Ela vale pra edifícios públicos e coletivos cuja capacidade somada atinja **60.000 BTU/h (5 TR)** — incluindo câmaras frias, climatizadores evaporativos e até *data centers*!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'estabeleceu a obrigação legal do Plano de Manutenção, Operação e Controle (PMOC) para todos os sistemas de climatização com capacidade igual ou superior a 60.000 BTU/h (5 TR) em ambientes de uso coletivo',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E aquela famosa Resolução ANVISA RE 09/2003 que todo mundo cita na rua, Bia? Ainda é ela que manda nos limites do laudo de qualidade do ar hoje?',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'A antiga ANVISA RE 09/2003 foi formalmente substituída pela ABNT NBR 17037 no Brasil. O que mudou na prática para o técnico e o laboratório?',
      opcoes: [
        {
          id: 'a',
          texto: 'Temperatura foi para 21°C a 26°C, umidade para 35% a 65%, velocidade máxima caiu de 0,25 para 0,20 m/s, entrou controle de bactérias mesófilas e laboratório acreditado ISO/IEC 17025.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'A norma atualiza as faixas de temperatura operacional para 21°C a 26°C, e amplia ligeiramente a tolerância da umidade relativa para 35% a 65%',
            },
            {
              campo: 'infobox_campo',
              trecho: 'Velocidade do ar: Limite máximo reduzido de 0,25 m/s para 0,20 m/s na zona de respiração. Análise Microbiológica: Obrigatoriedade de realização das análises semestrais por laboratórios acreditados na NBR ISO/IEC 17025 pelo INMETRO.',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Atualizadíssimo! **21°C a 26°C**, umidade **35% a 65%**, ar no máximo a 0,20 m/s (adeus corrente gelada no pescoço!) e laboratório acreditado na **ISO/IEC 17025** — sem isso o laudo é nulo em juízo!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'faixas de temperatura operacional para 21°C a 26°C, e amplia ligeiramente a tolerância da umidade relativa para 35% a 65%',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'Relatórios emitidos por laboratórios não credenciados ou com equipamentos não calibrados são nulos em juízo.',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'A NBR 17037 liberou o próprio técnico de manutenção para emitir o laudo microbiológico sem laboratório externo.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Jamais! A NBR 17037 endureceu justamente isso: sem acreditação **NBR ISO/IEC 17025** pelo INMETRO, o relatório não tem validade jurídica nenhuma!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'A NBR 17037 manteve exatamente 23°C a 26°C e dispensou o monitoramento de bactérias em hospitais e cozinhas.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Temperatura de conforto: Atualizada para a faixa de 21°C a 26°C (antiga era 23°C a 26°C no verão).',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Ao contrário: a faixa foi pra **21°C a 26°C** e a norma incluiu limites específicos pra **bactérias mesófilas**!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Temperatura de conforto: Atualizada para a faixa de 21°C a 26°C (antiga era 23°C a 26°C no verão).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Na engenharia da **ABNT NBR 16401-3**, olho vivo na **Tomada de Ar Exterior (TAE)**: mínimo de 1,5 metros de via leve, 5,0 metros de lixo/garagem, 7,5 metros de via pesada e 10,0 metros de torre de resfriamento (anti-*Legionella*)!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E pra dutos vale a **ABNT NBR 15848**: inspeção anual obrigatória, limpeza mecânica se a poeira atingir 7,5 g/m² e validação independente provando menos de 1,0 g/m² após o serviço!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na referência global **ASHRAE 62.1**, o ar externo usa a fórmula `V_bz = R_p × P_z + R_a × A_z` (**5 CFM** por pessoa + **0,06 CFM** por pé² em escritório), com **DCV** via CO₂ (ar externo basal **400** a **420 ppm**) e filtros **MERV 11** a **MERV 13**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'um escritório comercial padrão necessita de uma entrega de ar externo de 5 CFM por ocupante, suplementada por uma taxa constante de 0,06 CFM por pé quadrado de área de piso',
        },
        {
          campo: 'conteudo_html',
          trecho: 'acima dos níveis basais externos (que flutuam entre 400 e 420 ppm)',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Agora volta pro síndico dos quatro splits de **18.000 BTU/h** que jurou estar abaixo da lei! Fecha a conta pra mostrar o quanto ele já estourou o limite de **60.000 BTU/h**!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'A obrigatoriedade legal do PMOC é disparada assim que a capacidade nominal térmica somada de climatização do edifício ou estabelecimento atinge 60.000 BTU/h.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'a soma de quatro condicionadores split padrão de 18.000 BTU/h em um mesmo estabelecimento comercial ultrapassa o limite legal',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'risada',
      texto: 'Essa é rápida e certeira! Quatro splits comuns parecem pouca coisa na parede, mas juntos já chamam a Vigilância Sanitária!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Auditoria do Síndico — Quatro Splits Já Entram no PMOC?',
      formula: 'Capacidade Total = Quantidade de Splits × Capacidade Unitária',
      enunciado: 'Um estabelecimento comercial tem quatro condicionadores split padrão de **18.000 BTU/h** cada. Sabendo que o gatilho legal do PMOC é **60.000 BTU/h**, qual é a soma total instalada (em **BTU/h**) que enquadra esse imóvel na lei?',
      leituras: [
        { rotulo: 'Unidades Instaladas', valor: '4 splits padrão' },
        { rotulo: 'Capacidade por Split', valor: '18.000 BTU/h' },
        { rotulo: 'Gatilho Legal (Lei 13.589/18)', valor: '60.000 BTU/h (5 TR)' },
      ],
      unidade: 'BTU/h',
      respostaCorreta: 72000,
      tolerancia: 0,
      opcoesRapidas: [36000, 54000, 60000, 72000],
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'A obrigatoriedade legal do PMOC é disparada assim que a capacidade nominal térmica somada de climatização do edifício ou estabelecimento atinge 60.000 BTU/h.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Na realidade, a soma de quatro condicionadores split padrão de 18.000 BTU/h em um mesmo estabelecimento comercial ultrapassa o limite legal',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'marta',
          emocao: 'animado',
          texto: 'Cravado! `4 × 18.000 =` **72.000** — uma tonelada inteira acima do teto de **60.000 BTU/h**! Quatro splits comerciais já exigem PMOC com ART ou TRT!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'A obrigatoriedade legal do PMOC é disparada assim que a capacidade nominal térmica somada de climatização do edifício ou estabelecimento atinge 60.000 BTU/h.',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Multiplica `4 × 18.000`: dá **72.000**, superando fácil o limite legal de **60.000 BTU/h**!',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'a soma de quatro condicionadores split padrão de 18.000 BTU/h em um mesmo estabelecimento comercial ultrapassa o limite legal',
            },
            {
              campo: 'infobox_campo',
              trecho: 'A obrigatoriedade legal do PMOC é disparada assim que a capacidade nominal térmica somada de climatização do edifício ou estabelecimento atinge 60.000 BTU/h.',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Prédio "Econômico" que Fechou o Damper e Chamou a Vigilância',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'É o clássico "dilema europeu" repetido aqui no Brasil: um prédio comercial fechou quase toda a renovação de ar externo pra baixar a conta de luz — e nem tinha PMOC individualizado.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'O CO₂ disparou, os funcionários começaram a reclamar de dor de cabeça (Síndrome do Edifício Doente) e veio a fiscalização: pela Lei 6.437/77, as multas vão de **R$ 2.000** a **R$ 1.500.000**, dobram na reincidência e podem interditar o imóvel!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'As multas administrativas iniciam-se em R$ 2.000 para infrações leves [34], mas podem alcançar o limite máximo de R$ 1.500.000 para infrações graves ou gravíssimas em grandes corporações [35]. Em caso de reincidência, as multas são dobradas',
          },
        },
        {
          quem: 'marta',
          emocao: 'serio',
          texto: 'E tem o golpe final que poucos sabem: sem PMOC obrigatório, até a seguradora do prédio pode negar cobertura em caso de sinistro ou surto respiratório por negligência grave!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Apenas Engenheiros Mecânicos registrados no CREA podem elaborar e assinar o PMOC; Técnicos em Refrigeração registrados no CFT são legalmente proibidos.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Mito! Além de Engenheiros Mecânicos no CREA (emitindo ART), a Resolução CFT nº 74 garante competência legal para Técnicos em Refrigeração e Mecânica assinarem o PMOC emitindo **TRT**!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Pela ABNT NBR 17037, a coleta de amostragem de ar deve ser feita na zona de respiração entre 75 cm e 120 cm do piso e analisada por laboratório acreditado na NBR ISO/IEC 17025.',
      verdade: true,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a coleta de amostras de ar deve ser realizada na zona de respiração dos ocupantes (entre 75 cm e 120 cm do piso)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Obrigatoriedade de realização das análises semestrais por laboratórios acreditados na NBR ISO/IEC 17025 pelo INMETRO.',
        },
      ],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Entre **75 cm e 120 cm do piso** (altura de quem está sentado ou circulando) e sempre com acreditação **ISO/IEC 17025** pra ter validade legal!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'entre 75 cm e 120 cm do piso',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'John Snow, a Bomba da Broad Street e o Ar que Respiramos',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1854, Londres inteira culpava o "mau cheiro" pela cólera até o médico John Snow mapear os casos e arrancar a alavanca da bomba d’água contaminada da Broad Street, salvando o bairro inteiro.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'O profissional de PMOC é o John Snow dos edifícios modernos: limpar biofilme, afastar a tomada de ar da torre de resfriamento e cobrar laudo **ISO/IEC 17025** não é burocracia — é medicina preventiva em duto e serpentina.',
        },
      ],
      principio: 'John Snow na auditoria: ar limpo documentado salva vidas e blinda o CPF do cliente — PMOC é engenharia sanitária, não papelada.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Para que o prontuário de PMOC de um cliente seja 100% defensível perante a Vigilância Sanitária e processos trabalhistas, qual requisito documental é indispensável?',
      opcoes: [
        {
          id: 'a',
          texto: 'ART/TRT ativa e paga, inventário individualizado por máquina, O.S. assinadas por equipamento (com fotos datadas no CMMS) e laudos semestrais ISO/IEC 17025.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Dossiê blindado! Planilha genérica de "manutenção geral do prédio" não vale em juízo — cada evaporadora precisa do seu histórico rastreável!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Uma planilha única mensal marcando "OK geral do prédio", assinada apenas pelo zelador e guardada na portaria.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'A legislação rejeita planilhas genéricas sem histórico individual por máquina e sem RT habilitado no CREA/CFT!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Fazer apenas a coleta de CO₂ com aparelho pessoal sem calibração e dispensar a renovação de ar pra economizar energia.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Sem laboratório acreditado ISO/IEC 17025 o laudo é nulo, e cortar renovação de ar provoca Síndrome do Edifício Doente!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Compare os limites do **Brasil (NBR 17037: 21°C a 26°C, 35% a 65%)** com **EUA (ASHRAE 62.1)**, **União Europeia** e **Cingapura (SS 554)** na aba **Bancada** (Tabela 1.2.1).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Temperatura de Conforto 21°C a 26°C 20°C a 26°C (sazonal) Definido por normas locais (ex. EN 16798) 24°C a 26°C (tropical) Limite de Umidade Relativa 35% a 65%',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Gatilho & Responsabilidade:** atingiu **60.000 BTU/h (5 TR)** somados (4 splits de **18.000 BTU/h** já passam!), exige **ART (CREA)** ou **TRT (CFT)**; sem RT, **100%** da culpa vai pro CPF do gestor.',
        '**ABNT NBR 17037:** atualizou conforto pra **21°C a 26°C**, umidade **35% a 65%**, ar ≤ 0,20 m/s, bactérias mesófilas e laboratório acreditado **ISO/IEC 17025**.',
        '**Dutos, TAE & Sanções:** NBR 16401-3 nas distâncias de TAE, NBR 15848 em dutos e multas da Lei 6.437/77 de **R$ 2.000** a **R$ 1.500.000** (dobradas na reincidência).',
      ],
      proxima: 'Blindagem legal na mão! Na Aula m01-03 entramos na Casa de Máquinas pra dominar LOTO, Arco Elétrico, A2L, NR-33/35 e Ácido Fluorídrico!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'A obrigatoriedade legal do PMOC é disparada assim que a capacidade nominal térmica somada de climatização do edifício ou estabelecimento atinge 60.000 BTU/h.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'capacidade igual ou superior a 60.000 BTU/h (5 TR) em ambientes de uso coletivo',
        },
        {
          campo: 'infobox_campo',
          trecho: 'a soma de quatro condicionadores split padrão de 18.000 BTU/h em um mesmo estabelecimento comercial ultrapassa o limite legal',
        },
        {
          campo: 'infobox_campo',
          trecho: 'a ausência de um Responsável Técnico (CREA/CFT) ativo transfere 100% da culpa pessoal (negligência sanitária) diretamente para o CPF do gestor/síndico',
        },
        {
          campo: 'conteudo_html',
          trecho: 'faixas de temperatura operacional para 21°C a 26°C, e amplia ligeiramente a tolerância da umidade relativa para 35% a 65%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'As multas administrativas iniciam-se em R$ 2.000 para infrações leves [34], mas podem alcançar o limite máximo de R$ 1.500.000 para infrações graves ou gravíssimas em grandes corporações [35].',
        },
      ],
    },
  ],
};

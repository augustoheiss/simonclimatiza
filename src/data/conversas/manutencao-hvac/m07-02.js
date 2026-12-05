// src/data/conversas/manutencao-hvac/m07-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m07-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm07-02',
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
      texto: 'Sexta-feira, 13h30. Cobertura sob sol a pino e ventania. Juninho mira a câmera térmica de frente para as aletas de alumínio brilhante de uma condensadora e sorri dizendo que tá tudo fresquinho — sem notar que está fotografando o reflexo do céu e do próprio rosto.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Linda selfie térmica, Ju! Debaixo de sol direto, vento forte e olhando a noventa graus pro alumínio polido, você só registrou o **Efeito Narciso** e o céu frio — em vez da temperatura real da máquina!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Cobre polido (ε ≈ 0,07) e alumínio nu (ε ≈ 0,04–0,09) são espelhos térmicos! Uma condensadora a **65°C** no alumínio nu pode ler **28°C** refletindo o céu! Cole **fita preta fosca** (ε ≈ 0,95) e olhe inclinado de 5° a 30°!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Se um condensador estiver operando a 65°C sob o sol, a varredura bruta de aletas de alumínio polido pode registrar apenas 28°C (refletindo o céu frio)',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E fuja de sol direto e vento de 24 km/h (que esfria conexões e derruba um nível inteiro da escala NETA)! Já aço pintado (ε ≈ 0,90–0,95) e PVC (ε ≈ 0,91–0,93) dão leitura direta limpa — sempre com foco nítido e *Level & Span* manual!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Por dentro da câmera, detectores **VOx** (~**70%** do mercado, NETD de 30 mK / **0,03°C**) entregam menos ruído que **a-Si** (50 mK); e quanto maior a resolução espacial (IFOV), menor o erro à distância em barramentos finos!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a tecnologia VOx atualmente comanda cerca de 70% do mercado comercial de microbolômetros',
        },
        {
          campo: 'conteudo_html',
          trecho: 'detectar diferenças de temperatura de 30 mK (0,03°C).',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Na elétrica, a revisão de 2023 da **NFPA 70B** mudou o jogo: termografia anual sob carga mínima de **40%** virou **obrigação normativa**, com foto dupla (térmica + luz visível), correção de corrente a **100%** e registro de **Antes e Depois**!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Mínimo de 40% de carga operacional real do disjuntor/motor.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Correção matemática a 100% de carga quando a medição ocorre em carga parcial.',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Sem manômetros, a câmera no circuito frigorífico mostra a entrada do filtro secador quente despencando para azul gelado na saída (salto > 1,7°C / 3°F), e a base fria do condensador ocupando mais de 40% da serpentina. O que está acontecendo?',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Salto térmico repentino (ΔT > 1,7°C / 3°F) da entrada para a saída do secador.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Base do condensador excessivamente fria, cobrindo mais de 40% da face metálica útil.',
        },
      ],
      opcoes: [
        {
          id: 'a',
          texto: 'Filtro secador obstruído agindo como expansor Joule-Thomson precoce e provocando acúmulo de líquido (Liquid Stacking) no condensador — exige troca do secador, purga, vácuo e auditoria de carga.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Visão de raio-X! Num condensador saudável você vê três faixas limpas (topo quente, meio uniforme e base fria); passou de **40%** frio na base com degrau **> 1,7°C** no secador, achou a restrição na hora!',
              fonte: [
                {
                  campo: 'tabelas_html',
                  trecho: 'cobrindo mais de 40% da face metálica útil.',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'ΔT > 1,7°C / 3°F',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Comportamento normal de subresfriamento intenso; basta adicionar mais refrigerante para equalizar o filtro secador.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Se botar mais fluido com secador entupido, o *liquid stacking* dispara a pressão de descarga e mata o compressor! Filtro bom tem queda desprezível (**< 1°C**)!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'ΔT de entrada e saída insignificante, < 1°C',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Válvula TXV travada aberta inundando a linha de sucção.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'TXV travada aberta deixaria o evaporador inteiro e a sucção uniformemente gelados com risco de golpe de líquido — o degrau de **1,7°C** no secador entrega restrição na linha de líquido!',
              fonte: {
                campo: 'tabelas_html',
                trecho: 'ΔT > 1,7°C / 3°F',
              },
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
      texto: 'Na serpentina evaporadora: manchas frias isoladas com aletas sujas = bloqueio de ar; listras quentes e frias alternadas com aletas limpas = **má distribuição no distribuidor**! E no envelope/dutos, exige `ΔT` mínimo de **5,5°C a 8,3°C** (pode render até **30%** de ganho!).',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'diferencial de temperatura mínimo de 10°F a 15°F (5,5°C a 8,3°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'eficiência geral do sistema HVAC em até 30%.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Na mecânica rotativa: rolamento saudável fica **3°C a 5°C** acima da carcaça (**+20°C** acima da baseline é falha séria — falta ou excesso de graxa!); acoplamento quente só de um lado = desalinhamento; correia **> 65°C** ou borda quente = frouxa ou polia torta!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'operar tipicamente de 3°C a 5°C (5°F a 10°F) mais quente do que a carcaça do motor. Se uma varredura térmica revelar que o rolamento está operando a 20°C (68°F) ou mais acima de sua linha de base',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Temperatura perigosamente alta em toda a correia (> 65°C)',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'alerta',
      texto: 'E pela **NFPA 70E**, nunca fique tirando tampa de painel energizado à toa: instale **Janelas de Infravermelho (IR Windows) de cristal** — elas mantêm a proteção contra explosão de arco elétrico, evitam entrada de ar frio e reduzem o EPI pesado!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Agora testa o olho clínico na **Tabela NETA / NFPA 70B**! No contator trifásico de um soprador de **20 HP**, o terminal L1 brilha branco em **85°C** na paleta **Ironbow**, enquanto L2 e L3 estão roxos em **35°C**. Qual é o `ΔT` comparativo e a gravidade?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'soprador de insuflamento de 20 HP',
        },
        {
          campo: 'conteudo_html',
          trecho: 'registrando uma temperatura localizada de 85°C. Os terminais L2 e L3 adjacentes apresentam tonalidade roxa escura, registrando 35°C.',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'L1 fervendo enquanto as duas fases irmãs tão tranquilas é conexão frouxa clássica por Efeito Joule! Deixa eu cravar esse diferencial pra classificar a prioridade NETA!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Classificação NETA / NFPA 70B — Diferencial Térmico Entre Fases (ΔT)',
      formula: 'ΔT (vs. Componente Similar) = T_fase_quente − T_fases_saudáveis',
      enunciado: 'No painel de uma *rooftop* de **20 HP** (acima de **40%** de carga), a câmera mostra o terminal **L1** a **85°C** e os terminais irmãos **L2** e **L3** a **35°C**. Qual é o `ΔT` comparativo em **°C** usado para classificar a gravidade NETA?',
      leituras: [
        { rotulo: 'Terminal L1 (Branco na Ironbow)', valor: '85°C' },
        { rotulo: 'Terminais L2 e L3 (Roxo Escuro)', valor: '35°C' },
        { rotulo: 'Limiar NETA Prioridade 4 (Crítica)', valor: '> 15°C vs. similar' },
      ],
      unidade: '°C',
      respostaCorreta: 50,
      tolerancia: 0.5,
      opcoesRapidas: [15, 35, 50, 85],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'soprador de insuflamento de 20 HP',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mínimo de 40% de carga operacional real do disjuntor/motor.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'registrando uma temperatura localizada de 85°C. Os terminais L2 e L3 adjacentes apresentam tonalidade roxa escura, registrando 35°C.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Isso indica um Δ T (vs. componente similar) de 50°C (85°C - 35°C), enquadrando a anomalia na faixa de Prioridade 4 (Crítica).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Prioridade 4 — Crítica (Critical) > 15°C > 40°C',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Exato! `85 − 35 =` **50°C** — mais que o triplo do teto crítico (**> 15°C** vs. similar)! É **Prioridade 4 (Crítica)**: LOTO imediato, troca do terminal, reaperto sob torque e foto térmica "Depois"!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Δ T (vs. componente similar) de 50°C (85°C - 35°C)',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Prioridade 4 — Crítica (Critical) > 15°C',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Subtraia a temperatura das fases saudáveis (**35°C**) da fase aquecida (**85°C**): `85 − 35 =` **50°C** (Prioridade 4 Crítica, pois passa de **15°C**)!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Δ T (vs. componente similar) de 50°C (85°C - 35°C)',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Prioridade 4 — Crítica (Critical) > 15°C',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Rolamento Detectado Cedo que Evitou Guindaste e Prejuízo Trinta Vezes Maior',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa rota preditiva trimestral, a câmera pegou o alojamento de um rolamento de ventilador operando **20°C** acima da linha de base, mesmo sem barulho gritante ainda.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'o rolamento está operando a 20°C (68°F) ou mais acima de sua linha de base',
          },
        },
        {
          quem: 'marta',
          emocao: 'animado',
          texto: 'O cliente hesitou no orçamento planejado de cerca de 2.500 dólares — até mostrarmos o histórico real do setor: deixar travar o eixo exige guindaste de emergência, frete expresso e parada que passam de 75.000 dólares!',
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Trocamos o rolamento no sábado programado, registramos o termograma "Depois" frio e o relatório virou caso de sucesso na diretoria!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Janelas de Infravermelho (IR Windows) de polímero fino oferecem a mesma contenção física contra explosão de arco elétrico que janelas de cristal óptico projetado.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito perigoso! Polímero fino tem ponto de fusão baixo e protege só contra toque acidental; apenas **Janelas IR de cristal** de alta engenharia resistem às pressões de explosão e energia térmica de um arco elétrico!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Abaixo de 40% de carga nominal, uma conexão elétrica frouxa pode ficar mascarada e gerar falso negativo na termografia, exigindo aguardar carga adequada ou aplicar a equação de correção de corrente.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Não realize inspeções térmicas de disjuntores ou contatores de compressores operando abaixo de 40% da carga elétrica nominal.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Como o aquecimento cresce com `I²R`, carga leve esconde defeito mortal até o pico de verão — por isso **40%** é o piso mínimo normativo!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'abaixo de 40% da carga elétrica nominal.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Stefan, Boltzmann e o Perigo de Confundir Reflexo com Realidade',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'A Lei de Stefan-Boltzmann (`j* = σ T⁴`) rege toda radiação acima do zero absoluto — mas a natureza não é um corpo negro ideal. Em superfícies brilhantes, a câmera mostra o espelho do ambiente, não a verdade interna.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Na vida e na termografia, imagem bonita sem método engana: quem ajusta emissividade, respeita o ângulo contra o Efeito Narciso e corrige pela carga enxerga o defeito antes do incêndio.',
        },
      ],
      principio: 'Stefan-Boltzmann em campo: corrija a emissividade com fita preta fosca, controle o vento/sol/carga e documente Antes e Depois no CMMS.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você vai inspecionar um acoplamento mecânico de garras (que aparece quente apenas em um dos cubos metálicos) e, em seguida, rastrear vazamentos sutis de ar nos dutos de um sótão a 54°C. Qual o diagnóstico do acoplamento e as paletas ideais?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'sótãos a 54°C',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Aquecimento assimétrico em um lado do cubo acusa desalinhamento de eixo (estresse no elemento elastomérico); usar Ironbow para destaque mecânico/elétrico e Rainbow para vazamentos sutis de dutos e envelope.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Perfeito! Acoplamento saudável trabalha frio por convecção — esquentou de um lado só, é desalinhamento! **Ironbow** chama o olho pro ponto crítico e **Rainbow** revela gradientes suaves em dutos!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Aquecimento de um lado é normal em acoplamento flexível de garras; usar Escala de Cinza nos dutos e Rainbow em painéis elétricos de cobre nu.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Invertido! Quem opera naturalmente quente e uniforme é acoplamento fluido/magnético, não o mecânico de garras; e Rainbow em metal refletivo só gera poluição visual!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'É falta de fluido no acoplamento; basta deixar a câmera em ajuste automático fora de foco para suavizar os dutos.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Imagem fora de foco destrói a resolução espacial e adultera o cálculo de temperatura! Foco nítido e *Level & Span* manual são inegociáveis!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 7.2.1 a 7.2.5 (**Emissividade, Critérios ΔT NETA/NFPA 70B, Ciclo Frigorífico, Paletas e Relatórios**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Física & Câmera:** fita preta fosca (ε = 0,95) em cobre/alumínio nu, ângulo 5°–30° (zero Efeito Narciso), foco nítido, **Ironbow** (elétrica/mecânica) vs. **Rainbow** (dutos/envelope).',
        '**Elétrica & Segurança:** **NFPA 70B** anual obrigatória (carga **≥ 40%**, foto dupla + Antes/Depois), NETA Crítica **> 15°C** vs. similar (**> 40°C** vs. ambiente) e **Janelas IR de cristal**.',
        '**Frigorífico & Mecânica:** secador entupido (**> 1,7°C**), condensador afogado (**> 40%** base fria), rolamento (**+20°C** alerta!), acoplamento assimétrico e correia **> 65°C**.',
      ],
      proxima: 'Agora que você enxerga vibração e calor, falta transformar cada descoberta em lucro e governança! Na Aula m07-03 fechamos o Módulo 7 com CMMS, ASHRAE 180, EER e KPIs!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Mínimo de 40% de carga operacional real do disjuntor/motor.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Prioridade 4 — Crítica (Critical) > 15°C > 40°C',
        },
        {
          campo: 'tabelas_html',
          trecho: 'ΔT > 1,7°C / 3°F',
        },
        {
          campo: 'conteudo_html',
          trecho: 'rolamento está operando a 20°C (68°F) ou mais acima de sua linha de base',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Temperatura perigosamente alta em toda a correia (> 65°C)',
        },
      ],
    },
  ],
};

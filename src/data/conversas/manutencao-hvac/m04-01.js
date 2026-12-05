// src/data/conversas/manutencao-hvac/m04-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m04-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm04-01',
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
      texto: 'Terça-feira, 8h00. Bancada da oficina. Juninho tenta passar a ponta de um detector eletrônico correndo por cima de uma conexão flangeada enquanto carrega um frasco de detergente de cozinha no outro bolso.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Dois erros num segundo, Ju! Varrer por cima correndo perde o gás denso que cai pra baixo — e esse detergente doméstico com amônia vai partir a porca de latão igual biscoito seco!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Isso tem nome metalúrgico: **Trincamento por Corrosão sob Tensão (SCC)**! A amônia + tensão de aperto fragiliza os contornos de grão do latão e explode a porca de repente! Só use fluido detector de pH neutro próprio pra AVAC-R!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E na varredura eletrônica, a ponta vai **por baixo** da junta a no máximo **7 cm/s**! Dê preferência ao detector **Infravermelho (IR)** (vida de 10 anos, sem falso positivo e lê HFO/A2L) em vez de diodo aquecido ou corona obsoleto!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'O técnico deve mover a ponta sensora abaixo da junta, sem exceder a velocidade máxima de 7 cm/s (3 polegadas/segundo).',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Também entenda por que o cobre fura: **corrosão por pites** (cloretos/fluoretos) abre crateras visíveis; já a **corrosão formicária** (O₂ + umidade + VOCs/silicone) escava túneis invisíveis em "ninho de formiga" — exigindo troca do trecho, nunca solda paliativa!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Na cobertura com vento forte, use **Ultrassom (40 kHz)**; em tubos embutidos sob forro ou piso, pressurize com **Gás de Formação (95% nitrogênio e 5% hidrogênio — ISO 10156)** porque o hidrogênio sobe atravessando concreto!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'concentradas em 40 kHz (ultrassom, inaudível para humanos)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'uma mistura gasosa composta por 95% de nitrogênio e 5% de hidrogênio',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você encontrou o vazamento num flange de 1/4" em sistema R-410A. Vai refazer o cone de 45° e aplicar uma gota de Nylog Blue. Como ajustar o torquímetro de estalo?',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Valores limites para evitar esmagamento do flange e falhas de projeto sob refrigerante R-410A.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Posicionar o cabeçote crowfoot a 90° do braço e ajustar no limite inferior da faixa (13 ft-lbs para 1/4"), pois o Nylog lubrifica a rosca e reduz o atrito.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! O Nylog reduz o atrito da rosca — se puxar no limite superior você esmaga o cone de cobre! Crowfoot a 90° e limite inferior preservam a parede do flange!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Aproveitar o flange antigo endurecido, dar mais meia volta no limite máximo (18 ft-lbs) e pular o torquímetro.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Cobre encruado não veda de novo e torque excessivo sobre Nylog esmaga o cone até trincar! Sempre corte, rebarbe e faça flange novo!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Injetar contraste UV com óleo PAG genérico no compressor POE só pra confirmar se o flange não vaza mais.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'PAG em óleo POE gera precipitados insolúveis e ácidos, além de cancelar a garantia da Copeland! Nunca jogue aditivo incompatível no circuito!',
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
      texto: 'E se o reparo pedir brasagem: purga contínua de nitrogênio seco a **2 a 3 SCFH** (1 a 1,5 L/min) pra zero carepa! **Cobre-cobre** vai com **Sil-Fos 15** (**15%** prata, sem fluxo); **cobre-latão/aço** pede **45% a 56%** prata com fluxo atóxico!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A vazão de nitrogênio deve ser de 1 a 1,5 L/min (2 a 3 SCFH)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Sil-Fos 15 (15% Prata, Cobre e Fósforo) Dispensável (o fósforo atua como autofluxante na liga) [58] Cobre com Latão (ex.: Válvulas) Ligas com teor de Prata de 45% a 56%',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Na hora do teste de pressão, lembre de **Gay-Lussac**: **350 PSIG** às 15h a **90°F** caem naturalmente pra **333,4 PSIG** de madrugada a **65°F** com o tubo 100% estanque! Em VRF grande, faça **isolamento seccional** por ramal.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Pressurizando um sistema exposto em coberturas a 350 PSIG em período quente de tarde com temperatura de 90°F (32,2°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A leitura de pressão esperada a 65°F é de aproximadamente 333,4 PSIG',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'alerta',
      texto: 'E atenção à conformidade ambiental (Kigali / AIM): o teto anualizado de vazamento é **30%** em processo industrial, **20%** em refrigeração comercial e **10%** em conforto — estourou, tem 30 dias pra reparar e 30 dias de *follow-up*!',
      fonte: {
        campo: 'conteudo_html',
        trecho: '30% de Taxa de Vazamento Anualizada para Refrigeração de Processos Industriais (IPR); 20% de Taxa de Vazamento Anualizada para Refrigeração Comercial; 10% de Taxa de Vazamento Anualizada para Condicionamento de Ar de Conforto',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Olha a armadilha do calendário na fórmula oficial da seção 6.2: um sistema comercial de 300 libras recebeu 60 libras de reposição após apenas 180 dias da última carga. Qual é a taxa anualizada real?',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Opa! De olho parece só um quinto da carga, mas como vazou em meio ano, a projeção anual vai dobrar! Deixa eu cravar esse percentual!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Auditoria Ambiental — Taxa Anualizada de Vazamento (Método 1)',
      formula: 'Taxa (%) = (Adicionado ÷ Carga Total) × (365 ÷ Dias) × 100',
      enunciado: 'Em um sistema de refrigeração comercial (limite legal **20%**) com carga total de **300** libras, foram repostas **60** libras passados **180** dias desde a última adição. Qual é a Taxa Anualizada de Vazamento em **%**?',
      leituras: [
        { rotulo: 'Fluido Adicionado / Carga Total', valor: '60 lbs / 300 lbs' },
        { rotulo: 'Intervalo desde a Última Carga', valor: '180 dias' },
        { rotulo: 'Teto Legal (Refrigeração Comercial)', valor: '20% ao ano' },
      ],
      unidade: '%',
      respostaCorreta: 40.5,
      tolerancia: 0.5,
      opcoesRapidas: [10, 20, 30, 40.5],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '20% de Taxa de Vazamento Anualizada para Refrigeração Comercial',
        },
        {
          campo: 'conteudo_html',
          trecho: '40,5%.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `(60 ÷ 300) × (365 ÷ 180) × 100 ≈` **40,5%** — mais que o dobro do limite de **20%**! Dispara obrigação legal de reparo em 30 dias, teste de verificação e guarda do laudo por 3 anos!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '20% de Taxa de Vazamento Anualizada para Refrigeração Comercial',
            },
            {
              campo: 'conteudo_html',
              trecho: '40,5%.',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Faz `60 ÷ 300 = 0,20`, multiplica por `365 ÷ 180` (`≈ 2,028`) e por 100: dá **40,5%**, estourando o teto comercial de **20%**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '20% de Taxa de Vazamento Anualizada para Refrigeração Comercial',
            },
            {
              campo: 'conteudo_html',
              trecho: '40,5%.',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Mistério da Válvula Schrader que Não Precisava Esvaziar o Sistema',
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Num supermercado, o técnico anterior já estava montando recolhedora e cilindro pra tirar dezenas de quilos de gás só porque o miolo de uma válvula Schrader estava borbulhando!',
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Saquei a **chave extratora de núcleo com válvula esfera integrada**, isolei sob pressão e troquei o giclê em dois minutos — sem recolher carga, sem poluir a atmosfera e sem parar a câmara!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Ferramenta certa na maleta paga a própria compra no primeiro chamado e evita meia diária de serviço inútil!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Após um vazamento lento de meses em um sistema com mistura zeotrópica (como R-407C), basta localizar o furo, soldar e completar (top off) o gás que faltou pela linha de vapor.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito duplo! Em vazamento lento de zeotrópica, o componente mais volátil fugiu primeiro deixando a carga **fracionada** — é proibido fazer *top off*! Recolha 100%, puxe vácuo abaixo de **500 microns** e recarregue virgem em **fase líquida**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'atingindo leitura inferior a 500 microns medidos com vacuômetro digital',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na Matriz de Decisão (Regra do Multiplicador de 5.000), multiplicar o custo do reparo ($400) pela idade de uma máquina de 14 anos dá 5.600 — indicando substituição do ativo em vez de reparo.',
      verdade: true,
      explicacao: [
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Verdade! Passou de 5.000 (ou excedeu **50%** do valor de uma máquina nova com mais de 10 anos, ou usa gás em banimento como R-22), o dinheiro inteligente vai pra substituição!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'ultrapassar 50% do valor de aquisição de um equipamento novo equivalente, e o ativo contar com mais de 10 anos de operação',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Marie Curie e a Disciplina de Enxergar o Invisível',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Marie Curie ganhou dois Prêmios Nobel rastreando elementos invisíveis a olho nu com paciência metrológica absoluta — ela nunca chutava onde a radiação estava; ela media até provar.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Vazamento de refrigerante é igual: invisível, inodoro e implacável. Quem passa o detector a menos de **7 cm/s**, isola ramais por **Gay-Lussac** e respeita a química do latão e do cobre entrega hermeticidade de verdade.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'sem exceder a velocidade máxima de 7 cm/s (3 polegadas/segundo).',
          },
        },
      ],
      principio: 'Marie Curie na busca de vazamentos: nunca dê "só uma completadinha" — meça devagar, ache a causa metalúrgica e repare pra nunca mais voltar.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Uma tubulação de cobre embutida sob piso e forro num prédio comercial perdeu pressão no teste de nitrogênio. Qual combinação tecnológica localiza o microvazamento oculto com precisão sem quebrar o andar inteiro?',
      opcoes: [
        {
          id: 'a',
          texto: 'Fazer isolamento seccional dos ramais e pressurizar o setor com vazamento usando Gás de Formação (95% N₂ / 5% H₂ — ISO 10156), varrendo a superfície acima da linha com sensor de hidrogênio.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'pressurização com gás de formação (95% N₂ / 5% H₂) [45]. O hidrogênio, por flutuabilidade e reduzido diâmetro molecular, migra verticalmente através de camadas de solo, concreto ou placas de forro',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Precisão cirúrgica! O hidrogênio é minúsculo, leve e não inflamável nessa mistura de **5%** — ele atravessa gesso e concreto mostrando o ponto exato pra abrir!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'uma mistura gasosa composta por 95% de nitrogênio e 5% de hidrogênio',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Passar espuma de detergente de louça pelo piso esperando aparecer bolha na cerâmica.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'ironico',
              texto: 'Além de não atravessar o piso, detergente doméstico tem amônia que provoca SCC e estoura conexões de latão!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Carregar R-407C em fase de vapor e passar um detector antigo de descarga de corona bem rápido por cima do forro.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Três erros juntos: vapor fraciona o R-407C, corona é obsoleto e cheio de falso positivo, e varredura rápida perde o vazamento!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 4.1.1 (**Ligas de Brasagem**: Sil-Fos **15%** e Prata **45% a 56%**), 4.1.2 (**Torques de Flanges**) e 4.1.3 (**Vácuo EPA 608**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Sil-Fos 15 (15% Prata, Cobre e Fósforo) Dispensável (o fósforo atua como autofluxante na liga) [58] Cobre com Latão (ex.: Válvulas) Ligas com teor de Prata de 45% a 56%',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Metalurgia & Detecção:** pites vs. formicária (trocar trecho); zero amônia em latão (**SCC**); **IR** por baixo a **≤ 7 cm/s**, **Ultrassom 40 kHz** e **95% N₂ / 5% H₂** em ocultos.',
        '**Reparo de Elite:** brasagem com N₂ a **2 a 3 SCFH**, flange novo 45° + **crowfoot 90°** (limite inferior com Nylog), extratora Schrader e vácuo **< 500 microns**.',
        '**Conformidade & Economia:** zeotrópica só em líquido (sem *top off*); limites **30% / 20% / 10%**, taxa anualizada e Regra dos **50%** / Multiplicador 5.000.',
      ],
      proxima: 'Rede estanque de verdade! Na Aula m04-02 vamos dominar os 4 métodos de Carga de Refrigerante — Gravimétrico, SH, SC e Approach!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'sem exceder a velocidade máxima de 7 cm/s (3 polegadas/segundo).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'concentradas em 40 kHz (ultrassom, inaudível para humanos)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'uma mistura gasosa composta por 95% de nitrogênio e 5% de hidrogênio',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A vazão de nitrogênio deve ser de 1 a 1,5 L/min (2 a 3 SCFH)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'atingindo leitura inferior a 500 microns medidos com vacuômetro digital',
        },
        {
          campo: 'conteudo_html',
          trecho: '30% de Taxa de Vazamento Anualizada para Refrigeração de Processos Industriais (IPR); 20% de Taxa de Vazamento Anualizada para Refrigeração Comercial; 10% de Taxa de Vazamento Anualizada para Condicionamento de Ar de Conforto',
        },
        {
          campo: 'conteudo_html',
          trecho: 'ultrapassar 50% do valor de aquisição de um equipamento novo equivalente',
        },
      ],
    },
  ],
};

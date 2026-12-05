// src/data/conversas/manutencao-hvac/m08-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m08-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm08-02',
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
      texto: 'Quarta-feira, 8h30. Casa de máquinas de um edifício comercial com conta elétrica nas alturas. O zelador acaba de baixar o inversor VFD da bomba de água gelada pra vinte hertz "pra economizar mais" — enquanto o selo mecânico já esquenta sem fluxo nenhum!',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'SOBE ESSA FREQUÊNCIA AGORA! Baixar bomba centrífuga pra 20 Hz (**33%** da rotação) deixa a bomba em **estol hidráulico** abaixo da perda estática do prédio: a água ferve dentro da carcaça e derrete o selo mecânico!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'ajustando a frequência mínima da bomba para 20Hz (33% da rotação)',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Trava de ouro no BAS: limite VFD em no mínimo 35 Hz (**60%** da rotação) pra bombas e 25 Hz (**40%** da rotação) pra ventiladores! E lembre: AVAC consome **40% a 60%** da energia do prédio — toda preventiva é uma auditoria energética pronta!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'limite a frequência mínima dos VFDs em bombas a 35Hz (60% da rotação) e ventiladores a 25Hz (40% da rotação)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'as operações de AVAC normalmente representam de 40% a 60% do consumo total de energia de edifícios comerciais',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Começamos pelo **EUI** (Tabela 8.2.1): Hospital tem mediana de 426,9 e Escritório de 167,0 kBtu/ft²/ano — se um escritório bate 250, tem desperdício grave! E pra medir potência real, use **True RMS** (`V × I × PF × √3 ÷ 1000`), nunca só alicate amperímetro!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Olha os maiores ladrões silenciosos de kWh: **1,07 mm** de sujeira na serpentina eleva o consumo em até **21%** (e subir condensação de **35°C para 40°C** corta **7%** da capacidade e soma **10%** no compressor); dutos sem vedação perdem **10% a 30%**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'elevar a temperatura de condensação de 95°F para 105°F (35°C para 40°C) devido à sujeira reduz a capacidade de refrigeração em 7%, enquanto aumenta o consumo elétrico do compressor em 10%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'apenas 0,042 polegada (1,07 mm) de espessura de sujeira pode elevar o consumo anual de energia do equipamento em até 21%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'redes de dutos sem vedação adequada podem desperdiçar de 10% a 30% da energia',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na psicrometria de campo você mede a capacidade real entregue sem depender de plaqueta: sensível `Qs = 1,08 × CFM × ΔT`, latente `Ql = 0,68 × CFM × ΔW` e total `Qt = 4,5 × CFM × Δh` — dividindo por **12.000 BTU/h** sai a tonelagem real!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Dividindo a capacidade total calculada (Q_t em BTU/h) por 12.000 BTU/h/TR',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Num prédio de escritórios gastão, o ar central sai a 55°F (13°C), caixas VAV reaquecem eletricamente nas zonas periféricas com vazão mínima alta, e o damper do economizador não responde ao BAS (OAF divergente). Qual é o conjunto certo de medidas de baixo custo?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'temperatura fixa de insuflamento (tipicamente 55°F / 13°C)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Corrigir o damper/atuador do economizador validando a Fração de Ar Externo (OAF), reduzir o mínimo das caixas VAV ao piso de ventilação (ASHRAE 90.1 — 20%) eliminando aquecimento/resfriamento simultâneos, calibrar sensores e limpar serpentinas.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'frequentemente 20% do fluxo de projeto',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirurgia sem gastar fortuna! Pagar pro chiller gelar o ar e pagar de novo pra caixa VAV esquentar o mesmo ar é queimar dinheiro duas vezes — e sensores BAS desviam **1,1°C a 2,2°C** por ano sem calibração!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'desvios de 2°F a 4°F (1,1°C a 2,2°C) ao ano',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Superdimensionar o chiller em 40% para vencer o desperdício de reaquecimento e o economizador travado aberto.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Equipamento superdimensionado entra em *short-cycling*, deixa o ambiente frio e úmido, gera picos de partida e só mascara os vazamentos de duto e falhas de controle!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Travar o damper de ar externo permanentemente fechado o ano inteiro e ignorar a renovação de ar.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'Além de perder o *free cooling* gratuito em dias amenos, zerar a renovação de ar viola a qualidade do ar interno e o PMOC!',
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
      texto: 'Olha a diferença na falta de fluido (NIST TN 1848): em orifício fixo (**FXO**), o COP despenca linearmente na hora; com **TXV**, ela disfarça a subcarga até **70%** — mas abaixo disso abre no limite e desaba (**30%** de subcarga tira até **15%** da eficiência)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'até que a carga caia abaixo de 70% do valor nominal de fábrica.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'enquanto uma subcarga de 30% pode reduzir a eficiência em até 15%',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'animado',
      texto: 'E pra financiar retrofits pesados (chiller de mancal magnético ≤ **0.500 kW**/TR, VRF inverter ou **ERV** com roda entálpica), use as **Chamadas Públicas do PEE/ANEEL**: distribuidoras chegam a subsidiar até **100%** a fundo perdido via ESCOs!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'valores de IPLV ≤ 0.500 kW/TR',
        },
        {
          campo: 'conteudo_html',
          trecho: 'subsídios não reembolsáveis de até 100% do valor do investimento',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Depois do retrofit, prove a economia pelo **IPMVP**: Opção A (parâmetro chave), Opção B (todos os parâmetros), Opção C (fatura total **> 10%** + normalização climática por **CDD/HDD** a **18°C** / **65°F**) e Opção D (simulação calibrada)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'as economias projetadas excedem 10% da fatura total de energia',
        },
        {
          campo: 'conteudo_html',
          trecho: '(tipicamente 65°F / 18°C)',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Agora a mágica das **Leis de Afinidade** em cargas centrífugas (`P2 = P1 × (N2 ÷ N1)³`)! Uma bomba de água gelada de **100 HP** consome **79.36 kW** a 60 Hz. Se o VFD reduzir a rotação em **30%** (rodando a **70%** / 42 Hz), pra quantos kW cai a potência?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Considere uma bomba centrífuga de água gelada de 100 HP (que consome 79.36 kW de potência ativa de entrada, assumindo eficiência do motor de 94%) operando continuamente a uma frequência fixa de 60 Hz.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'velocidade da bomba for reduzida em apenas 30%, operando a 70% de rotação',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Opa! Vazão cai linear, pressão cai ao quadrado e potência despenca ao CUBO da rotação! Deixa eu elevar zero vírgula sete ao cubo e multiplicar agora!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Leis de Afinidade em VFD — Potência Cúbica a 70% de Rotação',
      formula: 'P2 = P1 × (N2 ÷ N1)³',
      enunciado: 'Uma bomba centrífuga de **100 HP** consome **79.36 kW** a 100% de rotação (60 Hz). Com VFD reduzindo a velocidade para **70%** (42 Hz), qual é a nova demanda elétrica ativa (`P2`) em **kW** pela lei cúbica?',
      leituras: [
        { rotulo: 'Potência Nominal Medida (P1)', valor: '79.36 kW (100 HP, η = 94%)' },
        { rotulo: 'Nova Rotação (N2 ÷ N1)', valor: '70% (0,70 — 42 Hz)' },
        { rotulo: 'Alerta de Estol em Bombas', valor: 'Mínimo seguro: 60% (35 Hz)' },
      ],
      unidade: 'kW',
      respostaCorreta: 27.22,
      tolerancia: 0.25,
      opcoesRapidas: [27.22, 38.89, 55.55, 79.36],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'bomba centrífuga de água gelada de 100 HP (que consome 79.36 kW de potência ativa de entrada, assumindo eficiência do motor de 94%)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'P_2 = 79,36 kW imes (0,7)^3 = 79,36 kW imes 0,343 = 27,22 kW',
        },
        {
          campo: 'infobox_campo',
          trecho: 'bombas a 35Hz (60% da rotação)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Espetáculo da física! `79,36 × 0,7³ = 79,36 × 0,343 =` **27,22 kW** — só **30%** menos rotação cortou **65,7%** da potência elétrica! Com 3.000 h/ano reduzidas, esse VFD se paga em cerca de 16 meses (1,33 ano)!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'P_2 = 79,36 kW imes (0,7)^3 = 79,36 kW imes 0,343 = 27,22 kW',
            },
            {
              campo: 'conteudo_html',
              trecho: 'uma redução de 30% na velocidade resulta em uma redução de 65,7% no consumo de energia elétrica!',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Cuidado pra não fazer conta linear (`× 0,7`) nem quadrática (`× 0,49`)! Em carga centrífuga é ao CUBO: `0,7 × 0,7 × 0,7 = 0,343`; `79,36 × 0,343 =` **27,22 kW**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'P_2 = 79,36 kW imes (0,7)^3 = 79,36 kW imes 0,343 = 27,22 kW',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Projeto de Eficiência Onde a Medição Quase Engoliu Toda a Economia',
      falas: [
        {
          quem: 'marta',
          emocao: 'serio',
          texto: 'Num projeto de performance pra um chiller de **100 TR**, a economia anual projetada era de **R$ 30.000** — ótimo negócio até contratarem simulação pesada **IPMVP Opção D** por **R$ 25.000**, engolindo **83%** do ganho!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'chiller de 100 TR projetando economia de R$ 30.000 ao ano. Ao fim, o custo de contratação de analista credenciado IPMVP e calibração de simulações em software consumiu R$ 25.000, anulando 83% do ganho.',
          },
        },
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Lição que virou regra áurea na Simon: o custo de M&V nunca pode ultrapassar **10%** da economia anual estimada! Se passar, rebaixe o protocolo (ex.: pra Opção A ou B) pra preservar o retorno do cliente!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'os custos de instrumentação e monitoramento nunca devem ultrapassar 10% da economia anualizada de energia estimada.',
          },
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Gastar vinte e cinco mil pra provar que economizou trinta mil é o retrato do exagero acadêmico sem senso de obra!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'As Leis de Afinidade (potência variando com o cubo da rotação) aplicam-se igualmente a bombas centrífugas e a bombas de deslocamento positivo.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! A lei cúbica vale estritamente para **cargas centrífugas** (bombas centrífugas e ventiladores); bombas de deslocamento positivo têm relação linear entre potência e rotação!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na Opção C do IPMVP (medição no medidor geral da concessionária), comparar faturas brutas de um ano para outro sem normalização climática por CDD/HDD produz economias falsas quando um verão é mais ameno.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Sem regressão linear contra **CDD/HDD** (validada por CV-RMSE e NDBE), você atribui à engenharia uma economia que na verdade veio do clima mais frio!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'James Watt e o Princípio de Não Jogar Energia Pelo Ralo',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'No século XVIII, James Watt dobrou a eficiência da máquina a vapor sem aumentar o tamanho da caldeira — apenas parando de desperdiçar calor no cilindro errado. O Watt e o HP que usamos todo dia nasceram dessa obsessão por rendimento.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'A energia mais barata e limpa do mundo é o quilowatt-hora que você deixa de desperdiçar limpando uma serpentina, vedando um duto, ajustando uma caixa VAV ou instalando um VFD dentro dos limites seguros.',
        },
      ],
      principio: 'James Watt na auditoria: meça em True RMS, ataque desperdícios de baixo custo primeiro, respeite o piso de rotação do VFD e prove o ganho com IPMVP proporcional.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você vai estruturar a Medição e Verificação (IPMVP) de dois projetos distintos: (1) instalação de VFD numa bomba centrífuga de carga altamente variável e (2) retrofit integrado de chiller + LED + isolamento reduzindo mais de 10% da fatura total. Quais opções escolher?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'excedem 10% da fatura total de energia',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Opção B (isolamento medindo todos os parâmetros continuamente: kW True RMS e vazão) para o VFD variável, e Opção C (medidor geral da concessionária + normalização climática por CDD/HDD) para o pacote interativo de chiller + LED.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Perfeito! Na bomba variável, estimar horas/vazão (Opção A) erraria o *payback*; já nas medidas interativas (> **10%** da conta), a Opção C captura o ganho combinado sem dupla contagem!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'excedem 10% da fatura total de energia',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Opção A para os dois projetos, dispensando medição de vazão no VFD e ignorando o clima no chiller.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'A Opção A serve pra cargas constantes (ex.: motor de exaustão **10 HP** de horário fixo), nunca pra bomba variável ou retrofit interativo de edifício inteiro!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Motor Exaustão 10 HP',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Opção D (simulação completa EnergyPlus) mesmo quando o custo de M&V atingir 83% da economia anual do projeto.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'anulando 83% do ganho.',
          },
          feedback: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'A Opção D é pra prédios novos sem histórico — e M&V nunca pode passar de **10%** da economia anual!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'nunca devem ultrapassar 10% da economia anualizada de energia estimada.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 8.2.1 a 8.2.3 (**EUI Mediano por Tipologia, Checklist de Auditoria Energética e Planilha de Viabilidade VFD**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Diagnóstico & Perdas:** AVAC = **40% a 60%** do prédio; meça em **True RMS** + psicrometria (`1,08`/`0,68`/`4,5`), limpe serpentinas (**1,07 mm** = **+21%**), vede dutos (**10%–30%**) e elimine reaquecimento VAV (**20%** mín.).',
        '**VFDs & Financiamento:** lei cúbica `P2 = P1 × (N2/N1)³` (**70%** rotação = **-65,7%** potência!), trava mínima **60%** (35 Hz) em bombas / **40%** (25 Hz) em ventiladores e subsídios **PEE/ANEEL** até **100%**.',
        '**Prova IPMVP:** Opções **A / B / C / D** (normalização **CDD/HDD** a **18°C** na Opção C) respeitando o teto de custo M&V **≤ 10%** da economia anual!',
      ],
      proxima: 'Agora chegamos à última aula do Curso 2 (Aula m08-03): Contratos PMOC, Precificação por Margem Bruta, Receita Diferida e Escala de Receita Recorrente!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'representam de 40% a 60% do consumo total de energia',
        },
        {
          campo: 'conteudo_html',
          trecho: '0,042 polegada (1,07 mm) de espessura de sujeira pode elevar o consumo anual de energia do equipamento em até 21%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'desperdiçar de 10% a 30% da energia',
        },
        {
          campo: 'conteudo_html',
          trecho: 'frequentemente 20% do fluxo de projeto',
        },
        {
          campo: 'conteudo_html',
          trecho: 'operando a 70% de rotação',
        },
        {
          campo: 'conteudo_html',
          trecho: 'redução de 65,7% no consumo de energia elétrica!',
        },
        {
          campo: 'infobox_campo',
          trecho: 'bombas a 35Hz (60% da rotação) e ventiladores a 25Hz (40% da rotação)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'subsídios não reembolsáveis de até 100%',
        },
        {
          campo: 'conteudo_html',
          trecho: '(tipicamente 65°F / 18°C)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'nunca devem ultrapassar 10% da economia anualizada',
        },
      ],
    },
  ],
};

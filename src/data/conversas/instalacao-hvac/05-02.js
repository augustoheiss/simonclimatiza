// src/data/conversas/instalacao-hvac/05-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 05-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '05-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'obra-forro',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira, 7h30. Corredor principal de uma obra VRF. Simon segura uma derivação em Y de cobre (Refnet) e um nível de bolha magnético enquanto Juninho olha o preço da peça na nota fiscal.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'espantado',
      texto: 'Simon, esse pedacinho de cobre em Y chama **Refnet** e custa isso tudo?! Não dava pra comprar um "T" comum de hidráulica na esquina e soldar ali no lugar?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Se você botar um "T" de encanador num VRF, você acabou de comprar uma briga feia com a física dos fluidos, Ju! Aqui dentro corre líquido, vapor e **0,5% a 1%** de óleo em massa ao mesmo tempo!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Durante o funcionamento, uma porcentagem do óleo do cárter (0,5% a 1% da massa) é arrastada com o refrigerante.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'O **Refnet** tem perfil cônico desenhado pra dividir igualmente líquido denso, gás e película de óleo. Mas só funciona nivelado: na horizontal, **nunca pode inclinar mais de ±15°** (ou vai 100% na vertical)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Deixa eu traduzir pro português claro: inclinou a bifurcação pro lado, o líquido pesado e o óleo escorregam tudo pro andar de baixo e quem tá em cima só recebe vento seco e conta de conserto!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Para evitar que a força centrífuga de curvas (Vórtices de Dean) atire todo o refrigerante líquido contra uma só parede antes da bifurcação, qual regra de trecho reto o Refnet exige?',
      opcoes: [
        {
          id: 'a',
          texto: 'Pode soldar curva de 90° colada na entrada do Refnet, desde que o nivelamento fique dentro de ±15°.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Curva a menos de **500 mm** antes do Refnet centrifuga o líquido pro lado externo e desequilibra metade das evaporadoras do andar!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Curvas ou reduções a menos de 500 mm (20 polegadas) antes ou depois do Refnet jogam o líquido contra as paredes do tubo por força centrífuga, desregulando a divisão.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Manter mínimo de 500 mm (20 polegadas) retos antes e depois de cada Refnet, e mínimo de 1000 mm (40 polegadas) retos entre dois Refnets em sequência.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! **500 mm** retos antes/depois e **1000 mm** entre dois Refnets consecutivos acalmam os Vórtices de Dean antes do próximo corte!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Basta respeitar 500 mm apenas antes do primeiro Refnet; depois dele os outros podem ir emendados coladinhos.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'É mandatório manter 500 mm retos antes e depois.',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Entre dois Refnets em sequência a turbulência dobra — por isso o trecho reto obrigatório sobe pra **1000 mm** (40 polegadas)!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Nos VRFs de **Recuperação de Calor** (3 tubos, onde uma sala gela enquanto a vizinha aquece), a **Caixa Branch Selector (BS)** traz um subresfriador a placas que derruba o líquido abaixo de **26°C** contra *flash gas*!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a BS box integra um trocador de placas brasadas de subresfriamento que resfria o fluxo principal abaixo de 26°C.',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E grava os tetos geométricos dos grandes VRFs: comprimento total até **1000** metros, ODU acima das IDUs até **50** metros, ODU abaixo até **40** metros e desnível entre evaporadoras até **15** metros!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Comprimento Efetivo Total (TEL) 1000 metros Sobrecarga hidrostática do sistema; transbordo de acumulador ODU ao Farthest IDU (Linear Real) 165 metros Queda acentuada de pressão de sucção; superaquecimento Desnível ODU acima das IDUs 50 metros Incapacidade de arraste de óleo na vertical Desnível ODU abaixo das IDUs 40 metros Queda de pressão hidrostática; geração de Flash Gas no líquido Desnível IDU-to-IDU Máximo 15 metros',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Bia, preciso planejar o traçado de três Refnets em fila nesse corredor principal antes de furar os suportes. Quantos metros de trecho reto eu tenho que reservar só pros Refnets?',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Boa! Desenha na cabeça: trecho reto antes do 1º, espaço entre o 1º e o 2º, espaço entre o 2º e o 3º e trecho reto depois do último. Bora fechar essa conta!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Trena na mão antes da solda: quem mede no chão não chora em cima da escada!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Traçado — Trechos Retos para 3 Refnets em Sequência',
      formula: 'Total (m) = 0,5 (entrada) + 1,0 (entre 1º-2º) + 1,0 (entre 2º-3º) + 0,5 (saída)',
      enunciado: 'Você vai instalar **3 Refnets em fila** no corredor: **500 mm** (0,5 m) retos antes do 1º, **1000 mm** (1,0 m) entre o 1º e o 2º, **1000 mm** entre o 2º e o 3º e **500 mm** depois do 3º. Quantos **metros** de trechos retos obrigatórios essa fila exige?',
      leituras: [
        { rotulo: 'Antes do 1º / Depois do 3º', valor: '500 mm cada (0,5 m)' },
        { rotulo: 'Entre Refnets Consecutivos', valor: '1000 mm cada (1,0 m)' },
        { rotulo: 'Nivelamento Horizontal', valor: 'Máximo ±15°' },
      ],
      unidade: 'metros',
      respostaCorreta: 3,
      tolerancia: 0.05,
      opcoesRapidas: [1.5, 2.0, 3.0, 4.0],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! `0,5 + 1,0 + 1,0 + 0,5 =` **3** metros lineares limpos só de trechos retos — fora o corpo dos próprios Refnets! Planejar isso antes no papel evita gambiarras no forro.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Soma pedaço por pedaço: **500 mm** antes do 1º (`0,5 m`) + **1000 mm** entre o 1º e o 2º (`1,0 m`) + **1000 mm** entre o 2º e o 3º (`1,0 m`) + **500 mm** depois do 3º (`0,5 m`) = **3** metros!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Desvio de Duto de Incêndio que Deixou Meio Prédio Sem Ar',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Para fugir de uma tubulação de incêndio no corredor sem relocar o suporte, o montador soldou o Refnet principal inclinado a 45 graus e ainda colou um cotovelo 90° na boca dele.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Furou os **±15°** e os **500 mm** retos de uma vez! O líquido e os **0,5% a 1%** de óleo caíram todos na ala sul; a ala norte só recebia gás seco e travava em erro de superaquecimento!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'É mandatório manter 500 mm retos antes e depois.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Durante o funcionamento, uma porcentagem do óleo do cárter (0,5% a 1% da massa) é arrastada com o refrigerante.',
            },
          ],
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Tivemos que recolher tudo, refazer a árvore com nível de bolha e **500 mm** retos e rodar novo teste de estanqueidade a **550 PSI** por 24 horas!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'É mandatório manter 500 mm retos antes e depois.',
            },
            {
              campo: 'infobox_campo',
              trecho: 'as linhas brasadas devem passar por teste de estanqueidade pressurizadas com nitrogênio a 550 PSI por pelo menos 24 horas.',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Se a arquitetura mudar uma parede no meio da obra, o instalador pode aumentar trechos e trocar bitolas do VRF na intuição sem reprocessar o projeto no software do fabricante.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito caro! Qualquer metro a mais ou troca de ramal muda perdas de carga, bitolas das luvas redutoras e o peso exato da carga adicional no software OEM (VRV Xpress / LATS / Design Tool).',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'No ensaio de estanqueidade de redes VRF a 550 PSI por 24 horas, cada 1°C de variação na temperatura ambiente altera o manômetro em cerca de 1.47 PSI.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'as linhas brasadas devem passar por teste de estanqueidade pressurizadas com nitrogênio a 550 PSI por pelo menos 24 horas. Corrija as medições de variação térmica ambiente no manômetro (1°C altera aproximadamente 1.47 PSI) para evitar leituras de falso vazamento.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! A **550 PSI** por 24 horas, **1°C** mexe cerca de **1.47 PSI** por Gay-Lussac — nunca declare vazamento sem conferir o termômetro!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'as linhas brasadas devem passar por teste de estanqueidade pressurizadas com nitrogênio a 550 PSI por pelo menos 24 horas. Corrija as medições de variação térmica ambiente no manômetro (1°C altera aproximadamente 1.47 PSI) para evitar leituras de falso vazamento.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Daniel Bernoulli no Corredor dos Refnets',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Daniel Bernoulli mostrou no século XVIII que pressão, velocidade e gravidade conversam o tempo todo dentro de um tubo. Num split 1 pra 1 o gás não tem escolha; num VRF, dezenas de ramais disputam cada gota de líquido e óleo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Por isso o nível de bolha cravando **±15°** e a trena marcando **500 mm** e **1000 mm** retos valem tanto quanto o maçarico. Em VRF, quem desrespeita a geometria trabalha de graça duas vezes.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
            },
          ],
        },
      ],
      principio: 'Daniel Bernoulli no VRF: cada grau de nível e cada milímetro reto decidem para onde vão o óleo e o conforto.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Por que os sistemas VRF disparam periodicamente o *Oil Recovery Mode* (Ciclo Automático de Retorno de Óleo), acelerando compressores e abrindo EEVs por alguns minutos?',
      opcoes: [
        {
          id: 'a',
          texto: 'Porque em carga parcial baixa, a velocidade do gás cai nas linhas longas e os 0,5% a 1% de óleo arrastados precisam de um pulso de alta velocidade para voltar ao cárter.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Durante o funcionamento, uma porcentagem do óleo do cárter (0,5% a 1% da massa) é arrastada com o refrigerante.',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Na mosca! Essa varredura programada traz os **0,5% a 1%** de óleo de volta ao cárter — nunca derrube o disjuntor durante o *Oil Recovery*!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Durante o funcionamento, uma porcentagem do óleo do cárter (0,5% a 1% da massa) é arrastada com o refrigerante.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Para derreter gelo formado na caixa Branch Selector (BS) durante o modo refrigeração.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Isso seria degelo; o *Oil Recovery Mode* existe especificamente para resgatar o lubrificante preso nos trechos de baixa velocidade!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Porque o sensor de pressão travou e a placa reinicia o compressor em frequência máxima.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Não é falha nenhuma! É uma rotina vital de fábrica que garante vida longa aos compressores scroll.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Rede VRF — Geometria de Refnets e Estanqueidade',
      enunciado: 'Observe o slide da Masterclass de Tubulação VRF e aponte a montagem que garante divisão bifásica equilibrada:',
      imagem: '/images/academia/hvac-instalacao/modulo05/modulo05-02/Modulo-05-02-VRF Piping Masterclass_ Fluid Dynamics-01.jpg',
      legendaImagem: 'Módulo 05-02 — Dinâmica dos Fluidos em VRF, Refnets e Caixas BS',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Refnets nivelados dentro de ±15° (ou verticais), 500 mm retos antes/depois, 1000 mm entre Refnets e ensaio a 550 PSI por 24 horas.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
            },
            {
              campo: 'infobox_campo',
              trecho: 'as linhas brasadas devem passar por teste de estanqueidade pressurizadas com nitrogênio a 550 PSI por pelo menos 24 horas.',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Engenharia VRF impecável! Divisão simétrica de líquido e óleo (**0,5% a 1%**) e estanqueidade provada a **550 PSI**.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'uma porcentagem do óleo do cárter (0,5% a 1% da massa) é arrastada com o refrigerante.',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'pressurizadas com nitrogênio a 550 PSI por pelo menos 24 horas.',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Refnet inclinado além de ±15° com cotovelo soldado colado a menos de 500 mm da entrada.',
          correta: false,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Curvas ou reduções a menos de 500 mm (20 polegadas) antes ou depois do Refnet jogam o líquido contra as paredes do tubo por força centrífuga, desregulando a divisão.',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Fora dos **±15°** e sem os **500 mm** retos, metade das máquinas afoga em líquido e a outra metade morre seca!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'É mandatório manter 500 mm retos antes e depois.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a **Matriz de Limites Geométricos VRF** (**±15°**, **500 mm**, **1000 mm**) e a compensação de **1.47 PSI** por **1°C** na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
        },
        {
          campo: 'infobox_campo',
          trecho: '1°C altera aproximadamente 1.47 PSI',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Nivelamento de Refnets:** horizontal dentro de **±15°** ou vertical puro para dividir líquido e **0,5% a 1%** de óleo.',
        '**Trechos Retos VRF:** mínimo **500 mm** antes/depois de cada Refnet e **1000 mm** entre Refnets consecutivos contra Vórtices de Dean.',
        '**Caixas BS e Estanqueidade:** subresfriamento interno abaixo de **26°C** nas BS boxes e ensaio a **550 PSI** por 24 horas (**1.47 PSI** por **1°C**).',
      ],
      proxima: 'Na Aula 05-03 vamos vestir casaco pesado e descer abaixo de zero: Engenharia de Câmaras Frias, painéis PIR, barreira de vapor e Frost Heave!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'nunca inclinar mais de ±15° em relação ao plano horizontal da edificação.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Durante o funcionamento, uma porcentagem do óleo do cárter (0,5% a 1% da massa) é arrastada com o refrigerante.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'É mandatório manter 500 mm retos antes e depois. Entre dois Refnets instalados em sequência, o trecho retilíneo mínimo deve ser de 1000 mm (40 polegadas) para dissipar turbulências.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'a BS box integra um trocador de placas brasadas de subresfriamento que resfria o fluxo principal abaixo de 26°C.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'as linhas brasadas devem passar por teste de estanqueidade pressurizadas com nitrogênio a 550 PSI por pelo menos 24 horas. Corrija as medições de variação térmica ambiente no manômetro (1°C altera aproximadamente 1.47 PSI) para evitar leituras de falso vazamento.',
        },
      ],
    },
  ],
};

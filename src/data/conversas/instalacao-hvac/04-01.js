// src/data/conversas/instalacao-hvac/04-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 04-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '04-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Terça-feira, 7h30. Quadro elétrico principal da casa de máquinas. Simon segura o multímetro True-RMS enquanto Juninho tira foto da placa de identificação de uma condensadora VRF franzindo a testa.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'duvida',
      texto: 'Simon, essa plaqueta parece código de banco: tem **MCA** de um lado e **MOCP** do outro! Se eu botar o cabo pelo maior número e o disjuntor pelo menor, tô errado?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Tá trocando as bolas, Ju! **MCA** (*Minimum Circuit Ampacity*) define a **bitola mínima do cabo**; **MOCP** (*Maximum Overcurrent Protection*) é o **teto máximo do disjuntor ou fusível**!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Pela NEC Artigo 440, o MCA já embute o fator **1,25** (**125%**) sobre o maior motor mais 100% das outras cargas, blindando o isolamento THHN do cabo. E lembre: dentro do inverter, a placa lógica roda em **3,3V**, **5V** e **12V**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O multiplicador de 1,25 (125%) provê a margem de segurança contra a deterioração do isolamento THHN de cobre.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Enquanto a potência chaveada mede-se em centenas de volts, a placa controladora opera sob lógica digital microprocessada de 3,3V, 5V e 12V.',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Por isso terra sujo destrói placa! A tensão **Neutro-Terra (N-PE)** ideal fica entre **0,0V a 0,5V** AC. Passou de **1,5V** AC já tem loop de terra severo — e fora de **-7V a +12V** no RS-485 os transceptores torram em *latch-up*!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
        },
        {
          campo: 'infobox_campo',
          trecho: 'O valor deve ser inferior a 0,5V AC. Leituras acima de 1,5V indicam loops de terra severos',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se essa tensão exceder a janela de -7V a +12V, os transceptores das placas sofrem colapso por "latch-up", queimando e interrompendo a comunicação predial.',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você mediu uma rede trifásica antes de energizar o VRF e encontrou desequilíbrio de tensão entre fases. O que mísero 1% de desequilíbrio na tensão provoca na corrente elétrica dos semicondutores?',
      opcoes: [
        {
          id: 'a',
          texto: 'Gera apenas 1% a mais de corrente na fase mais alta — margem totalmente absorvida pelo inversor.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Quem dera fosse linear! Nos semicondutores e motores, a assimetria de corrente multiplica de seis a dez vezes!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Gera de 6% a 10% de desequilíbrio de corrente; acima de 3% exige reatores de linha (AC reactors) sob pena de perder garantia.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Um desequilíbrio de tensão na rede de apenas 1% causa um desequilíbrio de corrente de 6% a 10% nos semicondutores. Limites acima de 3% de desequilíbrio exigem a instalação de reatores de linha (AC reactors) em série antes do inversor.',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! **1%** na tensão vira **6% a 10%** na corrente! A régua ideal é abaixo de **1,0%** e o teto absoluto é **3,0%**.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Um desequilíbrio de tensão na rede de apenas 1% causa um desequilíbrio de corrente de 6% a 10% nos semicondutores.',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'O inversor converte tudo em corrente contínua na ponte retificadora, então desequilíbrio de fase AC não afeta o barramento DC.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Justamente na ponte retificadora está o perigo: uma fase passa a carregar quase todo o pulso de recarga dos capacitores DC, fritando diodos e eletrolíticos!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E atenção ao DR (Diferencial Residual): inverters chaveiam PWM de alta frequência e podem gerar fuga contínua que cega o núcleo magnético de um DR residencial comum Tipo AC.',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Por isso em VRF e inverter de elite usamos **DR Tipo F ou Tipo B** — e nunca deixamos aterramento flutuante, senão os capacitores Y do filtro EMI superaquecem e explodem a placa!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Se o equipamento estiver com aterramento flutuante (sem conexão física com a malha predial), as cargas elétricas de ruído acumulam-se nos capacitores Y.',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E eu aqui na padaria já vi eletricista tentando economizar comprando cabo fininho "porque o motor só puxa 20 amperes". Me ensina essa conta do MCA no papel pra ninguém me enrolar!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Com prazer, Dona Marta! Essa conta leva dez segundos e impede cabo esquentando dentro do eletroduto no primeiro verão forte.',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Deixa comigo! Vou aplicar o fator do maior motor e somar o ventilador auxiliar pra conferir se eu aprendi direito.',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Quadro — Calculando o MCA de Uma Condensadora (NEC 440)',
      formula: 'MCA = (Maior Motor × 1,25) + Demais Cargas',
      enunciado: 'Num equipamento de campo, o compressor principal puxa **20** amperes e o motor do ventilador puxa **5** amperes. Aplicando o multiplicador **1,25** (**125%**) sobre o maior motor mais 100% do ventilador, qual é o **MCA** (em amperes) para dimensionar o cabo?',
      leituras: [
        { rotulo: 'Maior Motor (Compressor)', valor: '20 amperes' },
        { rotulo: 'Ventilador Auxiliar', valor: '5 amperes' },
        { rotulo: 'Multiplicador NEC 440', valor: '1,25 (125%)' },
      ],
      unidade: 'A',
      respostaCorreta: 30,
      tolerancia: 0.2,
      opcoesRapidas: [25, 26.25, 30, 31.25],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O multiplicador de 1,25 (125%) provê a margem de segurança contra a deterioração do isolamento THHN de cobre.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `20 × 1,25 = 25`, somado aos `5` do ventilador fecha **30** amperes de MCA! Nota de mestre: o fator **1,25** entra só no maior motor, nunca no ventilador junto.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O multiplicador de 1,25 (125%) provê a margem de segurança contra a deterioração do isolamento THHN de cobre.',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Faz em dois passos: multiplica só o maior motor por **1,25** (`20 × 1,25 = 25`) e soma os `5` amperes do ventilador → **30** amperes de MCA!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O multiplicador de 1,25 (125%) provê a margem de segurança contra a deterioração do isolamento THHN de cobre.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Ponte "Terra no Neutro" que Queimou Seis Evaporadoras de Uma Vez',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa loja antiga sem cabo terra no eletroduto, o instalador achou esperto fazer uma pontezinha ligando o borne PE da condensadora direto no Neutro lá na máquina.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Com as harmônicas do neutro retornando pela carcaça metálica, a tensão N-PE estourou o teto de **1,5V** AC e invadiu a malha de comunicação!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'O valor deve ser inferior a 0,5V AC. Leituras acima de 1,5V indicam loops de terra severos',
          },
        },
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'No pico da tarde o modo comum saiu da janela de **-7V a +12V** e torrou os transceptores RS-485 da condensadora e de seis evaporadoras juntas. Tudo porque ninguém puxou um fio verde!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Se essa tensão exceder a janela de -7V a +12V, os transceptores das placas sofrem colapso por "latch-up", queimando e interrompendo a comunicação predial.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Qualquer multímetro digital barato serve para medir a tensão PWM trifásica na saída do inversor (U, V, W) indo para o compressor.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! O sinal PWM chaveado pelo módulo IGBT não é uma senoide pura. Sem multímetro **True-RMS** com filtro passa-baixa (*Low-Pass Filter* / modo VFD), a leitura sai completamente maluca.',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Medir entre 0,0V a 0,5V AC entre Neutro e Terra (N-PE) com a máquina em carga confirma aterramento limpo dentro do padrão ideal.',
      verdade: true,
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! **0,0V a 0,5V** AC é ouro puro; jamais energize um inverter com N-PE acima de **1,5V** AC pra não assassinar a lógica de **3,3V**, **5V** e **12V**.',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
            },
            {
              campo: 'conteudo_html',
              trecho: 'a placa controladora opera sob lógica digital microprocessada de 3,3V, 5V e 12V.',
            },
          ],
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Nikola Tesla e o Mito da Placa que Queima "Do Nada"',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Nikola Tesla projetou o sistema trifásico como uma dança simétrica de três ondas a 120 graus. Quando alguém joga uma rede manca em cima de um inverter de **3,3V** e **5V**, não é a marca que é ruim — é a música que entrou desafinada.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a placa controladora opera sob lógica digital microprocessada de 3,3V, 5V e 12V.',
          },
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Placa eletrônica não acorda de mau humor e decide queimar "do nada". Quem mede **N-PE** abaixo de **0,5V** AC e desequilíbrio abaixo de **1,0%** antes da partida nunca precisa inventar história de surto fantasma.',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
            },
          ],
        },
        {
          quem: 'marta',
          emocao: 'bem-humorado',
          texto: 'E ainda economiza o desgaste de ligar pro cliente pedindo uma placa nova caríssima duas semanas depois da entrega!',
        },
      ],
      principio: 'Nikola Tesla no quadro: eletrônica moderna exige fundação elétrica limpa — meça N-PE e simetria antes de energizar.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você desligou e travou o disjuntor com cadeado LOTO para inspecionar a placa inversora de uma condensadora. Qual verificação ainda é obrigatória antes de tocar em qualquer borne do barramento DC (DC Bus)?',
      opcoes: [
        {
          id: 'a',
          texto: 'Aguardar a descarga dos capacitores eletrolíticos e confirmar com multímetro na escala DC que a tensão no barramento caiu a zero.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! Mesmo com a rede AC desligada, os capacitores do barramento DC seguram centenas de volts letais. Só confie no visor do multímetro em DC!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Apenas conferir com caneta detectora de tensão AC sem contato nos cabos de entrada da condensadora.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Caneta AC NÃO enxerga tensão contínua (DC)! Os capacitores podem estar carregados com centenas de volts silenciosos e a caneta nem apita!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Encostar uma chave de fenda isolada entre os pinos P e N dos capacitores para acelerar a descarga.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Curto direto no barramento DC explode trilhas, derrete a ponta da chave e gera arco elétrico na sua cara! Aguarde e meça em DC.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Elétrica — Alimentação, Aterramento e Simetria',
      enunciado: 'Observe o slide de Segurança Elétrica e Aterramento da Aula 04-01 e aponte a instalação que protege as placas inversoras:',
      imagem: '/images/academia/hvac-instalacao/modulo04/modulo04-01/Modulo-04-01-Advanced HVAC Power Safety Grounding-01.jpg',
      legendaImagem: 'Módulo 04-01 — Dimensionamento MCA/MOCP, Aterramento e Simetria Trifásica',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cabo pelo MCA (fator 1,25), disjuntor pelo MOCP, tensão N-PE até 0,5V AC e desequilíbrio trifásico abaixo de 1,0%.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'O multiplicador de 1,25 (125%) provê a margem de segurança contra a deterioração do isolamento THHN de cobre.',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão ouro! Com N-PE até **0,5V** AC e desequilíbrio abaixo de **1,0%**, o módulo IGBT e os transceptores trabalham blindados.',
              fonte: [
                {
                  campo: 'tabelas_html',
                  trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Neutro jumpeado na carcaça (N-PE acima de 1,5V AC) e rede trifásica com mais de 3,0% de desequilíbrio sem reator de linha.',
          correta: false,
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'O valor deve ser inferior a 0,5V AC. Leituras acima de 1,5V indicam loops de terra severos',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Receita certa de *latch-up* nas placas e **6% a 10%** de sobrecorrente para cada **1%** de desequilíbrio!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Um desequilíbrio de tensão na rede de apenas 1% causa um desequilíbrio de corrente de 6% a 10% nos semicondutores.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela de limites (**N-PE 0,0V a 0,5V** AC e **Desequilíbrio Trifásico < 1,0%**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**MCA vs. MOCP:** cabo pelo **MCA** (inclui fator **1,25** / **125%** no maior motor) e proteção pelo **MOCP**.',
        '**Terra limpo:** **N-PE** ideal em **0,0V a 0,5V** AC (máx. **1,5V** AC) protegendo a lógica de **3,3V**, **5V**, **12V** e a janela RS-485 de **-7V a +12V**.',
        '**Simetria trifásica:** **1%** na tensão gera **6% a 10%** na corrente — mantenha abaixo de **1,0%** (máximo **3,0%**).',
      ],
      proxima: 'Na Aula 04-02 vamos abrir os bornes do quadro e ver como cinco milímetros de fio mal terminado viram incêndio!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O multiplicador de 1,25 (125%) provê a margem de segurança contra a deterioração do isolamento THHN de cobre.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Diferença Neutro-Terra (N-PE) 0,0V a 0,5V AC < 1,5V AC',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Enquanto a potência chaveada mede-se em centenas de volts, a placa controladora opera sob lógica digital microprocessada de 3,3V, 5V e 12V.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se essa tensão exceder a janela de -7V a +12V, os transceptores das placas sofrem colapso por "latch-up", queimando e interrompendo a comunicação predial.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Um desequilíbrio de tensão na rede de apenas 1% causa um desequilíbrio de corrente de 6% a 10% nos semicondutores.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Desequilíbrio de Tensão Trifásica < 1,0% Máximo 3,0%',
        },
      ],
    },
  ],
};

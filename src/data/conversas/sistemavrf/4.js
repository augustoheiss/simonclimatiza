// src/data/conversas/sistemavrf/4.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 04
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '4',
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
      texto: 'Quinta-feira, 7h15. Cobertura de um shopping. A condensadora acabou de ser energizada há cinco minutos, o compressor ainda não partiu e o técnico da obra já tá com a mão no disjuntor achando que a placa principal queimou — enquanto no chassi vizinho pisca P4.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Calma, dedo nervoso! Você acabou de energizar a máquina — a placa principal precisa de **12 minutos** de atraso inicial pra reconhecer o endereço de todas as evaporadoras antes de liberar o compressor!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'A placa principal é o verdadeiro **sistema nervoso central** do **TVR Ultra**: faz check-ups proativos, exige **7 minutos** mínimos de descanso anti-ciclo curto pra equalizar pressões, reveza compressores e faz degelo automático no inverno!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'placa principal do TVR Ultra, que atua como o verdadeiro sistema nervoso central do equipamento.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Manutenção Autônoma: O ciclo de revezamento de trabalho entre os compressores e o descongelamento automático no inverno.',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E naquela outra condensadora que tá piscando **P4**? Todo mundo aqui na cobertura falou que código com letra "P" é tudo excesso de pressão e que tem que soltar gás!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'alertas de alta pressão (P1), febre na descarga do compressor (P4) e superaquecimento no trocador externo (P5).',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'NUNCA solte gás no **P4**! Olha a diferença dos três escudos vitais: **P1** é alta pressão, **P4** é **febre na descarga do compressor** (muitas vezes por FALTA de fluido ou restrição!) e **P5** é **superaquecimento no trocador externo**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Escudos de Proteção: O que significam os gatilhos de segurança vitais, como os alertas de alta pressão (P1), febre na descarga do compressor (P4) e superaquecimento no trocador externo (P5).',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E grava a regra de ouro dos alarmes no infográfico: códigos **"P"** (`P1`, `P2`, `P4`) são proteções temporárias com **recuperação automática**; já quando repetem demais viram códigos **"H"** (`H5`, `H6`), travando em **rearme manual**!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um sistema TVR Ultra apresenta **P4** (febre na descarga do compressor) repetidamente três vezes dentro de 100 minutos até travar definitivamente em **Bloqueio H6**. Qual ação técnica está correta?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'febre na descarga do compressor (P4)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Investigar a causa real antes do rearme manual: conferir válvulas de serviço, restrições, carga de refrigerante (falta de vapor frio pra resfriar o compressor) e sensor de descarga — nunca só resetar o disjuntor.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! O **Bloqueio H6** existe justamente pra impedir o compressor de fritar por insistência! E o mesmo vale pro **P2** (baixa pressão): repetiu 3 vezes em 60 min, trava em **Bloqueio H5**!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Recolher parte do refrigerante na garrafa porque P4 sempre significa excesso de carga na alta pressão.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Erro clássico que mata o compressor! Se o **P4** já era por subcarga ou restrição, tirar fluido faz a cabeça do compressor ferver ainda mais rápido!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ficar ligando e desligando o disjuntor a cada 2 minutos até o código H6 cansar e sumir sozinho.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'A única coisa que vai cansar e morrer aí é o compressor de dezenas de milhares de reais! Código **H** é grito de socorro pedindo diagnóstico real!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'aprovando',
      texto: 'Olha que inteligência econômica tem a **manutenção autônoma**: o revezamento entre compressores impede um deles de trabalhar dobrado até estragar enquanto o irmão fica descansando no mesmo gabinete!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Manutenção Autônoma: O ciclo de revezamento de trabalho entre os compressores e o descongelamento automático no inverno.',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Além de **P1, P2, P4 e P5**, a placa ainda vigia **xP3** — corrente máxima e temperatura do módulo Inverter contra sobrecarga elétrica. A máquina conversa com você em código claro antes de quebrar!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Confere no infográfico da Aula 04 o mapa de temporização e a diferença entre erros **P** (automáticos) e **H** (rearme manual) — depois testa a paciência cronometrando o tempo de espera da placa!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Agora entendi por que veterano nunca sai apertando botão nos primeiros minutos depois de ligar o disjuntor! Bora conferir o mapa!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Lógica — Temporização e Mapa de Escudos P vs. H',
      enunciado: 'Analise o infográfico da Aula 04 e escolha a leitura **correta** sobre partida, recuperação automática (P) e bloqueios crônicos (H):',
      imagem: '/images/academia/vrf/aula04/infografico.jpg',
      legendaImagem: 'Infográfico Aula 04 — Guia de Lógica de Operação e Segurança do Compressor',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Partida inicial aguarda 12 min e reinicialização aguarda 7 min; códigos P (P1, P2, P4) têm recuperação automática, mas recorrências viram H5 (P2) e H6 (P4) exigindo rearme manual.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Lido com precisão cirúrgica! Você separou temporização normal, proteção transitória (**P**) e bloqueio definitivo (**H**)!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Todos os erros da família H se recuperam sozinhos após 7 minutos, enquanto P1 e P4 exigem troca imediata da placa principal.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Invertido! Olhe o quadro inferior direito: **P1, P2, P4** recuperam automaticamente quando o parâmetro normaliza; **H5 e H6** bloqueiam e exigem intervenção técnica e rearme manual!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'O atraso de 12 minutos na energização indica defeito de EEPROM e deve ser pulado desligando o disjuntor.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Esses 12 minutos são normais de fábrica pra placa mestre mapear todos os endereços das evaporadoras!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Cronômetro de Campo — Tempos de Proteção da Placa Mestre',
      formula: 'Tempo Total de Proteção = Atraso Inicial + Controle de Reinicialização',
      enunciado: 'Pelo mapa da Aula 04, a energização inicial exige **12** minutos de reconhecimento de endereços, e uma parada por temperatura impõe **7** minutos de descanso anti-ciclo curto. Qual é a soma total desses dois tempos de espera em **minutos**?',
      leituras: [
        { rotulo: 'Atraso de Partida Inicial', valor: '12 min (reconhece endereços)' },
        { rotulo: 'Controle de Reinicialização', valor: '7 min (equalização anti-ciclo curto)' },
        { rotulo: 'Regra de Ouro de Campo', valor: 'Não reinicie o disjuntor durante a contagem!' },
      ],
      unidade: 'min',
      respostaCorreta: 19,
      tolerancia: 0.5,
      opcoesRapidas: [7, 12, 19, 24],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado: `12 + 7 = 19` minutos! Parece uma eternidade quando o cliente tá do seu lado olhando pro relógio, mas respeitar esses temporizadores evita reiniciar o ciclo do zero e salva o compressor!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Soma os **12** minutos da partida inicial com os **7** minutos do descanso anti-ciclo curto: `12 + 7 = 19` minutos de proteção temporizada!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Placa "Queimada" que Só Precisava de Ar Fresco no Condensador',
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Num shopping, o **TVR Ultra** desarmava por **P1** (alta pressão) e **P5** (superaquecimento no trocador externo) toda tarde — e o orçamento anterior já condenava a placa principal inteira!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'alertas de alta pressão (P1), febre na descarga do compressor (P4) e superaquecimento no trocador externo (P5).',
          },
        },
        {
          quem: 'bia',
          emocao: 'risada',
          texto: 'Quando subimos na cobertura, o estoque da loja vizinha tinha empilhado uma muralha de caixas de papelão coladas na tomada de ar da condensadora!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Afastamos as caixas, lavamos a serpentina e a placa que "estava queimada" só estava fazendo o trabalho dela: salvando o compressor de morrer sufocado!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Em um TVR Ultra com múltiplos compressores, um único compressor carrega toda a obra até queimar enquanto o outro só entra em emergência.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! A placa executa **manutenção autônoma** com ciclo de revezamento entre os compressores para equalizar horas de uso e prolongar a vida útil!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Manutenção Autônoma: O ciclo de revezamento de trabalho entre os compressores e o descongelamento automático no inverno.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'O descongelamento automático no inverno faz parte das rotinas de manutenção autônoma gerenciadas pela placa principal do TVR Ultra.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Manutenção Autônoma: O ciclo de revezamento de trabalho entre os compressores e o descongelamento automático no inverno.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Sem o degelo automático, a serpentina externa vira um bloco de gelo no inverno e derruba a capacidade de aquecimento!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Walter Cannon, Homeostase e a Sabedoria dos Alarmes',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O fisiologista Walter Cannon cunhou o termo "homeostase" pra explicar como organismos vivos mantêm o equilíbrio interno disparando febre ou defesa antes de um colapso fatal.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'O técnico apressado xinga o código **P1**, **P4** ou **P5** no display; o mestre agradece — porque o alarme não é o defeito, é o sistema nervoso te avisando a tempo de salvar a máquina.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Mais do que consertar falhas, entender esses alertas é aprender a dialogar com a lógica da máquina.',
          },
        },
      ],
      principio: 'Walter Cannon na cobertura: dialogue com os escudos P1, P4 e P5 em vez de brigar com a placa — todo alarme existe para evitar uma autópsia.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Numa tarde quente, o visor do TVR Ultra registra **P1** e **P5** em uma condensadora, enquanto outra apresenta **P4** recorrente evoluindo para **H6**. Como traduzir esses códigos sem errar o alvo?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'alertas de alta pressão (P1), febre na descarga do compressor (P4) e superaquecimento no trocador externo (P5).',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'P1 (alta pressão) + P5 (superaquecimento no trocador externo) apontam rejeição de calor bloqueada na condensadora; já P4 → H6 (febre crônica na descarga) exige investigar falta de fluido/restrição e rearme manual após correção.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Fluência total no idioma da placa! Você separou falta de troca térmica no condensador (**P1/P5**) de febre na descarga do compressor (**P4/H6**)!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'P1, P4 e P5 indicam o mesmo defeito de placa eletrônica queimada, bastando substituir a PCB principal nas duas condensadoras.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Cada código vigia um sensor físico diferente — trocar placa boa sem checar serpentina, fluxo de ar e carga de fluido repete o alarme no dia seguinte!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'P5 indica falta de gelo no inverno e H6 se resolve sozinho aguardando 7 minutos sem nenhuma intervenção técnica.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: '**P5** é superaquecimento no trocador externo, e **H6** é bloqueio crônico de rearme manual após 3 ocorrências de **P4**!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 12 slides sobre placa principal, rotinas autônomas e escudos de proteção da Aula 04 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Sistema Nervoso & Paciência:** aguarde os **12 min** de reconhecimento inicial e **7 min** anti-ciclo curto; a placa gerencia check-ups, revezamento de compressores e degelo.',
        '**Tríade de Escudos:** **P1** (alta pressão), **P4** (febre na descarga — nunca solte gás no chute!) e **P5** (superaquecimento no trocador externo).',
        '**P (Automático) vs. H (Manual):** `P2` crônico trava em **H5** (3x em 60 min) e `P4` crônico trava em **H6** (3x em 100 min) — corrija a causa raiz antes do rearme!',
      ],
      proxima: 'Na Aula 05 vamos colocar a mão nas chaves rotativas e DIPs da PCB principal: ENC1, ENC3/S12 (Erro H7), S5 (Conflito de Modo E0 e Modo VIP) e ENC5 (Silencioso)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Escudos de Proteção: O que significam os gatilhos de segurança vitais, como os alertas de alta pressão (P1), febre na descarga do compressor (P4) e superaquecimento no trocador externo (P5).',
      },
    },
  ],
};

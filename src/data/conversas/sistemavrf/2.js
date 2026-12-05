// src/data/conversas/sistemavrf/2.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '2',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Terça-feira, 7h30. Bancada da oficina. Um instalador terceirizado chega com uma sacola de conexões "Tê" comuns de hidráulica pra derivar uma prumada de TVR Ultra, enquanto Simon esconde o maçarico e chama todo mundo pro quadro.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Tira esse "Tê" seco da minha bancada antes que o compressor chore! Em VRF, derivação de rede se faz com **juntas em "Y" (Branch Joints)** dedicadas pra manter a divisão aerodinâmica do fluido e do óleo!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'utilizando juntas em "Y" (Branch Joints) para uma distribuição aerodinâmica perfeita.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Um "Tê" reto a noventa graus faz o fluido bater de frente na parede do tubo, criando turbulência e jogando óleo pra um lado e gás seco pro outro! Os kits **Branch Joint** (`TODK02`, `TODK03`, `TODK04`) unem até 4 gabinetes rumo aos **96 HP**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Veja como a modularidade permite agrupar gabinetes para atingir capacidades incríveis de até 96 HP, utilizando juntas em "Y" (Branch Joints) para uma distribuição aerodinâmica perfeita.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E na hora de dimensionar a máquina pro prédio: se eu preciso climatizar **100%** das salas, eu preciso comprar condensadora somando todas elas no máximo ao mesmo tempo?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Entenda como projetar para 100% do espaço quando nem tudo é usado ao mesmo tempo, otimizando custos e energia com o conceito de simultaneidade.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Pensa num restaurante, Ju: nunca chega todo mundo pedindo o mesmo prato no mesmo segundo! Num escritório, quando a equipe vai pra sala de reunião, as baias esvaziam — é aí que a **simultaneidade** economiza investimento e conta de luz!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E quem segura essa variação dinâmica dentro da condensadora é o coração do sistema — o **compressor Inverter** — protegido por dois coletes à prova de balas: o **Acumulador** e o **Separador de Óleo**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'destacando o coração do sistema: o compressor Inverter. Guardiões do Compressor: Descubra como o Acumulador e o Separador de Óleo funcionam como verdadeiros coletes à prova de balas, evitando a destruição interna por entrada de líquidos e garantindo que o óleo não se perca pela tubulação.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Numa reforma de escritório, poeira de drywall entupiu vários filtros internos de uma vez, fazendo refrigerante líquido não evaporado voltar correndo pela sucção. Qual guardião interno impede o golpe de líquido no compressor Inverter?',
      opcoes: [
        {
          id: 'a',
          texto: 'O Acumulador de sucção, que retém o fluido líquido e libera apenas vapor seguro para o compressor Inverter.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Colete à prova de balas ativado! O **Acumulador** segura o líquido na sucção pra ele não moer o scroll — e na descarga, o **Separador de Óleo** devolve o lubrificante pro cárter!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'evitando a destruição interna por entrada de líquidos e garantindo que o óleo não se perca pela tubulação.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'O Separador de Óleo na saída de descarga, que barra líquido vindo da linha de sucção.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Trocou os lados! O **Separador de Óleo** fica na *descarga* segurando o lubrificante; quem barra líquido na *sucção* é o **Acumulador**!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'A junta em Y (Branch Joint) da prumada principal, que evapora o excesso de líquido antes da cobertura.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Branch Joint só divide o fluxo aerodinamicamente nos ramais; quem salva o compressor de golpe de líquido na entrada é o **Acumulador**!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'E abrindo mais o capô no infográfico, você vê mais dois craques trabalhando juntos com o compressor: a **Válvula EXV** e o **Trocador de Placa** — eles entregam sub-resfriamento extra pra tubulação longa rodar sem *flash gas*!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Lembra também que a simultaneidade tem bom senso: em escritórios com horários alternados você aproveita o fator acima de **100%** com tranquilidade; mas num auditório ou data center onde tudo roda no talo junto, não se subdimensiona a externa!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'projetar para 100% do espaço quando nem tudo é usado ao mesmo tempo',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Bate o olho no raio-X da Aula 02 pra checar os kits de Branch Joint (`TODK02`, `TODK03`, `TODK04`) e os guardiões internos — depois vamos calcular o tamanho médio de cada gabinete numa combinação de 4 módulos!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Bora! Já quero gravar a diferença de cada peça sob o capô pra nunca mais confundir Acumulador com Separador de Óleo!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Capô Aberto — Anatomia e Kits Branch Joint do TVR Ultra',
      enunciado: 'Observe o infográfico da Aula 02 e selecione a leitura **correta** sobre simultaneidade, kits de ramificação e componentes vitais sob o capô:',
      imagem: '/images/academia/vrf/aula02/infografico.jpg',
      legendaImagem: 'Infográfico Aula 02 — Engenharia e Anatomia do VRF TVR Ultra',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Acumulador protege contra golpe de líquido, Separador de Óleo retém lubrificante, EXV + Trocador de Placa garantem sub-resfriamento, e kits TODK02/03/04 unem até 4 gabinetes.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Raio-X completo! Mecânica dos fluidos e eletrônica trabalhando juntas dentro e fora do gabinete!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Como a mecânica dos fluidos e a eletrônica trabalham juntas para criar essa maravilha da engenharia térmica.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'O Acumulador serve para misturar óleo na linha de descarga, e o kit TODK02UTHP une quatro gabinetes simultaneamente.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Olhe a tabela no centro direito: `TODK02UTHP` é para 2 unidades, `TODK03UTHP` para 3 e `TODK04UTHP` para 4 — e o Acumulador barra líquido na sucção!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'O Trocador de Placa substitui completamente o compressor Inverter em longas distâncias de tubulação.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'O compressor Inverter é sempre o coração que bombeia o fluido; o Trocador de Placa + EXV dão sub-resfriamento extra pra longas linhas!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Divisão Modular — Capacidade por Gabinete no Conjunto Máximo (4 Módulos)',
      formula: 'Capacidade por Gabinete = Capacidade Combinada ÷ Número de Módulos',
      enunciado: 'Usando o kit de ramificação **TODK04UTHP**, uma central combina **4** gabinetes externos iguais para atingir o teto modular de **96 HP** do TVR Ultra. Quantos cavalos cada gabinete entrega nessa configuração?',
      leituras: [
        { rotulo: 'Capacidade Total Combinada', valor: '96 HP' },
        { rotulo: 'Kit Branch Joint Utilizado', valor: 'TODK04UTHP (4 gabinetes)' },
        { rotulo: 'Tipo de Condensadora', valor: 'Ventiladores duplos (linha pesada)' },
      ],
      unidade: 'cavalos',
      respostaCorreta: 24,
      tolerancia: 0.5,
      opcoesRapidas: [16, 24, 32, 48],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Veja como a modularidade permite agrupar gabinetes para atingir capacidades incríveis de até 96 HP',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Na mosca! `96 ÷ 4 = 24` cavalos por gabinete (4 módulos pesados em paralelo pelo kit `TODK04UTHP`) — e se algum precisar de manutenção isolada, a modularidade dá fôlego pra arquitetura inteira!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Divide o teto total de **96 HP** pelos `4` gabinetes iguais do kit `TODK04UTHP`: `96 ÷ 4 = 24` cavalos em cada módulo!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'atingir capacidades incríveis de até 96 HP',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Economizada no "Tê" de Cobre que Quebrou Dois Compressores',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Pegamos uma obra herdada onde o instalador quis economizar comprando "Tê" comum de hidráulica em vez de **Branch Joints** originais pra unir as prumadas de um prédio comercial.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'utilizando juntas em "Y" (Branch Joints) para uma distribuição aerodinâmica perfeita.',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'O choque de fluxo nos ângulos de noventa graus fez um ramal receber excesso de líquido enquanto o outro passava fome e prendia o óleo — ruído de martelamento hidráulico e dois compressores condenados!',
        },
        {
          quem: 'marta',
          emocao: 'ironico',
          texto: 'A economia de algumas centenas de reais nas conexões virou um prejuízo dezenas de vezes maior na troca das máquinas e na quebra do forro.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Como o prédio exige climatização em 100% das salas, o conceito de simultaneidade nunca ajuda a reduzir custos nem consumo de energia.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'projetar para 100% do espaço quando nem tudo é usado ao mesmo tempo, otimizando custos e energia com o conceito de simultaneidade.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Mito! Quando diferentes ambientes têm horários alternados de ocupação, a **simultaneidade** permite atender **100%** dos espaços otimizando o porte das condensadoras e o consumo energético!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'projetar para 100% do espaço quando nem tudo é usado ao mesmo tempo, otimizando custos e energia com o conceito de simultaneidade.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'O Separador de Óleo atua na descarga do compressor para reter o lubrificante e devolvê-lo ao cárter, enquanto o Acumulador atua na sucção impedindo entrada de refrigerante líquido.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'como o Acumulador e o Separador de Óleo funcionam como verdadeiros coletes à prova de balas, evitando a destruição interna por entrada de líquidos e garantindo que o óleo não se perca pela tubulação.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Verdade! Um guarda a porta de entrada contra golpe de líquido (Acumulador) e o outro guarda a porta de saída retendo o óleo (Separador)!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Arquimedes, a Alavanca Modular e os Guardiões Silenciosos',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Arquimedes mostrou que geometria inteligente multiplica força sem desperdício. No VRF, uma curva suave em "Y" no Branch Joint faz o fluido obedecer à física em vez de brigar com o tubo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'E repara na lição de humildade dentro da condensadora: o compressor Inverter leva toda a fama, mas só sobrevive anos a fio graças a dois vasos sem motor nenhum — o Acumulador e o Separador de Óleo.',
        },
      ],
      principio: 'Arquimedes na engenharia VRF: use juntas em Y aerodinâmicas, aplique simultaneidade com critério e respeite os guardiões que protegem o compressor.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está revisando o projeto de um TVR Ultra com múltiplos gabinetes externos e longas linhas até as evaporadoras. Qual conjunto técnico garante confiabilidade mecânica e eficiência térmica?',
      opcoes: [
        {
          id: 'a',
          texto: 'Simultaneidade bem avaliada, derivação exclusiva por juntas em "Y" (Branch Joints), sub-resfriamento via EXV + Trocador de Placa e a dupla Acumulador + Separador de Óleo protegendo o compressor Inverter.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'utilizando juntas em "Y" (Branch Joints) para uma distribuição aerodinâmica perfeita.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Projeto blindado de ponta a ponta! Fluxo limpo fora do gabinete e proteção total dentro dele!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Substituir Branch Joints por conexões "Tê" comuns de hidráulica e remover o Separador de Óleo para reduzir perda de carga.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Receita de desastre! Sem Branch Joints o fluxo desbalanceia, e sem Separador de Óleo o lubrificante foge pra rede deixando o compressor seco!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Desabilitar a modulação do compressor Inverter e operar sempre em rotação fixa com o Acumulador isolado.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Isolar o Acumulador expõe o compressor a golpe de líquido na primeira baixa carga — e travar rotação mata o ganho da simultaneidade!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Explore os 15 slides de engenharia interna e o infográfico de anatomia da Aula 02 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Simultaneidade & Modularidade:** atenda **100%** dos espaços otimizando custos e escale até **96 HP** (até 4 gabinetes) com kits **Branch Joints** (`TODK02/03/04`).',
        '**Zero Gambiarra na Rede:** nunca troque junta em **"Y" (Branch Joint)** por "Tê" comum — a aerodinâmica garante divisão uniforme de fluido e óleo.',
        '**Guardiões sob o Capô:** o **Acumulador** evita golpe de líquido na sucção, o **Separador de Óleo** retém o lubrificante na descarga e **EXV + Trocador de Placa** garantem sub-resfriamento.',
      ],
      proxima: 'Na Aula 03 vamos entrar dentro dos tubos de cobre em visão de raio-X: Válvula de 4 Vias, EXVs, ciclo Verão vs. Inverno e o Tsunami de Refrigerante!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'projetar para 100% do espaço quando nem tudo é usado ao mesmo tempo, otimizando custos e energia com o conceito de simultaneidade.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'atingir capacidades incríveis de até 96 HP, utilizando juntas em "Y" (Branch Joints) para uma distribuição aerodinâmica perfeita.',
        },
      ],
    },
  ],
};

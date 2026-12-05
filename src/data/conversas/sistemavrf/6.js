// src/data/conversas/sistemavrf/6.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 06
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '6',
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
      texto: 'Terça-feira, 7h30. Bancada da oficina. Um refrigerista das antigas acabou de plugar um manifold analógico num TVR Ultra, viu o ponteiro variar suavemente enquanto a máquina modulava e já cravou: "esse compressor tá sem compressão — pode condenar!"',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Segura esse orçamento de compressor novo! Quem tenta ler um VRF olhando só o ponteiro do manifold como se fosse geladeira antiga se engana feio — o **TVR Ultra** precisa ser enxergado como um **corpo completo**, com seu próprio sistema nervoso!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Você aprenderá a visualizar o sistema como um corpo completo, com seu próprio sistema nervoso, e entenderá como a Placa de Circuito Impresso Principal (PCB) toma decisões cruciais.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Vamos além da mecânica bruta: no topo dessa cadeia está o cérebro eletrônico — a **Placa de Circuito Impresso Principal (PCB)** — que analisa os sensores e comanda compressores, ventiladores e válvulas em tempo real!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Vamos além da mecânica e termodinâmica para mergulhar no cérebro eletrônico que comanda toda a operação.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Acompanha a viagem de um único comando: **1. O Pedido** nasce lá no controle remoto da sala e sobe pelos cabos **P, Q, E** até a condensadora (que conversa com irmãs por **H1/H2/E**)!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: '**2. O Processamento**: antes de ligar qualquer motor, a **PCB** consulta a "Família da Visão" (termistores de ambiente, serpentina, descarga/sucção e transdutores de pressão nos conectores **CN**) pra checar se é seguro partir!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: '**3. O Refino e a Ordem**: tudo aprovado, a **PCB** pulsa as portas **CN** das **EXVs**, aciona a válvula de 4 vias (**CN47**), solenoides (**CN40–CN46**) e manda o sinal digital pro **Módulo Inverter** na camada inferior modular o compressor!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Descubra como a comunicação entre a PCB e os componentes como compressores e válvulas garante o funcionamento eficiente e seguro do equipamento.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você abriu o quadro de um TVR Ultra com dois compressores (A e B) onde o Compressor B não parte. Ao olhar o Módulo Inverter dele na camada inferior, o LED 2 vermelho está aceso contínuo e a chave S7 estava virada em "0" igual ao Módulo A. O que isso denuncia?',
      opcoes: [
        {
          id: 'a',
          texto: 'Erro crítico sinalizado no módulo (LED 2 aceso protegendo o compressor) somado a endereçamento incorreto na chave S7 — S7 define se o módulo comanda o Compressor A (posição 0) ou o Compressor B (posição 1)!',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Leitura de especialista! **LED 1 (verde)** aceso contínuo = operação normal (piscando em padrões como 8 ou 9 vezes = proteção); **LED 2 (vermelho)** aceso contínuo = erro grave no módulo Inverter; e **S7** separa Compressor A (`0`) de B (`1`)!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Funcionamento perfeitamente normal, porque LED 2 aceso contínuo significa módulo em economia de energia e S7 não interfere no endereçamento.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Nunca ignore **LED 2** aceso contínuo! Ele é justamente o alerta crítico que protege o compressor contra queima quando ocorre falha grave no Módulo Inverter!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Falta de gás na evaporadora mais distante; basta carregar refrigerante até o LED 2 apagar.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Jogar refrigerante num módulo Inverter em erro crítico e com chave **S7** errada pode destruir o compressor assim que ele tentar partir!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto: 'Caramba! Então quando a carga cai de madrugada e só uma salinha fica ligada, a pressão no manifold varia porque a **PCB** e o **Módulo Inverter** estão modulando juntos — não porque o compressor tá estragado!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'aprovando',
      texto: 'Exato! E além de ajustar a rotação do compressor, a **PCB** modula os motores DC dos ventiladores (Família do Sopro) conforme a pressão do gás e aciona a resistência de cárter pra proteger o óleo antes da partida!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'É igual dirigir caminhão moderno com injeção eletrônica: quem tenta consertar ouvindo só o ronco sem ler o módulo central troca peça boa o dia inteiro!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E pra testar as saídas da **PCB** no multímetro sem chute, olha a tabela de portas **CN** no topo do infográfico: **CN30** (entrada de alimentação), **CN18/CN19** (chaves de pressão/solenoides), **CN40–CN46** (solenoides) e **CN47** (válvula de 4 vias)!',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Bora abrir o infográfico da Aula 06 e seguir o circuito completo da sinapse: do controle remoto até a modulação do Módulo Inverter!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Sistêmica — Da PCB Principal ao Módulo Inverter',
      enunciado: 'Examine o mapa neural do infográfico da Aula 06 e marque a leitura **correta** sobre conexões CN, LEDs do Inverter e fluxo de comando:',
      imagem: '/images/academia/vrf/aula06/infografico.jpg',
      legendaImagem: 'Infográfico Aula 06 — O Cérebro do TVR Ultra: Conexões, Sinal e Diagnóstico',
      pontos: [
        {
          id: 'p1',
          rotulo: 'O pedido sobe por P/Q/E, a PCB consulta sensores (Visão), pulsa EXVs e Válvula 4 Vias (CN47) e comanda o Módulo Inverter (LED 1 verde = status, LED 2 vermelho = erro crítico, S7 = Comp. A/B).',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Neurologia do VRF na ponta dos dedos! Você enxergou o corpo inteiro conectado em uma única sequência lógica!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Você aprenderá a visualizar o sistema como um corpo completo, com seu próprio sistema nervoso, e entenderá como a Placa de Circuito Impresso Principal (PCB) toma decisões cruciais.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'As evaporadoras falam com a condensadora pelas portas H1/H2/E, e o LED 2 vermelho contínuo indica que o compressor atingiu eficiência máxima.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Confira no infográfico: **H1/H2/E** conecta condensadoras entre si, **P/Q/E** conecta as evaporadoras, e **LED 2** contínuo é alerta crítico de falha no módulo Inverter!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'A PCB parte o compressor imediatamente ao receber o pedido do controle remoto, ignorando os sensores de pressão e temperatura até estabilizar.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Antes de liberar a ordem ao Inverter, a **PCB** SEMPRE consulta a Família da Visão (termistores e transdutores) pra garantir que os parâmetros estão seguros!',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Compressor "Sem Compressão" Que Só Estava Obedecendo à PCB',
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Fomos chamados pra dar segunda opinião num prédio onde outro técnico já tinha passado orçamento de compressor novo só porque viu a pressão variar no manifold num dia ameno!',
        },
        {
          quem: 'bia',
          emocao: 'risada',
          texto: 'Acompanhamos o ciclo: só três salas estavam pedindo frio, o **LED 1** verde estava firme e a **PCB** estava modulando as **EXVs** e a frequência do **Inverter** pra economizar energia!',
        },
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Mostramos pro cliente o sistema funcionando perfeitamente, evitamos uma troca milionária inútil e fechamos o contrato anual de manutenção na mesma tarde!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'No TVR Ultra, os compressores, ventiladores e válvulas EXV funcionam de forma puramente mecânica e independente da Placa de Circuito Impresso Principal (PCB).',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! É justamente a comunicação contínua entre a **PCB principal**, os **compressores** e as **válvulas** que garante eficiência, modulação e segurança!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Descubra como a comunicação entre a PCB e os componentes como compressores e válvulas garante o funcionamento eficiente e seguro do equipamento.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'No Módulo Inverter do TVR Ultra, observar os padrões de piscada do LED 1 (verde) e o estado do LED 2 (vermelho) fornece diagnóstico rápido do status do compressor e de falhas críticas no módulo.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Antes de sair condenando o compressor, os LEDs do Módulo Inverter e a chave **S7** entregam metade do diagnóstico em segundos!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Santiago Ramón y Cajal e a Sinapse do Sistema VRF',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O Nobel Santiago Ramón y Cajal descobriu que o sistema nervoso não é uma massa confusa de fios grudados — ele é feito de neurônios individuais trocando sinais exatos em cada sinapse.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando você olha um **TVR Ultra** com esses olhos, o medo da eletrônica desaparece: você enxerga o pedido chegando, o sensor informando, a **PCB** decidindo e o Inverter executando.',
        },
      ],
      principio: 'Ramón y Cajal no painel: nunca julgue o músculo sem ouvir o cérebro — entenda o fluxo Pedido → Visão → PCB → Inverter antes de condenar qualquer peça.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um cliente aciona o controle remoto numa sala do terceiro andar. Qual sequência representa fielmente como o "sistema nervoso" do TVR Ultra transforma esse pedido em climatização segura?',
      opcoes: [
        {
          id: 'a',
          texto: 'O pedido sobe via P/Q/E à PCB principal, que valida sensores de temperatura e pressão (Visão), pulsa as EXVs/Válvula 4 Vias e envia comando digital ao Módulo Inverter para modular a frequência do compressor e dos ventiladores.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'entenderá como a Placa de Circuito Impresso Principal (PCB) toma decisões cruciais. Descubra como a comunicação entre a PCB e os componentes como compressores e válvulas garante o funcionamento eficiente e seguro do equipamento.',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Sequência impecável! Você domina a integração completa entre cérebro eletrônico, sensores, válvulas e módulo de potência!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'O controle remoto liga o compressor diretamente pela linha de força sem passar pela PCB, e os sensores só atuam depois que o compressor desarma.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Jamais! A **PCB principal** valida todos os sensores de segurança antes de autorizar o Módulo Inverter a partir o compressor!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'As válvulas EXV abrem apenas por gravidade e o Módulo Inverter ignora os sinais da PCB rodando sempre em frequência fixa.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Tanto as **EXVs** (pulsos eletrônicos nas portas CN) quanto a frequência do **Módulo Inverter** respondem continuamente às decisões da **PCB**!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Explore os 14 slides completos e o esquema detalhado de portas CN e LEDs da Aula 06 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Corpo Completo:** o pedido sobe por **P/Q/E** (**H1/H2/E** entre externas), a **PCB** checa sensores (Visão) e coordena atuadores antes de partir.',
        '**Portas & Atuadores:** portas **CN** comandam alimentação (**CN30**), chaves (**CN18/CN19**), solenoides (**CN40–CN46**), **Válvula 4 Vias (CN47)** e pulsos finos das **EXVs**.',
        '**Módulo Inverter:** interprete **LED 1** (verde = status/padrões de piscada), **LED 2** (vermelho = erro crítico) e chave **S7** (Compressor A = `0` / B = `1`) antes de condenar o compressor!',
      ],
      proxima: 'Na Aula 07 pegamos a lupa de detetive: vamos dominar as 4 Famílias do Diagrama Elétrico, o Cheat Sheet de códigos e o estudo de caso real do Erro E2!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Você aprenderá a visualizar o sistema como um corpo completo, com seu próprio sistema nervoso, e entenderá como a Placa de Circuito Impresso Principal (PCB) toma decisões cruciais.',
      },
    },
  ],
};

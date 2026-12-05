// src/data/conversas/sistemavrf/5.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 05
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '5',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'padaria-manha',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira fria, 7h10. Balcão da padaria. O telefone do Juninho toca sem parar com cinco salas do mesmo prédio comercial piscando Erro E0 — e o zelador já anunciou pelo viva-voz que "queimou a placa principal da condensadora".',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Guarda a chave de fenda e acalma o zelador, Ju! Segunda-feira fria com **Erro E0** nas evaporadoras não é placa queimada — é o clássico **conflito de modo** de um VRF bomba de calor de dois tubos!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Aprenda como o sistema resolve os famosos "conflitos de modo" (Erro E0) através de prioridades inteligentes',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'A recepcionista chegou com frio e pôs aquecimento; o diretor chegou de terno suando e pôs refrigeração! Como todos dividem o mesmo tubo, quem perde a prioridade trava em **Erro E0** — e a solução mora na **PCB principal**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Exploramos a placa de circuito impresso (PCB) principal, mostrando como a navegação pelos botões físicos e chaves seletoras permite configurar a inteligência do sistema.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Olha a arquitetura do quadro elétrico da condensadora no infográfico: em cima fica a **camada limpa do cérebro** (**PCB principal**, filtro de ruídos e comunicação); embaixo fica a **força bruta** (Inverter, ponte retificadora e reator)!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E nunca deixe a tampa do quadro aberta operando sob o sol: o painel precisa ficar selado pro fluxo de ar correto na camada inferior, senão o módulo superaquece e trava por **Erro PL**!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E pra acabar com briga de controle remoto no escritório ou em casa, a chave **S5** da PCB traz o famoso **"Modo VIP"** — aqui na padaria eu já sou a unidade VIP de fábrica!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'descubra o poder do "Modo VIP"',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um prédio comercial com TVR Ultra sofre toda segunda-feira porque a recepção liga aquecimento e trava a sala da diretoria em **Erro E0**, além de vizinhos reclamarem do ruído noturno da condensadora. Como parametrizar a PCB principal?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Aprenda como o sistema resolve os famosos "conflitos de modo" (Erro E0) através de prioridades inteligentes, descubra o poder do "Modo VIP" e veja como os modos silenciosos automáticos garantem o conforto acústico durante a noite.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Configurar na chave S5 a prioridade de Modo VIP para a sala crítica (ou trava de modo sazonal) e ajustar na chave rotativa ENC5 o modo silencioso automático noturno para conforto acústico.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Automação de alto nível! **S5** acaba com a guerra do controle remoto dando voz de comando à unidade VIP, e **ENC5** doma a rotação noturna pra ninguém reclamar de barulho!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Substituir as placas das evaporadoras que exibem Erro E0 e desligar o ventilador externo no disjuntor toda noite.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Trocar placa boa não resolve conflito lógico de modo — e desligar ventilador externo mata a troca térmica e dispara alta pressão **P1** na hora!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Alterar o endereço da condensadora mestre na chave ENC1 para "2" e deixar a tampa do quadro aberta para ventilar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'A condensadora mestre precisa ser sempre `0` na **ENC1**, e rodar de tampa aberta no sol provoca travamento por superaquecimento (**Erro PL**)!',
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
      texto: 'Grava as quatro chaves de ouro na **PCB principal**: **ENC1** (endereço das externas: `0` Mestre, `1` Escrava 1, `2` Escrava 2), **ENC3 + S12** (contagem exata de internas — divergiu, dá **Erro H7**!), **S5** (prioridade/VIP) e **ENC5** (silencioso)!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E na comunicação **P, Q, E**, use cabo blindado em **Daisy-Chain** (série limpa de uma máquina pra outra) e JAMAIS passe junto com cabos de força no mesmo conduíte — ruído eletromagnético dispara **Erro E2**!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Olha a pegadinha que pega muito instalador na chave rotativa **ENC3**: ela usa sistema hexadecimal (`0` a `9` e depois letras `A` a `F` até 15 unidades)! Se você errar a letra da contagem, a placa trava em **Erro H7**!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Aaah, por isso eu via letras de `A` até `F` na rodinha da placa e não entendia nada! Deixa eu inspecionar a anatomia da PCB e testar minha leitura hexadecimal agora!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da PCB Principal — Chaves ENC1, ENC3/S12, S5 e ENC5',
      enunciado: 'Observe o guia técnico da Aula 05 e selecione a correspondência **correta** das chaves seletoras e regras de comissionamento:',
      imagem: '/images/academia/vrf/aula05/infografico.jpg',
      legendaImagem: 'Infográfico Aula 05 — Anatomia Elétrica e Configuração do TVR Ultra',
      pontos: [
        {
          id: 'p1',
          rotulo: 'ENC1 endereça externas (0 Mestre), ENC3/S12 registra contagem de internas (evitando Erro H7), S5 define prioridade/VIP e ENC5 ajusta o modo silencioso; comunicação P, Q, E em Daisy-Chain.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Mapa dominado! Com essas quatro chaves na ponta da língua você comissiona e parametriza qualquer TVR Ultra sem pânico!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'ENC5 define o endereço da condensadora mestre e passar o cabo P, Q, E no mesmo conduíte de força ajuda a evitar Erro E2.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Invertido! **ENC1** endereça externas, **ENC5** é modo silencioso, e passar **P, Q, E** junto da força gera ruído EMI disparando **Erro E2**!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Deixar a tampa elétrica aberta no sol melhora o resfriamento da camada inferior e elimina o risco de Erro PL.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Olhe o alerta vermelho no topo do infográfico: operar com a tampa aberta sob o sol quebra o túnel de ar e causa travamento por **Erro PL**!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Comissionamento na PCB — Leitura Hexadecimal da Chave ENC3 (Anti-Erro H7)',
      formula: 'Hexadecimal ENC3: 0–9 = 0 a 9 | A=10, B=11, C=12, D=13, E=14, F=15',
      enunciado: 'Para evitar o **Erro H7** (divergência na contagem de evaporadoras), você precisa conferir a chave rotativa hexadecimal **ENC3** (com `S12 = 0`). Quando a seta de **ENC3** aponta para a letra **E**, quantas unidades internas estão cadastradas?',
      leituras: [
        { rotulo: 'Posições 0 a 9 na ENC3', valor: '0 a 9 unidades internas' },
        { rotulo: 'Início das Letras (A, B, C...)', valor: 'A = 10, B = 11, C = 12...' },
        { rotulo: 'Alarme se Contagem Divergir', valor: 'Erro H7 na PCB principal' },
      ],
      unidade: 'unidades',
      respostaCorreta: 14,
      tolerancia: 0.1,
      opcoesRapidas: [10, 12, 14, 15],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `A=10, B=11, C=12, D=13, E=14` (`F=15`)! Quem entende a rodinha hexadecimal **ENC3** nunca fica travado em obra coçando a cabeça com **Erro H7**!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Conta nos dedos a partir de `A = 10`: `A(10), B(11), C(12), D(13), E(14)`! A posição **E** na chave **ENC3** cadastra exatamente **14** unidades internas!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Guerra Civil do Termostato no Escritório de Advocacia',
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Num escritório de advocacia, a recepcionista chegava cedo com frio e ligava o aquecimento. Uma hora depois chegava o sócio-diretor de terno suando e jogava pro frio — resultado: **Erro E0** piscando na sala dele toda semana!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'conflitos de modo" (Erro E0) através de prioridades inteligentes, descubra o poder do "Modo VIP"',
          },
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'E aposto que ninguém lia o controle — achavam que o equipamento novo estava com defeito!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Exato! Subimos na condensadora, configuramos a sala da diretoria em **Modo VIP** pela chave **S5** da **PCB principal** e fizemos um treinamento de cinco minutos com a equipe. Nunca mais abriram chamado!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quando várias evaporadoras exibem Erro E0 por conflito de modo, é obrigatório trocar a placa eletrônica da unidade interna que travou.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! O **Erro E0** de conflito de modo é proteção lógica quando unidades pedem frio e calor juntas — basta alinhar os controles ou configurar prioridade/**Modo VIP** na **PCB principal**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Aprenda como o sistema resolve os famosos "conflitos de modo" (Erro E0) através de prioridades inteligentes, descubra o poder do "Modo VIP"',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'A divergência entre o número de unidades internas configurado nas chaves ENC3/S12 da PCB e o número fisicamente detectado na rede gera Erro H7.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Sempre confira se todas as internas estão energizadas e comunicando e se `ENC3/S12` bate exatamente com o total real da obra!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Elinor Ostrom e a Governança de Um Tubo Compartilhado',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'A economista Elinor Ostrom ganhou o Nobel mostrando que recursos compartilhados só evitam a "tragédia dos comuns" quando existem regras claras e combinadas por todos.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Um VRF de dois tubos é exatamente um bem compartilhado: metade dos chamados de inverno se resolve antes da chave inglesa — configurando **S5**, **Modo VIP** e **ENC5** junto com quem usa o prédio.',
        },
      ],
      principio: 'Elinor Ostrom na automação: defina prioridade clara na PCB, feche o painel pro ar circular certo e explique as regras de modo ao cliente.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está comissionando um TVR Ultra em um hotel que pede prioridade na sala de eventos, silêncio noturno perto dos quartos e rede livre de Erro E2 e Erro H7. Qual checklist na PCB fecha tudo certo?',
      opcoes: [
        {
          id: 'a',
          texto: 'Configurar ENC1 (0 Mestre), ajustar ENC3/S12 para a contagem exata de evaporadoras (sem Erro H7), definir S5 (Modo VIP contra Erro E0), habilitar ENC5 (modo silencioso noturno) e passar P, Q, E blindado em Daisy-Chain longe da força.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'navegação pelos botões físicos e chaves seletoras permite configurar a inteligência do sistema. Aprenda como o sistema resolve os famosos "conflitos de modo" (Erro E0) através de prioridades inteligentes, descubra o poder do "Modo VIP" e veja como os modos silenciosos automáticos garantem o conforto acústico durante a noite.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Comissionamento de livro! Hotel silencioso à noite, sala de eventos sem conflito **E0**, contagem cravada sem **H7** e comunicação imune a **E2**!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Deixar ENC3 em zero, passar o cabo P, Q, E junto com a alimentação trifásica em ligação estrela e manter a tampa aberta no sol.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Você acabou de provocar três falhas de uma vez: **Erro H7** (contagem errada), **Erro E2** (ruído + estrela) e **Erro PL** (tampa aberta)!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Trocar o refrigerante para permitir frio e calor simultâneos na linha de dois tubos sem mexer nas chaves da PCB.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Não existe fluido mágico pra isso — em bomba de calor dois tubos, quem resolve conflito de modo é a lógica configurada na **PCB principal**!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Estude os 12 slides completos da PCB principal, chaves seletoras e modos de prioridade da Aula 05 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Quatro Chaves da PCB:** `ENC1` (Mestre = 0), `ENC3/S12` (contagem hexadecimal anti-**Erro H7**), `S5` (prioridade/**Modo VIP** contra **Erro E0**) e `ENC5` (silencioso noturno).',
        '**Proteção Térmica do Quadro:** camada superior (cérebro limpo) vs. inferior (potência quente) — mantenha o painel fechado para não disparar **Erro PL**.',
        '**Comunicação Blindada:** passe **P, Q, E** em **Daisy-Chain** separado dos cabos de potência para blindar o sistema contra **Erro E2**.',
      ],
      proxima: 'Na Aula 06 vamos enxergar o TVR Ultra como um corpo vivo completo: o fluxo de sinal da PCB Principal até as EXVs e o Módulo Inverter!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Exploramos a placa de circuito impresso (PCB) principal, mostrando como a navegação pelos botões físicos e chaves seletoras permite configurar a inteligência do sistema.',
      },
    },
  ],
};

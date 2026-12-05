// src/data/conversas/manutencao-hvac/m02-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m02-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm02-01',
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
      texto: 'Sexta-feira, 8h10. Casa de máquinas de um prédio comercial. Juninho já saca as mangueiras do manifold na direção da válvula de serviço antes mesmo de abrir a tampa da evaporadora — e Simon segura a mangueira no ar.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Ô gatilho rápido! Nem olhou o filtro, nem ouviu o compressor e já quer espetar o manifold? Isso é igual médico querer operar apendicite antes de medir a febre do paciente!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Ué, Simon, o cliente disse que a máquina tá fraca e tem gelo no evaporador! Na rua o pessoal vê gelo, espeta o manômetro e já joga mais gás!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Aí mora a maior cilada da profissão, Ju! **Gelo uniforme e sólido** na serpentina inteira até a sucção NÃO é falta de gás — é falta de fluxo de ar (filtro entupido, duto amassado ou ventilador fraco)!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Já o **gelo irregular ou em faixas** só nos primeiros centímetros após a expansão (*flash freezing*) aponta pro circuito frigorígeno: subcarga (geralmente depois de perder um terço do gás) ou restrição na TXV/EEV!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Antes de plugar um único instrumento, construa a **História do Sistema** com seus **5 Sentidos**: mancha de óleo grita vazamento, cobre azul-esverdeado revela **corrosão formicária** e cobre preto fosco aponta enxofre!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você entra na casa de máquinas e escuta um martelamento metálico violento vindo da carcaça do compressor (passando de 80 dB), junto com a linha de sucção coberta de gelo sólido. O que está acontecendo e o que fazer agora?',
      opcoes: [
        {
          id: 'a',
          texto: 'É retorno de líquido (liquid slugging): desenergizar imediatamente o compressor antes que o choque hidráulico quebre válvulas, bielas ou espiras do scroll.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Reflexo de cirurgião! Líquido é incompressível: cada pancada acima de 80 dB é uma marretada dentro do scroll ou das bielas. Desliga na hora e investiga a falta de troca térmica no evaporador!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'É só falta de lubrificação momentânea: deixar rodando mais vinte minutos para o ciclo de óleo retornar sozinho.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Em poucos minutos de *liquid slugging*, as válvulas partem e a biela estoura! Esse ruído metálico violento exige desligamento imediato!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'É zumbido normal de contator em 60 Hz: basta apertar os parafusos da carenagem externa pra silenciar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Contator chacoalhando faz zumbido elétrico de 60/120 Hz no quadro; pancada metálica na carcaça com sucção congelada é **golpe de líquido**!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Olha o poder do nariz também, turma: cheiro azedo nos primeiros cinco minutos é a **Síndrome do Cheiro de Meia Suja** (biofilme na evaporadora); cheiro doce é óleo **POE/PVE** vazando; cheiro de ozônio é arco elétrico no painel!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E se sentir cheiro ácido e picante de verniz queimado vindo do compressor, é **burnout**! Trocar o compressor sem lavar o circuito com solvente e botar filtro antiácido na sucção queima o compressor novo em semanas!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'No tato (sempre seguro!), a sucção deve estar fria e suando (DTD típica de conforto em torno de onze graus), a linha de líquido morna (nunca fria nem pelando!) e o dreno frio — dreno quente denuncia sifão seco chupando ar de fora!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Já na acústica dos dutos, aquele zumbido grave e chato no prédio nasce da **Frequência de Passagem das Pás (BPF)** quando coincide com a ressonância dos dutos entre 180 e 355 Hz: `BPF = (RPM × N_pás) ÷ 60`!',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Opa, deixa eu testar essa fórmula da BPF agora! Se o ventilador da UTA girar a mil e duzentas rotações por minuto com doze pás, em qual frequência ele canta?',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Acústica de Dutos — Calculando a Frequência de Passagem das Pás (BPF)',
      formula: 'BPF (Hz) = (RPM × N_pás) ÷ 60',
      enunciado: 'Um ventilador centrífugo opera a **1.200** rotações por minuto com um rotor de **12** pás. Aplicando `BPF = (RPM × N_pás) ÷ 60`, qual é a frequência fundamental do tom puro gerado em **Hz**?',
      leituras: [
        { rotulo: 'Rotação do Ventilador', valor: '1.200 giros/minuto' },
        { rotulo: 'Número de Pás do Rotor', valor: '12 pás' },
        { rotulo: 'Faixa Crítica de Ressonância', valor: '180 a 355 Hz' },
      ],
      unidade: 'Hz',
      respostaCorreta: 240,
      tolerancia: 0,
      opcoesRapidas: [60, 120, 240, 480],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `(1.200 × 12) ÷ 60 =` **240** Hz — bem no coração da faixa de ressonância de dutos (180 a 355 Hz)! Agora você sabe por que o forro do escritório tava vibrando!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Multiplica `1.200 × 12 = 14.400` e divide por `60` segundos: a frequência pura das pás é **240** Hz!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Contator Metralhadora que Quase Soldou o Compressor',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num supermercado, o técnico anterior já queria condenar o compressor porque o quadro parecia uma metralhadora vibrando a 120 Hz toda vez que o termostato fechava.',
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Bastou usar o ouvido e a visão no quadro elétrico: era **chocalho de contator (*contactor chatter*)** causado pela **espira de sombra** quebrada — aquele anelzinho de cobre que segura o campo magnético na passagem por zero da rede!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Um contator novo resolveu em vinte minutos o que ia virar uma troca errada de compressor! Ouvido treinado economiza uma fortuna.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quando toda a serpentina do evaporador e a linha de sucção ficam cobertas por uma camada uniforme e sólida de gelo, a primeira providência deve ser adicionar refrigerante.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito clássico! Congelamento uniforme e sólido é déficit de calor sensível por **baixo fluxo de ar** (filtro, duto ou ventilador). Botar mais gás só agrava o retorno de líquido pro compressor!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em unidades de pressão negativa (draw-through), a ausência de sifão (P-trap) preenchido com água faz o vácuo do ventilador prender o condensado na bandeja e sugar ar contaminado pelo dreno.',
      verdade: true,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Sem o selo hídrico do P-trap, o ventilador suga ar quente de fora pelo dreno, impede a água de descer e faz a bandeja transbordar no forro!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Hipócrates e a Arte Clínica Antes do Bisturi',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Há dois mil e quatrocentos anos, Hipócrates ensinou os médicos a ouvir o paciente, observar a pele, sentir o pulso e só depois intervir — criando a semiologia clínica que salva vidas até hoje.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Na sala de máquinas é a mesma disciplina: seus olhos, ouvidos, nariz e mãos leem a história inteira antes de você soltar uma única gota de gás no manifold. Depois, a sequência **A-P-T-A** prova com números o que os sentidos suspeitaram.',
        },
      ],
      principio: 'Hipócrates na sala de máquinas: observe, escute, cheire e sinta antes de plugar mangueiras — depois valide na ordem A-P-T-A.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Após concluir a vistoria pelos 5 Sentidos, qual é a ordem obrigatória do protocolo sequencial A-P-T-A e qual cenário aponta para Restrição na Linha de Líquido?',
      opcoes: [
        {
          id: 'a',
          texto: 'Ordem Amperagem → Pressões → Temperaturas → Fluxo de Ar; restrição apresenta sucção baixa, superaquecimento alto e subresfriamento alto.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! O entupimento segura o líquido no condensador (subresfriamento alto) e mata o evaporador de fome (sucção baixa e superaquecimento alto)!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ordem Pressões → Fluxo de Ar → Amperagem → Temperaturas; restrição apresenta subresfriamento zero e sucção alta.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Na sequência **A-P-T-A**, **Amperagem** vem primeiro! E subresfriamento zero com sucção baixa é vazamento (subcarga), não restrição!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ordem Temperaturas → Pressões → Amperagem → Fluxo de Ar; restrição apresenta sucção baixa e superaquecimento baixo.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Sucção baixa com superaquecimento baixo é assinatura de **fluxo de ar deficiente** (risco de golpe de líquido) — não restrição na linha de líquido!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as três árvores lógicas de campo — Categorias A (não resfria), B (compressor não liga) e C (desarmes curtos > **450 PSIG** no **R-410A**) — na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Pressão de descarga sobe rapidamente na partida (>450 PSIG no R-410A) e desarma o pressostato de alta pressão.',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Olho & Ouvido Clínico:** gelo uniforme = falta de ar; gelo em faixas = falta de gás/restrição; pancada metálica (> 80 dB) = *liquid slugging* (desligar já!).',
        '**Nariz & Tato:** cheiro de meia suja = biofilme; doce = POE vazando; ácido = *burnout*; linha de líquido fria = restrição; dreno quente = P-trap seco.',
        '**Sequência A-P-T-A:** **Amperagem → Pressões → Temperaturas → Fluxo de Ar** separa falta de ar, vazamento, restrição e compressor sem compressão sem chute.',
      ],
      proxima: 'Sentidos afiados! Na Aula m02-02 vamos abrir o mapa secreto da termodinâmica: Diagrama P-H, Glide do R-454B e a Matriz dos 4 Quadrantes!',
    },
  ],
};

// src/data/bancada/notasDeBancada.js
// Camada Pedagógica "Bancada Prática do Professor Simon"
// Filosofia: Menos teoria acadêmica cansativa, 100% de rigor técnico aplicado direto na ferramenta.
// Estrutura: Fundamentos da Física do Ar-Condicionado -> Prática Imediata de Instalação e Diagnóstico.

export const MANIFESTO_PEDAGOGICO_SIMON = {
  titulo: 'Método Simon de Bancada: Física na Veia ➔ Prática Imediata',
  subtitulo: 'Sem rolagem infinita, sem apostila sonolenta. Clique nos botões do painel como num projeto CAD e veja a física funcionando na ferramenta.',
  citacaoSimon:
    'Eu não gosto de ficar dando horas de teoria abstrata porque o aluno reclama — e com razão! Teoria sem ferramenta na mão dá sono. Aqui a gente entende a física essencial do ar-condicionado (calor, pressão, superaquecimento e elétrica) e já vai direto pra prática instalar, soldar com nitrogênio, puxar vácuo no vacuômetro e medir na bancada.',
  pilares: [
    {
      id: 'fisica-pratica',
      icone: 'Flame',
      titulo: '1. Física Visível no Manifold',
      resumo: 'Não decore fórmula pra prova: enxergue a 1ª e a 2ª Lei da Termodinâmica acontecendo no ponteiro de pressão e no termômetro de tubo.',
    },
    {
      id: 'direto-instalacao',
      icone: 'Wrench',
      titulo: '2. Direto pra Instalação & Bancada',
      resumo: 'Entendeu como o calor se move? Já vamos cortar cobre sem rebarba, flangear no torquímetro, brasar com N₂ e puxar vácuo abaixo de 500 mícrons.',
    },
    {
      id: 'zero-scroll-cad',
      icone: 'Cpu',
      titulo: '3. Painel Técnico Estilo AutoCAD',
      resumo: 'Esqueça rede social onde você rola a tela sem fim. Aqui cada botão abre um componente, uma tabela, um vídeo ou um passo prático direto na sua frente.',
    },
  ],
};

/**
 * Briefings práticos, filosóficos, bem-humorados e sinceros por Curso e Módulo/Trilha.
 * Usados pelo `cadContentParser.js` em conjunto com os 79 roteiros de `src/data/conversas/`
 * para transformar cada bloco de `conteudo_html`, `tabelas_html` e `infobox_campo` em uma
 * experiência viva de oficina sem cortar uma única linha de conteúdo técnico.
 */
export const NOTAS_CURSOS_CAD = {
  'instalacao-hvac': {
    codigoCad: 'CAD-INST-01',
    nomeCurto: 'Instalação HVAC Elite',
    corPrimaria: '#0ea5e9',
    corSecundaria: '#38bdf8',
    filosofiaCurso:
      'Instalar ar-condicionado não é pendurar caixote plástico na parede e soltar "gás no olhômetro". É montar um sistema vascular hermético onde a física trabalha a seu favor por 15 anos sem dar retorno no seu domingo.',
    dicaPraticaInicial:
      'Comece pelas 3 aulas de Física Aplicada (Ciclo, SH/SC e Fluidos) e pule direto para a Bancada de Cobre, Brasagem e Vácuo Profundo na Trilha Prática do Simon!',
    trilhasPraticas: [
      {
        id: 'trilha-1-fisica',
        codigo: 'LAYER 01 · FÍSICA NA VEIA',
        titulo: 'Fundamentos da Física do Ar-Condicionado (Na Prática)',
        descricao: 'O mínimo inegociável da física térmica visto direto no manifold e no termômetro antes de pegar na chave inglesa.',
        cor: '#0ea5e9',
        aulasIds: ['01-01', '01-02', '01-03'],
      },
      {
        id: 'trilha-2-instalacao-cobre-vacuo',
        codigo: 'LAYER 02 · MÃO NA MASSA (FRIGORÍFICO)',
        titulo: 'Prática de Instalação: Cobre, Brasagem N₂, Estanqueidade, Vácuo e Carga',
        descricao: 'Da física direto para a bancada: corte, flangeamento elástico, solda limpa, teste de 4.2 MPa, vácuo em mícrons e carga na balança.',
        cor: '#10b981',
        aulasIds: ['03-01', '03-02', '03-03', '05-04', '06-01', '07-01'],
      },
      {
        id: 'trilha-3-eletrica-sistemas',
        codigo: 'LAYER 03 · ELÉTRICA & MONTAGEM DE SISTEMAS',
        titulo: 'Prática Elétrica, Infraestrutura, Split Inverter, VRF e Câmaras',
        descricao: 'Alimentação dedicada, terminais prensados, comunicação blindada, carga térmica, drenagem e montagem em campo.',
        cor: '#f59e0b',
        aulasIds: ['04-01', '04-02', '04-03', '02-01', '02-02', '02-03', '05-01', '05-02', '05-03'],
      },
      {
        id: 'trilha-4-seguranca-handover',
        codigo: 'LAYER 04 · FERRAMENTAL, SEGURANÇA & HANDOVER',
        titulo: 'Segurança de Campo, Ferramentas de Precisão e Entrega Digital',
        descricao: 'EPIs, NR-10/NR-35, comissionamento digital e assinatura de entrega que blinda sua garantia.',
        cor: '#8b5cf6',
        aulasIds: ['01-04', '07-02', 'apresentacao'],
      },
    ],
  },

  'manutencao-hvac': {
    codigoCad: 'CAD-MANUT-02',
    nomeCurto: 'Manutenção & Diagnóstico',
    corPrimaria: '#10b981',
    corSecundaria: '#34d399',
    filosofiaCurso:
      'Manutenção de elite não é "lavar telinha de filtro" esperando o compressor queimar no verão. É ler os sinais vitais da máquina pela física (P×T, SH, SC, corrente e ΔT) e transformar diagnóstico em contrato recorrente PMOC.',
    dicaPraticaInicial:
      'Vá direto para o Diagnóstico pelos 5 Sentidos, Diagrama P-H na Prática e Elétrica antes de avançar para Trocadores, Circuito Frigorífico e Preditiva!',
    trilhasPraticas: [
      {
        id: 'man-trilha-1-fisica-diag',
        codigo: 'LAYER 01 · FÍSICA DO DIAGNÓSTICO',
        titulo: 'Física Aplicada e Sinais Vitais (5 Sentidos, P×T e Elétrica)',
        descricao: 'Como escutar, medir e cruzar pressão, temperatura, entalpia e grandezas elétricas direto no equipamento.',
        cor: '#10b981',
        aulasIds: ['m02-01', 'm02-02', 'm02-03'],
      },
      {
        id: 'man-trilha-2-circuito-eletrica',
        codigo: 'LAYER 02 · BANCADA FRIGORÍFICA & ELÉTRICA',
        titulo: 'Prática no Circuito Frigorífico, Vazamentos, Carga, Óleo e Comando',
        descricao: 'Caça-vazamentos científico, ajuste fino de carga por SH/SC, acidez de óleo POE e diagnóstico de potência/controle.',
        cor: '#0ea5e9',
        aulasIds: ['m04-01', 'm04-02', 'm04-03', 'm05-01', 'm05-02'],
      },
      {
        id: 'man-trilha-3-preventiva-sistemas',
        codigo: 'LAYER 03 · INTERVENÇÃO EM MÁQUINAS',
        titulo: 'Prática em Serpentinas, Drenagem, Inverter, VRF, Chiller e Câmaras',
        descricao: 'Descontaminação química correta de trocadores, qualidade do ar e protocolos específicos por tecnologia.',
        cor: '#f59e0b',
        aulasIds: ['m03-01', 'm03-02', 'm03-03', 'm03-04', 'm06-01', 'm06-02', 'm06-03', 'm06-04'],
      },
      {
        id: 'man-trilha-4-preditiva-pmoc',
        codigo: 'LAYER 04 · PREDITIVA, PMOC & CONTRATOS B2B',
        titulo: 'Vibração, Termografia, TCO, PMOC Legal e Contratos de Receita Recorrente',
        descricao: 'Como usar engenharia preditiva, laudos técnicos e matemática financeira (TCO 12% vs 88%) para fechar contratos anuais.',
        cor: '#8b5cf6',
        aulasIds: ['m07-01', 'm07-02', 'm07-03', 'm01-01', 'm01-02', 'm01-03', 'm08-01', 'm08-02', 'm08-03', 'apresentacao'],
      },
    ],
  },

  'tvr-pro-co-380v': {
    codigoCad: 'CAD-TVRCO-03',
    nomeCurto: 'TVR Pro CO 380V',
    corPrimaria: '#3b82f6',
    corSecundaria: '#60a5fa',
    filosofiaCurso:
      'Diante de uma condensadora VRF comercial 380V piscando alarme, o trocador de peças entra em pânico. O engenheiro de bancada abre o mapa do fluxo frigorífico, mede a malha RS-485, testa o IPM a frio no multímetro e resolve na raiz.',
    dicaPraticaInicial:
      'Comece pela Anatomia Física & Fluxo Termodinâmico (Parte 2) e vá direto para Field Settings, PCB e Troubleshooting de Códigos de Erro!',
    trilhasPraticas: [
      {
        id: 'co-trilha-1-fisica-fluxo',
        codigo: 'LAYER 01 · ANATOMIA & FÍSICA DO FLUXO',
        titulo: 'Física do Circuito VRF: Componentes, Válvulas EEV/Solenoides e Ciclo',
        descricao: 'Mapeamento físico do chassi, válvulas, sensores e caminho real do fluido e do óleo no TVR Pro CO 380V.',
        cor: '#0ea5e9',
        aulasIds: ['02-01', '02-02', '02-03', '03-01', '03-02'],
      },
      {
        id: 'co-trilha-2-pcb-setup',
        codigo: 'LAYER 02 · BANCADA ELETRÔNICA & SETUP',
        titulo: 'Prática de Configuração (DIP Switches), Main PCB, Inverter e Fiação',
        descricao: 'Endereçamento em campo, leitura de parâmetros em tempo real nos displays DSP1/DSP2, módulo IPM e RS-485.',
        cor: '#10b981',
        aulasIds: ['04-01', '05-01', '05-02', '03-03', '03-04'],
      },
      {
        id: 'co-trilha-3-troubleshooting',
        codigo: 'LAYER 03 · DIAGNÓSTICO DE FALHAS (75+ ERROS)',
        titulo: 'Troubleshooting Prático: Sensores, Pressão, IPM, RS-485 e Contaminação',
        descricao: 'Árvores de decisão rápidas para decifrar códigos de erro, testar sensores e salvar compressores.',
        cor: '#ef4444',
        aulasIds: ['06-01', '06-02', '06-03', '06-04'],
      },
      {
        id: 'co-trilha-4-arquitetura',
        codigo: 'LAYER 04 · CAPACIDADES & NOMENCLATURA',
        titulo: 'Matriz de Capacidades (8HP a 90HP) e Decodificação de Catálogo',
        descricao: 'Referência rápida de modelos, combinações modulares e leitura de etiqueta técnica.',
        cor: '#f59e0b',
        aulasIds: ['01-01', '01-02'],
      },
    ],
  },

  sistemavrf: {
    codigoCad: 'CAD-VRF-04',
    nomeCurto: 'Sistema VRF (TVR Ultra)',
    corPrimaria: '#0284c7',
    corSecundaria: '#38bdf8',
    filosofiaCurso:
      'O sistema VRF é uma orquestra termodinâmica controlada por computador. Quando você entende como o compressor Inverter conversa com as válvulas de expansão e como o óleo volta pra casa, nenhuma obra grande te assusta.',
    dicaPraticaInicial:
      'Clique direto no Coração Termodinâmico (Aulas 02 e 03) e avance para a Placa PCB, Diagramas Elétricos e Diagnóstico de Elite!',
    trilhasPraticas: [
      {
        id: 'vrf-trilha-1-fisica',
        codigo: 'LAYER 01 · FÍSICA & CORAÇÃO TERMODINÂMICO',
        titulo: 'Física do VRF: Simultaneidade, Fluxo de Refrigerante e Retorno de Óleo',
        descricao: 'Abrindo o capô do TVR Ultra: compressor Inverter, separador de óleo, válvula de 4 vias e EEVs na prática.',
        cor: '#0ea5e9',
        aulasIds: [2, 3, 1],
      },
      {
        id: 'vrf-trilha-2-cerebro-pcb',
        codigo: 'LAYER 02 · PLACA PCB & AUTOMAÇÃO NA PRÁTICA',
        titulo: 'Configurando o Cérebro Eletrônico, Proteções (P1/P4/P5) e Modos VIP',
        descricao: 'Domando a placa principal, chaves seletoras, conflito de modo (E0) e malha de controle.',
        cor: '#10b981',
        aulasIds: [4, 5, 6],
      },
      {
        id: 'vrf-trilha-3-detetive',
        codigo: 'LAYER 03 · DETETIVE DE CAMPO & MULTÍMETRO',
        titulo: 'Mapas Elétricos sem Pânico, Comunicação P-Q-E e Testes de Sensores',
        descricao: 'Rastreamento real do Erro E2, famílias de componentes no esquema elétrico e teste de termistores com multímetro.',
        cor: '#f59e0b',
        aulasIds: [7, 8],
      },
    ],
  },

  tvrpro: {
    codigoCad: 'CAD-TVRPRO-05',
    nomeCurto: 'Instalação TVR Pro Inverter',
    corPrimaria: '#2563eb',
    corSecundaria: '#60a5fa',
    filosofiaCurso:
      'Sistemas VRF não morrem de velhice; eles são assassinados na instalação por falta de nitrogênio na solda, refnet torta ou vácuo meia-boca. Este guia é a sua armadura de instalação Zero-Defeitos.',
    dicaPraticaInicial:
      'Veja a Física das Tubulações/Refnets (Aula 03) e caia direto na Brasagem com Nitrogênio, Comissionamento Master, Elétrica P-Q-E e Partida!',
    trilhasPraticas: [
      {
        id: 'tvr-trilha-1-fisica-tubo',
        codigo: 'LAYER 01 · FÍSICA DA ESCALA & TUBULAÇÃO',
        titulo: 'Física Aplicada: Simultaneidade (130%), Gravidade, Sifões e Refnets (±10°)',
        descricao: 'Por que a divisão bifásica nas juntas Y e o arraste de óleo definem a vida útil do sistema.',
        cor: '#0ea5e9',
        aulasIds: [3, 2, 1],
      },
      {
        id: 'tvr-trilha-2-brasagem-vacuo',
        codigo: 'LAYER 02 · INSTALAÇÃO MECÂNICA & COMISSIONAMENTO',
        titulo: 'Prática de Brasagem com N₂ (0.02 MPa), Estanqueidade (4.2 MPa), Vácuo e Carga',
        descricao: 'Execução cirúrgica no maçarico, degraus de pressão com compensação térmica e desidratação profunda.',
        cor: '#10b981',
        aulasIds: [4, 5],
      },
      {
        id: 'tvr-trilha-3-eletrica-startup',
        codigo: 'LAYER 03 · REDE P-Q-E, PLACA MESTRE & START-UP',
        titulo: 'Isolamento EMI (500mm), Daisy Chain, Resistor 120Ω, Aquecimento 12h e Partida',
        descricao: 'Cabeamento blindado, configuração ENC1/ENC3/S12, megômetro e checklist final das 5 Leis.',
        cor: '#f59e0b',
        aulasIds: [6, 7, 8],
      },
    ],
  },
};

const PERFIS_BANCADA_SIMON = [
  {
    id: 'refrigerantes_oleos',
    regex:
      /\b(?:r-?32|r-?454b|r-?410a|r-?22|r-?290|a2l|gwp|zeotrópic|azeotrópic|glide|poe|pve|poli[oó]l\s*éster|polivinil|hidr[oó]lise|higrosc[oó]pic|lubrifica[cç][aã]o|[oó]leo\s+sint[eé]tic|kigali|aim\s*act|inflam[aá]ve)\w*/gi,
    nota: {
      tag: 'QUÍMICA DE FLUIDOS & ÓLEOS',
      falaSimon:
        'Fluido refrigerante moderno e óleo sintético (POE/PVE) não aceitam improviso de oficina antiga! Mistura zeotrópica carregada na fase vapor desbalanceia a fórmula dentro do cilindro e da máquina, e óleo POE destampado bebe umidade do ar mais rápido que esponja seca.',
      filosofia:
        'Quem respeita a química do fluido e do óleo nunca fabrica ácido dentro do compressor que jurou proteger.',
      acaoPratica:
        'Carregue misturas zeotrópicas (R-410A, R-454B) sempre em fase líquida na balança e mantenha óleo/linhas selados contra umidade.',
    },
  },
  {
    id: 'sobreaquecimento_subresfriamento',
    regex:
      /\b(?:sobreaquecimento|superaquecimento|sub-?resfriamento|subarrefecimento|superheat|subcooling|sh|sc|satura[cç][aã]o|bulbo\s+sensor|v[aá]lvula\s+de\s+expans[aã]o|orif[ií]cio\s+fixo|pist[aã]o)\b/gi,
    nota: {
      tag: 'DIAGNÓSTICO DE PRECISÃO (SH & SC)',
      falaSimon:
        'Amador olha só pro ponteiro de pressão e chuta "tá bom de gás". Profissional de elite cruza pressão convertida em temperatura de saturação com o termômetro abraçado no tubo! Superaquecimento protege o compressor de beber líquido; Sub-resfriamento garante coluna cheia antes da válvula.',
      filosofia:
        'Pressão sozinha mente conforme o clima lá fora; Superaquecimento e Sub-resfriamento contam a verdade nua e crua da carga.',
      acaoPratica:
        'Acople o termopar a 15 cm da sucção/líquido, isole com elastômero e cruze T_tubo com T_saturação na régua P-T.',
    },
  },
  {
    id: 'brasagem_nitrogenio',
    regex:
      /\b(?:brasagem|nitrog[eê]nio|purga|[oó]xido\s+c[uú]pric|carepa|flux[oô]metro|scfh|foscoper|solda\s+prata|ma[cç]arico|oxiacetilen|oxida[cç][aã]o\s+interna)\w*/gi,
    nota: {
      tag: 'MAÇARICO & PURGA N₂',
      falaSimon:
        'Soldar cobre sem passar um fiozinho de Nitrogênio por dentro é fabricar "caspa preta" (óxido cúprico) que o óleo POE vai varrer direto pros micro-orifícios da EEV! Economia de nitrogênio na instalação é a multa mais cara da climatização.',
      filosofia:
        'O que você esconde por dentro do cano hoje é o código de erro que vai te acordar no domingo que vem.',
      acaoPratica:
        'Regule o fluxômetro entre 2 e 5 SCFH (0,02 a 0,03 MPa) e mantenha a purga contínua até o cobre esfriar.',
    },
  },
  {
    id: 'vacuo_estanqueidade',
    regex:
      /\b(?:v[aá]cuo|vacu[oô]metro|m[ií]crons|microns|estagna[cç][aã]o|desidrata[cç][aã]o|pressuriza[cç][aã]o|estanqueidade|vazamento|detec[cç][aã]o\s+de\s+vazamento|extrator\s+de\s+n[uú]cleo|schrader|h[eé]lio|corros[aã]o\s+formic[aá]ria)\w*/gi,
    nota: {
      tag: 'FÍSICA DA ESTANQUEIDADE & VÁCUO',
      falaSimon:
        'Vácuo não se mede no relógio analógico nem no relógio de pulso ("deixei 20 minutinhos")! Vácuo é baixar a pressão absoluta até a gota de água ferver a frio dentro do tubo e sair como vapor. E estanqueidade sem compensar temperatura ambiente engana até veterano!',
      filosofia:
        'Bomba ligada faz barulho de trabalho; só o vacuômetro digital em teste de estagnação prova que o sistema está seco e estanque.',
      acaoPratica:
        'Remova os núcleos Schrader com extrator, puxe abaixo de 500 mícrons e valide a estabilidade com a bomba isolada.',
    },
  },
  {
    id: 'cobre_flange_tubulacao',
    regex:
      /\b(?:cobre|escarear|escareador|flange|flangeador|torqu[ií]metro|double\s+wrench|curvador|refnet|deriva[cç][aã]o|tubula[cç][aã]o|sif[aã]o\s+de\s+[oó]leo|desn[ií]vel|bitola\s+de\s+tubo|espessura\s+de\s+parede)\w*/gi,
    nota: {
      tag: 'ARTE NA BANCADA DE COBRE',
      falaSimon:
        'Quer ver se o cara é caprichoso? Olha ele cortando tubo! Se apertar o cortador tudo de uma vez, encrua o cobre e racha o flange. E escarear olhando pro teto é jogar limalha direto no coração do compressor!',
      filosofia:
        'A tubulação de cobre é a artéria coronária do sistema: trate cada flange no regime elástico com torquímetro e alinhamento perfeito.',
      acaoPratica:
        'Escareie com a boca do cano a 90° para o chão, use flangeador excêntrico de embreagem e aplique torque tabelado com duas chaves.',
    },
  },
  {
    id: 'isolamento_dreno',
    regex:
      /\b(?:isolamento\s+t[eé]rmic|elastom[eé]ric|espuma\s+elastom|ponto\s+de\s+orvalho|condensa[cç][aã]o\s+externa|dreno|drenagem|caimento|sif[aã]o\s+de\s+dreno|bomba\s+de\s+condensado|bandeja\s+de\s+condensado|gotejamento)\w*/gi,
    nota: {
      tag: 'ISOLAMENTO & DRENAGEM BLINDADA',
      falaSimon:
        'De que adianta acertar vácuo de 300 mícrons se o isolamento rasgado ou o dreno sem caimento fizer chover dentro do gesso do cliente na primeira semana de verão? Água pingando no forro destrói a reputação mais rápido que compressor travado.',
      filosofia:
        'Conforto invisível também inclui nunca deixar uma gota de água fora da bandeja nem um centímetro de cobre suando no forro.',
      acaoPratica:
        'Isole cada linha individualmente com emendas coladas sem frestas e teste o escoamento do dreno com água antes de fechar o forro.',
    },
  },
  {
    id: 'comunicacao_rs485',
    regex:
      /\b(?:rs-?485|daisy-?chain|ground\s+loop|p-?q-?e|hyperlink|endere[cç]amento|resistor\s+de\s+120|120\s*[ωΩ]|emi|interfer[eê]ncia\s+eletromagn|cabo\s+blindado|shield|rede\s+de\s+comunica[cç][aã]o|e0|e2)\w*/gi,
    nota: {
      tag: 'REDE RS-485 & BLINDAGEM EMI',
      falaSimon:
        'Em VRF, 8 em cada 10 falhas de comunicação não são placa queimada — é topologia em estrela proibida, cabo de dados encostado na força 380V ou malha aterrada nas duas pontas criando ground loop!',
      filosofia:
        'Comunicação serial não aceita "jeitinho de elétrica predial": ou respeita daisy-chain, impedância de ~60 Ω e blindagem em ponto único, ou vira fantasma intermitente.',
      acaoPratica:
        'Confirme topologia daisy-chain, meça ~60 Ω entre P e Q desenergizado e aterre a blindagem apenas na ODU master.',
    },
  },
  {
    id: 'eletronica_pcb_inverter',
    regex:
      /\b(?:pcb|ipm|igbt|retificador|ponte\s+retificadora|barramento\s+dc|dc\s+bus|capacitor|inversor|inverter|dip\s+switch|encoder|enc1|enc2|enc3|s6|s12|field\s+settings|modo\s+diodo|placa\s+principal)\w*/gi,
    nota: {
      tag: 'ELETRÔNICA INVERTER & PCB',
      falaSimon:
        'Trocar placa inverter no chute é rasgar dinheiro do cliente e passar vergonha quando a placa nova queima em 3 segundos! Meça barramento DC abaixo de 36V antes de encostar e faça o teste em modo diodo no retificador e no IPM.',
      filosofia:
        'A placa é quase sempre a vítima, não a culpada: nunca instale eletrônica nova antes de provar que compressor, ventilador e alimentação estão íntegros.',
      acaoPratica:
        'Aguarde o barramento DC cair abaixo de 36 Vcc, teste IPM/retificador em modo diodo e jamais altere ENC2 de fábrica.',
    },
  },
  {
    id: 'eletrica_terminais',
    regex:
      /\b(?:el[eé]tric|terminal\s+el[eé]tric|ilh[oó]s|forquilha|crimp|stranded|fio\s+flex[ií]vel|efeito\s+joule|disjuntor|aterramento|bitola|trif[aá]sic|380\s*v|desequil[ií]brio\s+de\s+tens[aã]o|borne|contatora|meg[oô]metro)\w*/gi,
    nota: {
      tag: 'ELÉTRICA DE POTÊNCIA & CONEXÕES',
      falaSimon:
        'Fio flexível decapado, torcido no dedo e esmagado direto no borne não é conexão — é um aquecedor de efeito Joule esperando pra derreter a borneira no pico do verão! Terminal crimpado custa centavos e salva placas de milhares de reais.',
      filosofia:
        'Elétrica bem-feita é silenciosa, fria no termovisor e previsível no multímetro — qualquer conexão frouxa vira incêndio em câmera lenta.',
      acaoPratica:
        'Use terminais ilhós/forquilha crimpados com alicate adequado, confira torque nos bornes e valide tensão/desequilíbrio entre fases.',
    },
  },
  {
    id: 'codigos_erro_sensores',
    regex:
      /\b(?:c[oó]digo\s+de\s+erro|alarmes?|troubleshoot|termistor|ntc|sensor\s+t\d|resist[eê]ncia\s+[oô]hmica|k[ωΩ]|prote[cç][aã]o\s+de\s+descarga|alta\s+press[aã]o|baixa\s+press[aã]o|diagn[oó]stico\s+de\s+falha)\w*/gi,
    nota: {
      tag: 'DETETIVE DE CÓDIGOS & SENSORES',
      falaSimon:
        'Código de erro piscando no display não é sentença de morte da placa — é o grito de socorro de um sensor salvando o compressor! Antes de condenar componente caro, separe defeito real na física do fluido de mentira do mensageiro (sensor).',
      filosofia:
        'Resetar disjuntor para apagar erro sem investigar a causa é tirar a pilha do alarme de incêndio com a cozinha pegando fogo.',
      acaoPratica:
        'Desconecte o termistor da PCB, meça em kΩ com o multímetro e cruze com a temperatura real do bulbo na tabela NTC.',
    },
  },
  {
    id: 'vrf_arquitetura_controle',
    regex:
      /\b(?:vrf|vrv|tvr|combina[cç][aã]o\s+de\s+m[oó]dulos|simultaneidade|fator\s+de\s+diversidade|mestre|escrav|retorno\s+de\s+[oó]leo|degelo|controle\s+especial|modo\s+vip|prioridade|unidade\s+externa|unidade\s+interna|odu|idu)\w*/gi,
    nota: {
      tag: 'ARQUITETURA & LÓGICA VRF',
      falaSimon:
        'VRF não é "um monte de splitão pendurado no mesmo cano" — é uma orquestra eletrônica de fluxo variável onde cada unidade interna negocia abertura de EEV e retorno de óleo em tempo real com a condensadora mestre.',
      filosofia:
        'No VRF, entender a hierarquia (mestre, escravas, módulos e prioridades) evita mexer na máquina errada quando a rede inteira se protege.',
      acaoPratica:
        'Valide a capacidade total combinada (índice de simultaneidade), os kits de derivação obrigatórios e a lógica mestre/escrava.',
    },
  },
  {
    id: 'icamento_recebimento_layout',
    regex:
      /\b(?:i[cç]amento|recebimento|manuseio|transporte|desembarque|espa[cç]o\s+de\s+servi[cç]o|recircula[cç][aã]o\s+de\s+ar|curto-?circuito\s+de\s+ar|base\s+civil|coxim|antivibra[cç][aã]o|posicionamento)\w*/gi,
    nota: {
      tag: 'LOGÍSTICA, IÇAMENTO & LAYOUT',
      falaSimon:
        'A instalação "Zero-Defeitos" começa antes de abrir a caixa: amassar aleta no içamento, sufocar a descarga da condensadora contra uma parede ou esquecer espaço de manutenção condena a máquina antes do primeiro clique no controle.',
      filosofia:
        'Espaço de serviço e fluxo de ar livre não são luxo estético — são o pulmão do condensador e o seguro de vida da garantia.',
      acaoPratica:
        'Conferir integridade na chegada, usar cintas com proteção nas quinas e respeitar rigorosamente os afastamentos mínimos do manual.',
    },
  },
  {
    id: 'pmoc_legislacao_qai',
    regex:
      /\b(?:pmoc|13\.589|anvisa|re\s*09|re-?09|qualidade\s+do\s+ar|qai|biofilme|fungos|bact[eé]rias|legionella|co2|laudo\s+t[eé]cnico|art|trt|vigil[aâ]ncia\s+sanit[aá]ria|60\.000\s*btu|5\s*tr)\w*/gi,
    nota: {
      tag: 'PMOC, LEGISLAÇÃO & SAÚDE (QAI)',
      falaSimon:
        'PMOC não é pasta bonita pra guardar na gaveta esperando fiscalização — é engenharia de saúde pública com responsabilidade técnica assinada! Acima de 60.000 BTU/h (5 TR) em ambiente de uso público/coletivo é lei federal obrigatória.',
      filosofia:
        'Quem limpa só a telinha e assina papel sem higienizar serpentina e bandeja não protege o cliente nem o próprio registro profissional.',
      acaoPratica:
        'Documente periodicidade, registros de higienização, medições ambientais e mantenha ART/TRT vinculada ao responsável técnico.',
    },
  },
  {
    id: 'tco_negocios_contratos',
    regex:
      /\b(?:tco|custo\s+total|capex|opex|contrato\s+de\s+manuten|s[ií]ndico|margem|or[cç]amento|roi|retorno\s+sobre|gest[aã]o\s+de\s+ativos|proposta\s+comercial|recorr[eê]ncia|faturamento|precifica[cç][aã]o)\w*/gi,
    nota: {
      tag: 'GESTÃO DE ATIVOS, TCO & NEGÓCIO',
      falaSimon:
        'Quando você tenta vender "limpeza de filtro" pro síndico ou pro diretor financeiro, ele te trata como despesa e escolhe o mais barato. Quando você prova no papel que ~88% do custo da máquina está na energia e na operação, você vira consultor estratégico!',
      filosofia:
        'Técnico comum vende hora suada de escada; especialista de bancada vende disponibilidade térmica, economia de kW e blindagem jurídica.',
      acaoPratica:
        'Registre leituras de antes/depois (corrente, ΔT, ΔP) e traduza cada desvio técnico em reais economizados na conta de luz.',
    },
  },
  {
    id: 'preditiva_vibracao_termografia',
    regex:
      /\b(?:vibra[cç][aã]o|fft|espectro|rolamento|termografia|termovisor|infravermelho|emissividade|ultrassom|an[aá]lise\s+de\s+[oó]leo|acidez\s+do\s+[oó]leo|preditiva|desalinhamento|desbalanceamento|isolamento\s+de\s+bobina)\w*/gi,
    nota: {
      tag: 'MANUTENÇÃO PREDITIVA & CONFIABILIDADE',
      falaSimon:
        'Esperar o rolamento roncar ou o compressor travar no feriado é manutenção por susto! Termografia, vibração FFT, ultrassom e teste de acidez do óleo te deixam ouvir o sussurro da falha semanas antes dela virar prejuízo.',
      filosofia:
        'Na preditiva, você não troca peça por calendário nem por desespero — você intervém na janela exata em que a física avisa.',
      acaoPratica:
        'Compare sempre contra a linha de base (baseline) da máquina saudável: tendência crescente vale mais que uma leitura isolada.',
    },
  },
  {
    id: 'fluxo_ar_psicrometria',
    regex:
      /\b(?:psicrometr|cfm|vaz[aã]o\s+de\s+ar|press[aã]o\s+est[aá]tica|duto|anem[oô]metro|serpentina\s+suja|bulbo\s+[uú]mido|umidade\s+relativa|balanceamento\s+de\s+ar|insuflamento|retorno\s+de\s+ar|filtragem)\w*/gi,
    nota: {
      tag: 'FLUXO DE AR & PSICROMETRIA',
      falaSimon:
        'Metade dos "defeitos de gás" em campo na verdade são falta de ar! Filtro entupido, turbina encardida ou duto estrangulado derrubam a troca térmica, congelam a evaporadora e fazem o técnico novato colocar gás onde faltava ar.',
      filosofia:
        'Antes de enfiar a mangueira do manifold na válvula de serviço, garanta que o ar está passando limpo e na vazão certa pela serpentina.',
      acaoPratica:
        'Meça o ΔT entre retorno e insuflamento e confira vazão/pressão estática e limpeza de filtros antes de julgar a carga térmica.',
    },
  },
  {
    id: 'seguranca_nr_epi',
    regex:
      /\b(?:epi|nr-?10|nr-?35|loto|bloqueio\s+e\s+etiquetagem|asfixia|cilindro|risco\s+fatal|choque\s+el[eé]trico|arco\s+el[eé]trico|seguran[cç]a\s+do\s+trabalho|seguran[cç]a\s+ativa|mitiga[cç][aã]o|rds|spark-?proof|rosca\s+reversa|roscas\s+esquerdas|escada|trabalho\s+em\s+altura)\w*/gi,
    nota: {
      tag: 'SEGURANÇA DE CAMPO (LOTO, A2L & EPI)',
      falaSimon:
        'Nenhuma pressa de cliente ou obra atrasada vale um choque em 380V, uma faísca perto de fluido A2L ou uma queda de escada. Profissional de verdade usa ferramenta certificada, trava LOTO e volta pra casa inteiro todo santo dia.',
      filosofia:
        'Coragem técnica não é trabalhar sem proteção — é ter firmeza para parar a obra até a condição estar 100% segura.',
      acaoPratica:
        'Aplique LOTO, teste ausência de tensão, use EPI adequado e ferramentas Spark-Proof certificadas em fluidos A2L.',
    },
  },
  {
    id: 'conformidade_regulatoria',
    regex:
      /\b(?:epa|section\s+608|f-?gas|conformidade\s+regulat[oó]ria|protocolo\s+de\s+montreal|kigali|aim\s*act|recolhimento|recolhedora|ventila[cç][aã]o\s+proibida|ibama|diretivas\s+internacionais|licenciamento)\w*/gi,
    nota: {
      tag: 'CONFORMIDADE AMBIENTAL & RECOLHIMENTO',
      falaSimon:
        'Soltar fluido refrigerante no ar ("dar uma aliviadinha") não é mais só errado — é crime ambiental e atestado de amadorismo na frente de qualquer cliente corporativo! Recolhedora, cilindro próprio e registro de massa abrem as portas dos melhores contratos.',
      filosofia:
        'O técnico de elite cuida da máquina do cliente e da atmosfera que todos nós respiramos com o mesmo rigor.',
      acaoPratica:
        'Recolha 100% do refrigerante em cilindro homologado na balança e registre cada grama recuperada ou carregada no laudo.',
    },
  },
  {
    id: 'comissionamento_startup',
    regex:
      /\b(?:comissionamento|start-?up|handover|entrega\s+t[eé]cnica|aquecimento\s+de\s+c[aá]rter|resist[eê]ncia\s+de\s+c[aá]rter|12\s*h|partida\s+inicial|relat[oó]rio\s+de\s+entrega|checklist\s+final)\w*/gi,
    nota: {
      tag: 'COMISSIONAMENTO & START-UP',
      falaSimon:
        'Ligar o disjuntor e ver sair ventinho gelado não é comissionamento — é torcida organizada! Comissionar é aquecer o cárter pelo tempo do manual, registrar todas as pressões, temperaturas e correntes e entregar laudo assinado.',
      filosofia:
        'A foto da obra pronta vende o próximo cliente, mas o relatório de comissionamento é o que blinda sua garantia pelos próximos anos.',
      acaoPratica:
        'Respeite o pré-aquecimento de cárter, estabilize a máquina em regime e grave todas as medições reais no laudo de entrega.',
    },
  },
  {
    id: 'termodinamica_ciclo',
    regex:
      /\b(?:ciclo\s+de\s+refrigera[cç][aã]o|termodin[aâ]mic|entalpia|diagrama\s+p-?h|calor\s+sens[ií]vel|calor\s+latente|mudan[cç]a\s+de\s+fase|compress[aã]o\s+de\s+vapor|evapora[cç][aã]o|condensa[cç][aã]o)\w*/gi,
    nota: {
      tag: 'FÍSICA NO MANIFOLD',
      falaSimon:
        'Esquece decoreba de faculdade! Quando você encosta a mão na linha de descarga quente lá fora, está sentindo na pele o calor que tirou da sala somado ao trabalho elétrico do compressor. Frio não entra; é o calor que pega o elevador e sai!',
      filosofia:
        'Quem enxerga o fluxo invisível de calor nunca troca peça no escuro — vai direto onde a esponja térmica parou de absorver.',
      acaoPratica:
        'Acompanhe a mudança de estado em cada um dos 4 pilares (compressor, condensador, expansão, evaporador) e meça o salto térmico (ΔT).',
    },
  },
];

/**
 * Gera uma "Tradução Prática & Filosófica de Bancada do Simon" para qualquer seção/bloco
 * técnico de uma aula, pontuando palavras-chave com fronteira semântica (peso 4× no título
 * e 1× no corpo) para evitar falsos positivos e repetição mecânica.
 */
export function gerarNotaBancadaParaNo(tituloNo = '', textoPlano = '', indiceNo = 0, tituloAula = '') {
  const tituloNorm = String(tituloNo || '').toLowerCase();
  const aulaNorm = String(tituloAula || '').toLowerCase();
  const corpoNorm = String(textoPlano || '').toLowerCase();

  let melhorPerfil = null;
  let melhorPontuacao = 0;

  for (const perfil of PERFIS_BANCADA_SIMON) {
    const hitsTitulo = (tituloNorm.match(perfil.regex) || []).length;
    const hitsAula = (aulaNorm.match(perfil.regex) || []).length;
    const hitsCorpo = Math.min(8, (corpoNorm.match(perfil.regex) || []).length);
    const pontuacao = hitsTitulo * 4 + hitsAula * 1.5 + hitsCorpo;

    if (pontuacao > melhorPontuacao) {
      melhorPontuacao = pontuacao;
      melhorPerfil = perfil;
    }
  }

  if (melhorPerfil && melhorPontuacao >= 2) {
    return { ...melhorPerfil.nota, perfilId: melhorPerfil.id };
  }

  // Fallback dinâmico de bancada (4 variações temáticas)
  const tituloCurto = String(tituloNo || 'esta etapa').trim();
  const frasesFallback = [
    {
      tag: 'BANCADA PRÁTICA DO SIMON',
      falaSimon: `Neste bloco de "${tituloCurto}", não leia como livro de história: olhe cada número pensando em qual instrumento da sua maleta vai medir e validar isso na obra.`,
      filosofia:
        'Excelência técnica não é fazer bonito só onde o cliente vê; é fazer perfeito dentro da tubulação onde só a física fiscaliza.',
      acaoPratica:
        'Confira os valores de referência desta seção e transforme cada regra num item verificável antes de liberar a máquina.',
    },
    {
      tag: 'VISÃO SINCERA DE OFICINA',
      falaSimon: `Muita gente pula este ponto de "${tituloCurto}" na correria da obra e depois perde três dias voltando pra apagar incêndio. Dez minutos de precisão aqui economizam dez horas de retrabalho!`,
      filosofia: 'O atalho na instalação é sempre o caminho mais longo até o prejuízo.',
      acaoPratica:
        'Compare os limites de tolerância deste bloco com a condição real encontrada no campo antes de avançar para a próxima etapa.',
    },
    {
      tag: 'MÉTODO ANTES DE FERRAMENTA',
      falaSimon: `Em "${tituloCurto}", a diferença entre técnico caro e técnico barato não é a marca da maleta — é saber exatamente o porquê de cada passo antes de girar a primeira chave.`,
      filosofia: 'Ferramenta na mão de quem não entende a causa só acelera o erro.',
      acaoPratica:
        'Leia o fundamento completo, anote as faixas críticas e use o checklist para garantir execução padronizada.',
    },
    {
      tag: 'PADRÃO ZERO-RETRABALHO',
      falaSimon: `Cada detalhe técnico de "${tituloCurto}" nasceu de alguma máquina que quebrou no passado e ensinou a engenharia na marra. Aprender no manual sai infinitamente mais barato do que aprender no bolso.`,
      filosofia: 'Quem mede e documenta dorme tranquilo; quem chuta vive de retorno em garantia.',
      acaoPratica:
        'Valide os critérios críticos deste bloco em campo e registre os resultados no seu laudo de atendimento.',
    },
  ];

  return {
    ...frasesFallback[Math.abs(Number(indiceNo) || 0) % frasesFallback.length],
    perfilId: 'fallback',
  };
}

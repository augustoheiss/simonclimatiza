// src/data/catalogoCursosMeta.js
// Metadados leves (~4 KB) da Vitrine Editorial da Academia Simon.
// Evita importar estaticamente os ~2,5 MB de conteúdo integral dos 5 cursos no carregamento da vitrine.

export const DEGUSTACAO_GRATIS = {
  cursoId: 'instalacao-hvac',
  rotaUrl: '/academia/treinamento-hvac?aula=01-01&view=aula',
  aulaId: '01-01',
  titulo: 'Aula 01-01 · Frio Não Existe (Ciclo, Entropia e Slugging)',
  duracaoMin: 10,
};

export const CATALOGO_CURSOS_META = [
  {
    id: 'instalacao-hvac',
    certificadoId: 'instalacao-hvac-completo',
    rotaUrl: '/academia/treinamento-hvac',
    codigoCad: 'TRILHA 01 · INSTALAÇÃO',
    nomeCurto: 'Instalação HVAC Elite',
    titulo: 'Treinamento Completo de Instalação HVAC',
    subtitulo: 'Física do ciclo, cobre sem rebarba, brasagem com N₂, vácuo em mícrons e carga na balança.',
    cargaHoraria: '40h',
    totalAulas: 21,
    totalAulasCertificaveis: 20,
    primeiraAulaId: '01-01',
    corPrimaria: '#176788',
    badge: 'Aula 01-01 liberada grátis',
    possuiDegustacao: true,
    fotoCapa: '/images/prova-vacuo-balanca.webp',
    fotoAlt: 'Cilindro de R410A sobre balança digital e manifold conectado em campo',
    bigStat: {
      valor: '< 500 µm',
      rotulo: 'Meta de vácuo desidratante provado em teste de estagnação',
    },
    dorReal: 'Instalar no "olhômetro" e passar o domingo voltando na casa do cliente por vazamento ou placa queimada.',
    promessaPratica: 'Dominar o ciclo no manifold, brasar com nitrogênio limpo e entregar comissionamento auditável.',
    filosofiaCurso:
      'Instalar ar-condicionado não é pendurar caixa na parede. É montar um sistema hermético onde a física trabalha a seu favor por 15 anos.',
    destaques: [
      'Ciclo térmico, Sobreaquecimento e Sub-resfriamento na prática',
      'Corte, escareamento, flange elástico no torquímetro e brasagem com N₂',
      'Estanqueidade, vácuo em mícrons, elétrica limpa e entrega digital',
    ],
  },
  {
    id: 'manutencao-hvac',
    certificadoId: 'manutencao-hvac-completo',
    rotaUrl: '/academia/treinamento-manutencao-hvac',
    codigoCad: 'TRILHA 02 · MANUTENÇÃO & PMOC',
    nomeCurto: 'Manutenção & Diagnóstico',
    titulo: 'Treinamento Avançado de Manutenção & Gestão de Ativos HVAC',
    subtitulo: 'Sinais vitais, diagrama P-H, Split Inverter, VRF, Chiller, PMOC legal e contratos recorrentes.',
    cargaHoraria: '50h',
    totalAulas: 26,
    totalAulasCertificaveis: 25,
    primeiraAulaId: 'm02-01',
    corPrimaria: '#047857',
    badge: 'Mais completo · 26 aulas',
    possuiDegustacao: false,
    fotoCapa: '/images/home-manutencao-01.webp',
    fotoAlt: 'Manutenção preventiva e diagnóstico técnico em sistema comercial de climatização',
    bigStat: {
      valor: '88% OpEx',
      rotulo: 'Do custo em 15–25 anos está na operação — quem prova isso vende contrato PMOC',
    },
    dorReal: 'Brigar por preço lavando filtro e depender de chamado de emergência no pico do verão.',
    promessaPratica: 'Ler sinais vitais com método, diagnosticar Inverter/VRF/Chiller e fechar recorrência com ROI de 545%.',
    filosofiaCurso:
      'Quem só limpa filtro disputa preço. Quem traduz 1,07 mm de sujeira em 21% de perda energética vira consultor indispensável.',
    destaques: [
      'Diagnóstico pelos 5 Sentidos, Matriz SH×SC e testes elétricos IEEE 43',
      'Segurança em placas Inverter (311 Vcc → <10 Vcc) e prevenção de Back-EMF',
      'PMOC (Lei 13.589), termografia, vibração e venda consultiva por TCO',
    ],
  },
  {
    id: 'tvr-pro-co-380v',
    certificadoId: 'tvr-pro-co-380v',
    rotaUrl: '/academia/treinamento-tvr-pro-co',
    codigoCad: 'TRILHA 03 · VRF 380V SERVICE',
    nomeCurto: 'TVR Pro CO 380V',
    titulo: 'TVR Pro CO 380V — Diagnóstico e Service Manual Avançado',
    subtitulo: 'Anatomia VRF até 90HP, Field Settings, Main PCB, módulo IPM e 75+ códigos de erro.',
    cargaHoraria: '40h',
    totalAulas: 16,
    totalAulasCertificaveis: 16,
    primeiraAulaId: '02-01',
    corPrimaria: '#1d4ed8',
    badge: 'Service Manual 380V',
    possuiDegustacao: false,
    fotoCapa: '/images/home-servicos-02.webp',
    fotoAlt: 'Unidades condensadoras VRF comerciais instaladas em cobertura predial',
    bigStat: {
      valor: '75+ erros',
      rotulo: 'Árvores de decisão para E0, E2, E5, xH0, P1, P4, IPM e barramento RS-485',
    },
    dorReal: 'Travar na cobertura diante de uma condensadora 380V piscando alarme e sair condenando placa cara no chute.',
    promessaPratica: 'Ler o display DSP1/DSP2, validar P-Q-E (120 Ω), testar IPM a frio e atacar a causa raiz.',
    filosofiaCurso:
      'Código de erro não é sentença de morte da placa — é o grito de socorro de um sensor salvando o compressor.',
    destaques: [
      'Combinações 8HP a 90HP e kits obrigatórios TODK02/03UTHP',
      'DIP switches, menu da Main PCB e comunicação RS-485 em daisy chain',
      'Troubleshooting real de comunicação, sensores, óleo e contaminação',
    ],
  },
  {
    id: 'sistemavrf',
    certificadoId: 'sistemavrf',
    rotaUrl: '/academia/sistemavrf',
    codigoCad: 'TRILHA 04 · VRF ULTRA',
    nomeCurto: 'Sistema VRF (TVR Ultra)',
    titulo: 'Sistema VRF — Operação, Proteções e Esquemas Elétricos',
    subtitulo: 'Simultaneidade, retorno de óleo, cérebro PCB, proteções P1/P4/P5 e multímetro nos termistores.',
    cargaHoraria: '20h',
    totalAulas: 8,
    totalAulasCertificaveis: 8,
    primeiraAulaId: '2',
    corPrimaria: '#0369a1',
    badge: 'Direto ao ponto · 8 aulas',
    possuiDegustacao: false,
    fotoCapa: '/images/instagram/post-02-DWT3-7tCIrj.jpg',
    fotoAlt: 'Bancada de testes e diagnóstico computadorizado em placa Inverter',
    bigStat: {
      valor: '8 aulas',
      rotulo: 'Do coração termodinâmico do VRF ao rastreamento de erro E2 com multímetro',
    },
    dorReal: 'Ter medo de pegar obra comercial VRF por não dominar placa eletrônica e esquema elétrico.',
    promessaPratica: 'Entender a orquestra entre compressor Inverter, EEVs, separador de óleo e malha de controle.',
    filosofiaCurso:
      'O VRF é uma orquestra termodinâmica. Quando você lê a partitura da PCB, nenhuma obra grande te assusta.',
    destaques: [
      'Fluxo de refrigerante, válvula de 4 vias e retorno de óleo no VRF',
      'Leitura de proteções P1/P4/P5 e conflito de modo E0 sem pânico',
      'Mapas elétricos, rede P-Q-E e curvas de resistência de termistores',
    ],
  },
  {
    id: 'tvrpro',
    certificadoId: 'tvrpro',
    rotaUrl: '/academia/tvrpro',
    codigoCad: 'TRILHA 05 · VRF ZERO-DEFEITOS',
    nomeCurto: 'Instalação TVR Pro Inverter',
    titulo: 'Instalação TVR Pro DC Inverter — Padrão Zero-Defeitos',
    subtitulo: 'Refnets (±10°), brasagem N₂ (0,02 MPa), estanqueidade (4,2 MPa), EMI (500 mm) e start-up.',
    cargaHoraria: '20h',
    totalAulas: 8,
    totalAulasCertificaveis: 8,
    primeiraAulaId: '3',
    corPrimaria: '#b8430a',
    badge: 'Start-up Blindado',
    possuiDegustacao: false,
    fotoCapa: '/images/home-servicos-03.webp',
    fotoAlt: 'Instalação técnica de tubulação frigorífica e infraestrutura comercial',
    bigStat: {
      valor: '4,2 MPa',
      rotulo: 'Protocolo de estanqueidade com compensação térmica e 12h de pré-aquecimento',
    },
    dorReal: 'Instalar um VRF milionário e perder o compressor em 6 meses por refnet torta ou solda oxidada.',
    promessaPratica: 'Executar instalação mecânica, comissionamento e partida obedecendo as 5 leis do zero-defeito.',
    filosofiaCurso:
      'Sistemas VRF não morrem de velhice — são assassinados na instalação por pressa escondida acima do gesso.',
    destaques: [
      'Simultaneidade (130%), gravidade, sifões e inclinação exata de Refnets',
      'Brasagem com purga N₂, degraus de 4,2 MPa e desidratação profunda',
      'Isolamento EMI (500 mm), resistor 120 Ω, megômetro e pré-aquecimento 12h',
    ],
  },
];

export const MAPA_CURSOS_META = new Map(
  CATALOGO_CURSOS_META.flatMap((c) => [
    [c.id, c],
    [c.certificadoId, c],
  ])
);

export function obterMetaCurso(cursoId) {
  return MAPA_CURSOS_META.get(cursoId) || CATALOGO_CURSOS_META[0];
}

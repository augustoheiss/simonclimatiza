// src/data/apostilas/enriquecimentoTVRProCO_p2.js
// Enriquecimento integral no Padrão Simon (detalhado, bem-humorado, sincero, prático,
// didático e filosófico) para as Partes 4, 5 e 6 (7 aulas) do TVR Pro CO 380V.

export const ENRIQUECIMENTO_TVR_CO_P2 = {
  '04-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Chaves DIP e Encoders: Cirurgia de Precisão, Não Roleta Russa!</h2>
<p>Quer ver um jeito garantido de transformar uma instalação mecânica nota 10 num show de códigos de erro esquisitos em 5 segundos? É pegar uma chavinha de fenda sem ler o Service Manual e começar a girar encoders rotativos (<strong>ENC1, ENC2, ENC3, ENC4, ENC5</strong>) ou mexer em chaves <strong>DIP switches (S5, S6, S7, S8, S12, S13)</strong> "pra ver se destrava"!</p>
<p>Cada chave física na Main PCB do <strong>TVR Pro CO 380V</strong> altera o comportamento profundo da máquina: capacidade nominal do chassi, hierarquia Mestre/Escrava, quantidade de evaporadoras na rede, limpeza de endereços da memória e curva acústica noturna. Um único clique errado — especialmente no sagrado <strong>ENC2 (capacidade configurada de fábrica!)</strong> — faz a placa rodar um compressor de 16HP como se fosse de 30HP (ou vice-versa), provocando sobrecorrente, febre na descarga e quebra prematura!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Fotografe a Placa Antes de Tocar em Qualquer Chave!</h4>
  <p>Regra de ouro absoluta: antes de mexer num único DIP switch ou girar um único encoder, tire uma <strong>foto nítida em close da área superior direita da Main PCB</strong>! Assim você sempre tem o "ponto de retorno" exato caso precise auditar ou desfazer um ajuste. E lembre-se: muitas alterações de DIP/encoder só entram em vigor após desligar e religar a alimentação elétrica!</p>
</div>`,
    notasPorBloco: {
      'Localização dos Switches e Encoders na Placa Principal': `
<p><strong>Cuidado ergonômico e elétrico ao acessar a placa:</strong> os switches e encoders ficam concentrados no quadrante superior direito da placa principal (bem próximos de outros circuitos energizados da caixa de controle). Use sempre <strong>chave de ajuste isolada (plástica ou com haste 100% isolada)</strong> e jamais enfie chave metálica comprida com o painel energizado — um escorregão de 3 milímetros fecha curto na PCB inteira!</p>`,
      'DIP Switches — Configuração Completa': `
<p><strong>Disciplina com switches reservados e limpeza de endereços:</strong> os switches marcados como reservados (como <strong>S5, S6-1, S7, S8-1 e S8-3</strong>) existem para testes internos de fábrica ou plataformas derivadas — tocar neles no campo é pedir comportamento imprevisível. Já o <strong>S6-2 (Clear indoor unit addresses)</strong> é a sua ferramenta cirúrgica quando uma obra muda evaporadoras de lugar ou apresenta endereços duplicados: lembre-se sempre de retornar a chave para a posição padrão (<strong>OFF</strong>) após concluir o reset de endereços, para a placa não apagar a rede toda vez que faltar energia!</p>`,
      'Encoders Rotativos — Configuração Completa': `
<p><strong>A regra inviolável do ENC2 vs. os encoders de campo:</strong> enquanto <strong>ENC1</strong> (endereço ODU Mestre/Escrava) e <strong>ENC3</strong> (combinado com S12 para contagem de IDUs) fazem parte obrigatória do seu comissionamento em campo, o <strong>ENC2 (Capacidade)</strong> vem gravado na fábrica para o chassi físico daquela condensadora — <strong>nunca altere ENC2 em campo</strong>, a menos que você esteja instalando uma placa principal virgem de reposição seguindo rigorosamente a tabela de capacidade do modelo na etiqueta!</p>`,
      'ENC5 — Modo Silencioso (14 Configurações)': `
<p><strong>O trade-off honesto do ENC5 (incluindo quando usar ENC5 = 4 — No Silent Mode):</strong> o encoder <strong>ENC5</strong> entrega 14 combinações entre modo silencioso noturno automático (baseado na queda térmica após o pico do dia), modo silencioso permanente e operação plena 24h (<code>ENC5 = 4</code>). Use <code>ENC5 = 4</code> sem hesitar em áreas técnicas isoladas, shoppings, hospitais com casa de máquinas dedicada ou ambientes de carga noturna crítica (salas de servidores) onde a prioridade absoluta é máxima rejeição de calor 24h. Já em residências e hotéis com quartos próximos à cobertura, prefira o modo noturno automático para garantir sono silencioso sem matar a capacidade sob o sol das 14h!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Placa de Reposição Que Chegou "Muda" Porque Ninguém Copiou os Encoders</h4>
  <p>É o erro mais frequente na troca de Main PCB: o técnico tira a placa antiga, coloca a placa nova zero-quilômetro da caixa, liga o disjuntor e estranha porque o sistema dispara erro de capacidade ou de contagem de unidades. Placa nova de fábrica vem com <strong>todos os encoders e DIP switches na posição padrão neutra!</strong> Antes de remover a placa velha, fotografe e transfira meticulosamente cada posição de DIP e encoder (incluindo o ENC2 correspondente à etiqueta da máquina!).</p>
</div>
<ol>
  <li>Fotografe toda a região de DIP switches e encoders antes de tocar em qualquer chave.</li>
  <li>Jamais mexa em switches reservados (S5, S6-1, S7, S8-1, S8-3) nem altere <strong>ENC2</strong> em máquina original.</li>
  <li>Valide sempre <strong>ENC1</strong> (Mestre/Escravas), <strong>S12 + ENC3</strong> (contagem exata de IDUs) e <strong>ENC5</strong> (perfil acústico real do local) no laudo de entrega.</li>
</ol>
<blockquote>“Configurar chaves por palpite transforma engenharia de precisão em roleta russa — um único clique no encoder errado invalida toda a mecânica.”</blockquote>`,
  },

  '05-01': {
    abertura: `
<h2>Guia de Bancada do Simon — A Main PCB é o Painel de Avião da Sua Condensadora</h2>
<p>Imagine dirigir um caminhão de 30 toneladas sem velocímetro, sem marcador de temperatura do motor e sem luz de óleo, tentando adivinhar tudo "no barulhinho do motor". Absurdo, né? Mas é exatamente isso que faz o técnico que abre uma condensadora <strong>TVR Pro CO 380V</strong> e ignora o <strong>Menu de Diagnóstico (System Check) da Main PCB</strong>!</p>
<p>Aqueles botões pequenininhos na placa principal e o display de segmentos escondem mais de <strong>40 parâmetros em tempo real</strong>: frequência exata dos compressores, temperaturas de todos os termistores (T3, T4, T7C1, T7C2), pressão alta, abertura em steps da EXVA, rotação dos ventiladores, corrente e contagem de IDUs. Quem domina esse menu enxerga em 60 segundos o que o palpite não adivinha em um dia inteiro!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Antes de Acoplar Mangueira, Pergunte Para a Placa!</h4>
  <p>Muitas vezes nem precisa sujar a mão soltando tampa de válvula antes de fazer a primeira triagem: o <strong>System Check</strong> já mostra a temperatura de descarga, a leitura dos sensores, quantas evaporadoras estão realmente em Thermo ON e o último código de erro gravado na memória. Depois você confirma tudo com seus instrumentos físicos — cruzando o "exame digital" com a realidade física!</p>
</div>`,
    notasPorBloco: {
      'Layout da Caixa de Controle': `
<p><strong>Segurança e organização dentro da caixa metálica:</strong> repare como a caixa de controle separa fisicamente o lado de alta potência (bornes 380V, ponte retificadora, capacitores, módulos Inverter e Fan) do lado de lógica (Main PCB e conectores CN). Ao trabalhar com o menu da Main PCB energizada para leitura de System Check, use luva isolante adequada, zero anéis/pulseiras/relógios metálicos e jamais apoie a mão livre na chapa perto dos terminais de potência!</p>`,
      'Portas da Placa Principal — 24 Portas (CN)': `
<p><strong>Como não se perder nas 24 portas CN:</strong> você não precisa decorar o número de cada CN! Agrupe as portas mentalmente em 4 blocos: <strong>Alimentação & Comunicação</strong> (P-Q-E / H1-H2-E / link com placas Inverter e Fan), <strong>Sensores Analógicos</strong> (termistores NTC e transdutores de pressão), <strong>Válvulas e Solenoides</strong> (EXVA, SV2, SV4, SV5, SV6, SV7) e <strong>Proteções Digitais</strong> (pressostatos H-PRO / L-PRO). Com essa divisão mental + o diagrama da tampa, você encontra qualquer pino em 10 segundos!</p>`,
      'Botões de Operação da Main PCB': `
<p><strong>Toque firme, nunca forçado:</strong> os microbotões táteis da Main PCB (como UP, DOWN, MENU, OK / SW3–SW6) são delicados. Pressione sempre com a ponta de uma ferramenta isolada não-cortante (ou dedo protegido com segurança longe das áreas de alta tensão) sem esmagar o botão contra a placa. E ao sair do menu de diagnóstico, confirme sempre que o display voltou à exibição normal de operação!</p>`,
      'System Check — 40+ Parâmetros em Tempo Real': `
<p><strong>O ouro do System Check para laudos profissionais:</strong> em cada comissionamento ou manutenção preventiva contratual, anote pelo menos os <strong>8 sinais vitais do System Check</strong> no seu relatório: frequência dos compressores (Hz), corrente real, pressão de descarga, temperatura de descarga (T7C1/T7C2), temperatura da serpentina externa (T3), temperatura ambiente externa (T4), abertura da EXVA (steps) e temperatura do dissipador Inverter (Tf). Esse retrato numérico vira sua <strong>linha de base (baseline)</strong> — seis meses depois, você detecta qualquer desgaste antes mesmo de o primeiro alarme piscar!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Mistério" Resolvido em Dois Minutos Pelo System Check</h4>
  <p>Um cliente reclamava de queda de rendimento no andar inteiro. Em vez de sair jogando gás no chute, abrimos o System Check da Main PCB e vimos na hora: T3 (serpentina externa) marcava 62 °C com T4 (ar externo) a 29 °C, enquanto o compressor estava limitado em frequência! Em dois minutos sabíamos que era condensação sufocada (serpentina suja/recirculação), e não falta de refrigerante.</p>
</div>
<ol>
  <li>Consulte o <strong>System Check</strong> antes de tirar conclusões apressadas sobre carga térmica ou troca de componentes.</li>
  <li>Cruze sempre as leituras digitais da PCB com seus instrumentos físicos calibrados (termopar, manifold e alicate amperímetro) para detectar sensores "mentirosos".</li>
  <li>Registre os parâmetros-chave do System Check em todo relatório de comissionamento e preventiva.</li>
</ol>
<blockquote>“Quem olha para os instrumentos reais enxerga em segundos o que o palpite não adivinha em horas — o diagnóstico nasce da leitura, não da aposta.”</blockquote>`,
  },

  '05-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Alta Potência 380V e Barramento DC: Respeito Total ou Acidente Grave</h2>
<p>Aqui na Parte 5.2 entramos no território mais respeitado — e onde o descuido custa mais caro — de todo o <strong>TVR Pro CO 380V</strong>: o <strong>Módulo Inversor do Compressor</strong>, o <strong>Módulo Fan (Ventiladores DC)</strong> e os <strong>Diagramas de Fiação de Potência e Comunicação</strong>.</p>
<p>Vamos falar com 100% de sinceridade de bancada: eletricidade armazenada num banco de capacitores de barramento DC (~540V DC numa rede 380V retificada!) <strong>não faz barulho, não cheira a queimado e não acende faísca avisando que está viva</strong>. Desligar o disjuntor geral e meter a mão imediatamente no módulo Inverter é apostar a própria vida — e a integridade da placa — contra as leis da física! Respeite o tempo de descarga e <strong>prove no multímetro</strong> antes de encostar em qualquer terminal!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Trocar Módulo Inverter Sem Testar Compressor é Jogar Dinheiro no Fogo</h4>
  <p>Um compressor com bobina em curto para a carcaça ou com estator comprometido queima o módulo Inverter novo em <strong>menos de 1 segundo</strong> após você subir o disjuntor! Jamais instale um Inverter Module ou Fan Module novo sem antes testar isolação (megômetro), equilíbrio ôhmico das bobinas (U-V-W) e integridade da ponte retificadora e da alimentação trifásica!</p>
</div>`,
    notasPorBloco: {
      'Módulo Inverter do Compressor': `
<p><strong>Entendendo o trabalho pesado dentro do Módulo Inverter:</strong> a rede trifásica 380V AC entra → passa pelos filtros de ruído (EMI) e reatores → é retificada para tensão contínua alta no <strong>barramento DC (~530–540V DC)</strong> → e o circuito <strong>IPM (Intelligent Power Module com 6 IGBTs)</strong> chaveia essa tensão em pulsos PWM de alta frequência nas saídas <strong>U, V, W</strong> para gerar a velocidade exata que a Main PCB pediu. Por isso o dissipador de alumínio traseiro e a pasta térmica uniforme são tão críticos: sem transferir calor pro ar do gabinete, os IGBTs fritam em segundos!</p>`,
      'LEDs do Módulo Inverter': `
<p><strong>Os LEDs são o "código Morse" da potência:</strong> antes de desconectar um único chicote, observe os LEDs de status no Módulo Inverter e no Fan Module através da janela/painel com segurança! LED completamente apagado com 380V chegando na entrada aponta para falha na alimentação/retificação/fusível ou circuito de fonte chaveada; LED piscando em padrão de falha confirma que a placa está viva e tentando te contar um subcódigo específico (como sobrecorrente, sub/sobretensão DC ou falha de comunicação com a Main PCB)!</p>`,
      'Módulo Fan': `
<p><strong>A pegadinha clássica do Motor de Ventilador DC (Brushless):</strong> nunca gire a hélice do ventilador na mão com velocidade forte enquanto o motor estiver plugado no Fan Module com o sistema desligado! Um motor DC de ímãs permanentes girado rápido na mão vira um <strong>gerador elétrico</strong> e manda tensão reversa para dentro dos transistores do Fan Module! E sempre teste se o eixo gira macio sem rolamento travado: rolamento duro dispara sobrecorrente no Fan Module e queima a placa de ventilador.</p>`,
      'Diagramas de Fiação': `
<p><strong>Conferência de ouro nas fiações de campo:</strong> toda obra 380V exige atenção rigorosa a quatro pontos vitais nos diagramas de fiação: (1) <strong>aterramento real dedicado</strong> (sem terra firme, o filtro EMI da placa Inverter dá choque de fuga na carcaça e gera erro de comunicação!); (2) <strong>equilíbrio entre fases L1, L2, L3</strong> (desequilíbrio &gt; 2% superaquece retificador e dispara erro de tensão!); (3) <strong>terminais crimpados bem apertados</strong> nos bornes de potência; e (4) <strong>separação física rigorosa</strong> entre força 380V e comunicação P-Q-E / H1-H2-E!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Pasta Térmica Esquecida Que Fritou Um Módulo Novo em Dois Dias</h4>
  <p>Num atendimento de urgência, trocaram um Módulo Inverter defeituoso às pressas, reaproveitando restos secos de pasta térmica velha e deixando um parafuso do dissipador meio frouxo. A máquina rodou perfeitamente à noite — no primeiro dia quente às 13h, o dissipador perdeu contato térmico, a temperatura disparou além de 79 °C (PL → C7) e o módulo novo entrou em colapso. Superfície limpa com álcool isopropílico + camada fina e uniforme de pasta térmica nova + aperto cruzado nos parafusos é regra inegociável!</p>
</div>
<ol>
  <li>Desenergize, aguarde descarga completa e <strong>confirme tensão segura no multímetro</strong> no barramento DC antes de tocar em qualquer módulo.</li>
  <li>Meça sempre a alimentação trifásica 380V (L1-L2, L2-L3, L3-L1) e o aterramento antes de atribuir defeito ao Inverter ou Fan Module.</li>
  <li>Antes de instalar módulo novo, teste bobinas U-V-W e isolação à terra do compressor e do motor de ventilador, e aplique pasta térmica nova com limpeza rigorosa do dissipador.</li>
</ol>
<blockquote>“Eletricidade armazenada não faz barulho nem brilha — quem confia só no disjuntor desligado aposta a própria vida contra a física dos capacitores.”</blockquote>`,
  },

  '06-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Decifrando o Idioma de Socorro da Máquina Sem Pânico</h2>
<p>Bem-vindo à <strong>Parte 6 — O Coração do Diagnóstico Avançado do TVR Pro CO 380V</strong>! Quando um cliente liga dizendo <em>"o display tá piscando E2"</em> ou <em>"apareceu xH4"</em>, o amador entra em pânico e começa a pensar no preço das peças. O especialista abre um sorriso calmo, porque sabe que <strong>código de erro não é maldição — é a máquina te entregando uma pista direta de onde começar a investigação!</strong></p>
<p>Neste primeiro capítulo do troubleshooting, você aprende a ler a <strong>notação dos códigos</strong> (incluindo o prefixo <code>x</code> que te diz exatamente <em>qual</em> compressor ou placa está reclamando!), separa os mais de 75 códigos em <strong>4 categorias cristalinas</strong> e domina o roteiro exato de campo para os campeões de chamado: <strong>E0, E2, E4 e E5</strong>.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Prefixo "x" Te Economiza Meia Hora de Desmontagem</h4>
  <p>Quando o manual escreve <code>xH4</code> ou <code>xP9</code>, o <code>x</code> não é decoração: ele aparece no display como <code>1</code> ou <code>2</code> (ou letra do sistema) apontando exatamente qual módulo/compressor/ventilador disparou! Ler o prefixo com calma evita abrir e testar o compressor nº 1 quando quem pediu socorro foi o nº 2!</p>
</div>`,
    notasPorBloco: {
      'Categoria 1 — Erros de Comunicação': `
<p><strong>Leitura prática da Categoria 1 (E0, E2, H0, etc.):</strong> em 80% dos casos de comunicação, o defeito <strong>NÃO está na placa principal</strong> — está na fiação de campo (cabo partido no forro, emenda oxidada, polaridade P/Q invertida, disjuntor desligado de uma IDU, falta do resistor de 120 Ω, cabo de dados encostado em 380V ou aterramento duplo gerando <em>ground loop</em>). Sempre audite a infraestrutura física antes de sacar uma placa do gabinete!</p>`,
      'Categoria 2 — Erros de Sensor e Alimentação': `
<p><strong>Leitura prática da Categoria 2 (E4, E5, E7, etc.):</strong> erros de sensor e alimentação são os mais rápidos — e mais satisfatórios — de provar cientificamente. Com um único multímetro você mede a tensão trifásica de entrada nos bornes (descartando ou confirmando anomalia de fase/rede no E5) e desconecta o termistor suspeito para conferir sua resistência em kΩ contra a tabela do manual (descartando ou confirmando sensor aberto, em curto ou fora de curva no E4/E7)!</p>`,
      'Categoria 3 — Erros de Módulo Inverter e Potência': `
<p><strong>Leitura prática da Categoria 3 (xH4, PL, C7, xF1, xL*):</strong> aqui a regra nº 1 é <strong>nunca trocar placa no escuro</strong>! Erros de potência quase sempre têm uma causa externa empurrando o módulo além do limite: queda/oscilação na rede 380V, desequilíbrio de fases, dissipador sujo/superaquecido, falta de fluxo de ar na caixa elétrica ou sobrecarga mecânica/elétrica do compressor. Investigue a causa raiz antes de comprar eletrônico caro!</p>`,
      'Categoria 4 — Proteções de Pressão e Temperatura': `
<p><strong>Leitura prática da Categoria 4 (P1, P2, P4, P5, H5, H6):</strong> esta categoria é <strong>pura termodinâmica gritando por socorro!</strong> Alta pressão (P1) = calor não sai do condensador; baixa pressão (P2/H5) = falta massa/vazamento ou bloqueio; descarga alta (P4/H6) = compressor com febre por superaquecimento elevado, carga baixa ou condensação deficiente. Manifold + termopar de contato + conferência de ventilação resolvem quase 100% desta categoria!</p>`,
      'Troubleshooting E4 — Sensor T3/T4': `
<p><strong>Roteiro relâmpago de campo para E4 (T3 condensador / T4 ambiente externo):</strong> (1) Desenergize e inspecione visualmente o plugue na PCB (oxidação por maresia ou mau encaixe é super comum!); (2) Cheque se o cabo do sensor não foi mastigado por roedor ou esmagado pela tampa metálica; (3) Desplugue o sensor da PCB e meça em kΩ comparando com a temperatura real medida no termômetro digital. Leitura OL (aberto) ou ~0 Ω (curto) = sensor condenado; leitura perfeita na curva = teste o conector e o circuito de entrada na Main PCB!</p>`,
      'Troubleshooting E5 — Tensão Anormal': `
<p><strong>Roteiro relâmpago de campo para E5 (Tensão anormal de alimentação):</strong> antes de abrir a caixa eletrônica, pegue o multímetro em AC e meça entre <strong>L1-L2, L2-L3 e L3-L1</strong> com a máquina em standby e (se possível) no momento de tentativa de partida! Em obras comerciais com gerador ou ponta de linha da concessionária, a tensão cai bruscamente quando cargas pesadas (elevadores, bombas) ligam — e a condensadora aciona E5 justamente para não fritar o banco de capacitores e o IPM!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Defeito de Placa" E5 Que Era Um Disjuntor Frouxo no Quadro Geral</h4>
  <p>Numa fábrica, o TVR Pro CO parava com erro E5 toda vez que o compressor tentava acelerar acima de 50 Hz. Medindo a tensão na entrada em standby dava 380V perfeitinhos! Só quando monitoramos a tensão <em>sob carga</em> (na rampa de partida) descobrimos que uma das fases despencava para 315V por causa de um borne oxidado e frouxo no disjuntor do quadro geral da laje. Reapertar e refazer o terminal resolveu o "mistério" em 15 minutos!</p>
</div>
<ol>
  <li>Anote o código completo (incluindo prefixos como <code>1</code>/<code>2</code> ou subcódigos) antes de desligar qualquer disjuntor!</li>
  <li>Enquadre o código numa das <strong>4 Categorias</strong> (Comunicação, Sensor/Energia, Inverter/Potência ou Pressão/Temperatura).</li>
  <li>Siga o fluxograma medindo grandezas reais (Ω, V AC, V DC, MPa, °C) — nunca troque componente sem prova objetiva!</li>
</ol>
<blockquote>“Código de erro não é sentença de morte da eletrônica — é o único idioma que a máquina tem para pedir ajuda antes de quebrar.”</blockquote>`,
  },

  '06-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Do Código no Display Até a Ponta de Prova do Multímetro</h2>
<p>Agora o nível sobe para o diagnóstico cirúrgico que separa o técnico de manutenção básica do <strong>especialista sênior de VRF</strong>. Aqui encaramos códigos que costumam fazer muita gente suar frio e chutar troca de placa inteira: <strong>E5</strong> (detalhado), <strong>E7</strong> (sensores de descarga dos compressores), <strong>E8</strong> (conflito de endereço ODU), <strong>xE9</strong> (incompatibilidade de EEPROM), <strong>xF1</strong> (barramento DC fora de faixa), <strong>xF6</strong> (EXV), <strong>xH0</strong> (comunicação interna Main Chip ↔ Inverter Driver), <strong>H2/H3</strong> (contagem de Slaves alterada) e o temido <strong>xH4</strong> (proteção crítica do Módulo Inverter).</p>
<p>Repare como cada um desses códigos parece assustador no papel — mas quando você entende a causa física e elétrica exata por trás de cada sigla, o diagnóstico vira uma sequência lógica simples, limpa e replicável!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Erro Mais Caro do Campo é Confundir xH0 Com Placa Principal Queimada</h4>
  <p>O código <strong>xH0</strong> diz que o microcontrolador principal perdeu a conversa interna com o driver do Inverter. Antes de condenar a Main PCB, verifique a coisa mais simples da face da terra: <strong>o módulo Inverter está sequer recebendo alimentação DC/AC, ou o cabo de comunicação interno entre Main PCB e Inverter soltou/oxidou?</strong> Se o módulo Inverter apagou por um fusível aberto ou ponte retificadora em curto, é óbvio que ele não vai responder à Main PCB!</p>
</div>`,
    notasPorBloco: {
      'Troubleshooting E7 — Sensor Temp. Compressor (T7C1/T7C2)': `
<p><strong>Cuidado crítico em campo com E7:</strong> os sensores <strong>T7C1 e T7C2</strong> ficam abraçados no ponto mais quente e vibrante de toda a máquina — o tubo de descarga logo acima dos compressores! Com o passar dos anos, a vibração e o calor acima de 100 °C ressecam o isolamento do rabicho e podem partir o fio ou soltar a presilha de contato. Desplugue da placa, meça em kΩ com multímetro contra a tabela NTC de descarga (atenção: sensores de descarga geralmente têm curva NTC diferente dos sensores de ambiente/serpentina — confira a tabela correta do manual!) e garanta fixação firme com pasta térmica/presilha ao remontar!</p>`,
      'Troubleshooting E8 — Endereço da ODU': `
<p><strong>Resolvendo E8 em 2 minutos:</strong> o código <strong>E8</strong> significa que a placa detectou um endereço inválido ou duplicado no encoder <strong>ENC1</strong> (por exemplo, dois módulos configurados juntos como <code>0</code> = Mestre, ou um número fora da faixa permitida 0/1/2!). Desenergize todos os módulos externos, confira fisicamente o <strong>ENC1</strong> de cada gabinete (apenas UM pode ser <code>0</code>; os demais devem ser <code>1</code> e <code>2</code> sequenciais sem pular número) e reenergize o conjunto!</p>`,
      'Troubleshooting xE9 — EEPROM Mismatch': `
<p><strong>O que realmente significa xE9:</strong> a memória <strong>EEPROM</strong> guarda os mapas de capacidade e calibração do equipamento. Quando aparece <strong>xE9</strong>, geralmente aconteceu uma de três coisas: (1) colocaram uma placa de reposição sem configurar corretamente <strong>ENC2</strong> ou com versão de firmware incompatível; (2) o chip EEPROM removível (quando aplicável) ficou mal encaixado ou invertido; ou (3) houve corrupção da memória por surto elétrico severo. Valide sempre o modelo exato na etiqueta × posição do ENC2 × compatibilidade do part number da placa!</p>`,
      'Troubleshooting xF1 — Tensão Barramento DC': `
<p><strong>Lendo o barramento DC no xF1 sem chute:</strong> numa rede 380V trifásica retificada em onda completa, o barramento DC saudável opera na casa de <strong>~530–540V DC</strong> (<code>380 × √2 ≈ 537V</code>). Se o erro <strong>xF1</strong> aparecer, investigue dois extremos: <em>subtensão DC</em> (queda severa na rede 380V, falta de fase, relé de pré-carga ou resistor PTC aberto, ou diodo da ponte retificadora aberto) ou <em>sobretensão DC</em> (pico na concessionária, surto atmosférico ou frenagem regenerativa anômala). Meça L1-L2-L3 na entrada e a tensão DC nos terminais P-N do módulo com equipamento CAT III!</p>`,
      'Troubleshooting H2/H3 — Contagem de Slaves Alterada': `
<p><strong>Diferença vital entre H2 e H3 em sistemas multi-módulo:</strong> a placa Mestre memoriza quantas unidades Escravas existem na rede <strong>H1-H2-E</strong>. Se uma Escrava perdeu energia (disjuntor desarmado!), queimou fusível ou teve o cabo H1-H2-E desconectado, a contagem cai (<strong>H2</strong> = menos slaves do que esperado). Se alguém ligou uma unidade nova ou duplicou endereço, a contagem sobe (<strong>H3</strong> = mais slaves). Primeiro passo sempre: olhe os disjuntores individuais e os LEDs de cada módulo Escravo antes de mexer na Mestre!</p>`,
      'Troubleshooting xH4 — Proteção do Módulo Inverter (ERRO CRÍTICO)': `
<p><strong>O roteiro disciplinado que salva milhares de reais no xH4:</strong> lembre-se de que <strong>xH4</strong> é o "código guarda-chuva" do Módulo Inverter — ele quase sempre vem acompanhado de um <strong>subcódigo xL*</strong> (que você lê no menu da placa ou pela contagem de piscadas do LED do Inverter, detalhado no Tópico 6.3!). Jamais troque o módulo no escuro ao ver xH4: consulte o subcódigo <code>xL</code>, teste as bobinas e a isolação do compressor, faça o teste em <strong>modo diodo</strong> na ponte retificadora e no IPM, e verifique alimentação trifásica e dissipação térmica!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Defeito Grave" H2 Que Era Apenas Um Disjuntor Desligado na Escrava 2</h4>
  <p>Num shopping com sistema de 3 módulos (90HP), o sistema parou exibindo H2. A equipe de manutenção quase abriu a caixa de controle da Mestre para trocar placas de comunicação! Um técnico experiente simplesmente olhou o quadro de força da cobertura primeiro: o disjuntor dedicado da Escrava 2 havia sido desligado acidentalmente por outra equipe de elétrica! Religar e validar a alimentação trouxe os 90HP de volta à vida em 5 minutos.</p>
</div>
<ol>
  <li>Em <strong>E8 / H2 / H3</strong>, cheque sempre disjuntores individuais de todos os módulos, cabos H1-H2-E e posições do <strong>ENC1</strong> antes de tocar em placa.</li>
  <li>Em <strong>E7</strong>, use a curva NTC específica de descarga (nunca confunda com tabela de sensor ambiente!) e teste o sensor fora da PCB.</li>
  <li>Em <strong>xF1 / xH0 / xH4</strong>, audite rede 380V, barramento DC, subcódigos <code>xL</code> e bobinas do compressor antes de cotar um único módulo eletrônico.</li>
</ol>
<blockquote>“A máquina já está contando exatamente onde dói através de códigos e flashes — quem ignora o sinal e sai trocando peça desperdiça a linguagem da engenharia.”</blockquote>`,
  },

  '06-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Subcódigos xL e a Cirurgia Completa da Troca de Compressor</h2>
<p>Chegamos ao penúltimo tópico do Service Manual avançado, e ele reúne dois superpoderes raros no mercado de climatização comercial: primeiro, saber decifrar os <strong>subcódigos <code>xL</code> do Módulo Inversor</strong> (que transformam um genérico <em>"deu xH4"</em> num diagnóstico laser: é sobrecorrente de hardware? falta de fase? barramento DC baixo? falha de partida do rotor?); segundo, dominar os <strong>8 Passos Obrigatórios da Substituição de Compressor</strong> para nunca cometer o pecado mortal de botar compressor zero-quilômetro dentro de um circuito contaminado por ácido e limalha!</p>
<p>Vamos ser diretos: <strong>colocar um compressor novo numa tubulação suja de queima anterior sem limpar o circuito e validar óleo/acidez é igual a fazer transplante de coração mantendo sangue envenenado nas veias — o coração novo morre em semanas!</strong></p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Quem Troca o Compressor Sem Perguntar "Por Que Ele Morreu?"</h4>
  <p>Compressor Scroll Inverter de VRF não "acorda triste e morre de velhice" aos 3 anos de uso! Todo compressor queimado é uma <strong>cena de crime</strong> com um culpado real: retorno de líquido, falta de óleo, alta temperatura de descarga crônica, contaminação por umidade/ácido, ou falha elétrica grave. Só feche a ordem de serviço depois de prender o culpado!</p>
</div>`,
    notasPorBloco: {
      'Bloco A — Proteções de Pressão': `
<p><strong>Dica de ouro no Bloco A (P1 / P2 / H5):</strong> sempre conecte o manifold físico para comparar a pressão lida pelo transdutor/pressostato com a pressão real do fluido! Se a pressão física no manifold estiver perfeita e a máquina insistir em P1 ou P2, você acabou de flagrar um pressostato colado/aberto ou um transdutor de pressão com leitura deslocada — economizando horas procurando entupimento imaginário!</p>`,
      'Bloco B — Proteções de Temperatura': `
<p><strong>Dica de ouro no Bloco B (P4 / H6 / P5 / PL / C7):</strong> nunca analise temperatura isolada da pressão e da vazão! Descarga quente demais (P4/H6) com sucção baixa grita <em>falta de gás ou restrição</em>; condensador quente demais (P5) com pressão alta grita <em>ar bloqueado ou serpentina suja</em>; dissipador quente (PL/C7) com máquina limpa lá fora grita <em>túnel de vento da caixa elétrica aberto, ventilação obstruída ou pasta térmica comprometida</em>!</p>`,
      'Bloco C — Fan Module (xP9 / xH9)': `
<p><strong>Diagnóstico prático em xP9 / xH9:</strong> antes de encomendar um Fan Module novo, faça três testes rápidos em 5 minutos: (1) com a máquina desenergizada, gire a hélice suavemente verificando se não há atrito mecânico, rolamento travado ou pá quebrada; (2) verifique se não há vento externo forte empurrando a hélice ao contrário no momento da partida; (3) meça continuidade e isolação dos enrolamentos do motor de ventilador — motor em curto frita o Fan Module novo na hora!</p>`,
      'Bloco D — Subcódigos xL do Módulo Inversor': `
<p><strong>Por que os subcódigos xL valem ouro puro:</strong> o código <strong>xH4</strong> só te diz "o Inverter parou". O subcódigo <strong>xL</strong> te diz o <em>motivo exato</em>: se apontar para sobrecorrente instantânea ou perda de sincronismo na partida, cheque compressor travado/enrolamento/válvulas fechadas; se apontar para subtensão ou sobretensão DC, corra para a rede 380V e ponte retificadora; se apontar para proteção térmica do módulo, olhe dissipador e ventilação da caixa elétrica! Nunca dê orçamento de Inverter sem registrar o subcódigo <code>xL</code>!</p>`,
      'Procedimento de Substituição de Compressor (8 Passos)': `
<p><strong>Disciplina cirúrgica nos 8 passos — não pule um único item!</strong> Após uma queima elétrica de compressor (<em>burnout</em>), o óleo que ficou na rede está carregado de ácido clorídrico/fluorídrico e partículas metálicas. Recolha o fluido corretamente em recolhedora (nunca solte R410A na atmosfera!), avalie cor e acidez do óleo (teste de acidez!), execute lavagem/filtragem rigorosa, substitua filtros/secadores quando aplicável, faça brasagem 100% com nitrogênio seco, teste de estanqueidade, vácuo profundo real abaixo de 500 mícrons, carga exata por peso e <strong>12 horas de pré-aquecimento de cárter</strong> antes de ligar o compressor novo!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Segundo Compressor Queimado em 45 Dias</h4>
  <p>Um condomínio trocou um compressor queimado pagando o orçamento mais barato da cidade — sem teste de acidez do óleo, sem limpeza do circuito contaminado e sem descobrir que a causa original era um micro-vazamento deixando a descarga acima de 125 °C! Em 45 dias o compressor novo queimou exatamente igual. O "barato" saiu o dobro do preço, e a fábrica negou garantia por contaminação ácida evidente na análise do óleo.</p>
</div>
<ol>
  <li>Sempre extraia o <strong>subcódigo <code>xL</code></strong> diante de qualquer erro <strong>xH4</strong> antes de diagnosticar Inverter vs. Compressor vs. Rede.</li>
  <li>Em <strong>xP9/xH9</strong>, valide rolamento mecânico e bobinas do motor do ventilador antes de substituir o Fan Module.</li>
  <li>Na troca de compressor, cumpra rigorosamente todos os <strong>8 Passos</strong>, trate contaminação ácida e elimine a causa raiz da primeira quebra antes da partida!</li>
</ol>
<blockquote>“Substituir o componente queimado sem eliminar a contaminação que o matou garante a repetição exata da falha em prazo ainda menor.”</blockquote>`,
  },

  '06-04': {
    abertura: `
<h2>Guia de Bancada do Simon — A Faixa-Preta do Troubleshooting VRF (Primeiros Princípios)</h2>
<p>Parabéns por chegar ao último e mais avançado tópico do curso <strong>TVR Pro CO 380V</strong>! Aqui não existe receita de bolo decorada: aqui você reúne os <strong>4 pilares de engenharia que resolvem 99% dos "defeitos impossíveis"</strong> que passam de mão em mão em obras comerciais sem ninguém conseguir consertar:</p>
<ol>
  <li><strong>Comunicação RS-485 Avançada:</strong> impedância de ~60 Ω, topologia Daisy Chain, interferência EMI e o assassino invisível chamado <strong>Ground Loop</strong>.</li>
  <li><strong>Teste em Modo Diodo no IPM e Retificador Trifásico:</strong> provando em 3 minutos com um multímetro comum se o semicondutor de potência está íntegro ou em curto — sem chutar!</li>
  <li><strong>Tubulação VRF e Retorno de Óleo:</strong> entendendo como erros construtivos escondidos no forro sabotam o sistema anos depois.</li>
  <li><strong>Contaminação Sistêmica e Autópsia de Compressor:</strong> distinguindo contaminação por umidade/ácido, óxido de cobre ("carepa") e golpe de líquido.</li>
</ol>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Quando Todo Mundo Diz "É Bruxaria", Volta Para a Física!</h4>
  <p>Máquina não tem fantasma, mau-olhado nem "dia ruim". Se a rede RS-485 cai toda vez que o elevador parte, existe EMI ou ground loop medível no instrumento. Se o IPM queima em segundos, existe diodo/IGBT em curto ou fuga no estator. Quem raciocina pelos primeiros princípios da física, da elétrica e da química não depende da sorte — resolve qualquer marca de VRF no planeta!</p>
</div>`,
    notasPorBloco: {
      'Bloco A — Comunicação RS-485 Avançada': `
<p><strong>Traduzindo RS-485 para a vida real no forro:</strong> por que o <strong>Ground Loop (malha blindada aterrada nas duas pontas)</strong> derruba a rede E0/E2 mesmo com cabo novo e lindo? Porque o potencial de terra na cobertura raramente é idêntico ao potencial de terra do 2º andar! Quando você aterra a blindagem nas duas extremidades, a diferença de potencial faz circular uma corrente parasita pela própria malha do cabo — transformando o escudo que deveria proteger o sinal numa <strong>antena geradora de ruído</strong> colada nos fios P e Q! Solução de mestre: aterre a malha <strong>somente na ODU Master</strong> (deixando a extremidade final flutuando isolada), garanta topologia Daisy Chain e confirme <strong>R(P↔Q) ≈ 60 Ω</strong> (dois resistores de 120 Ω em paralelo, com a rede desenergizada)!</p>`,
      'Bloco B — IPM e Retificador Ponte Trifásico': `
<p><strong>O teste de 3 minutos em Modo Diodo que salva sua reputação:</strong> com a máquina 100% desenergizada e o barramento DC verificado abaixo de 36V, coloque o multímetro na escala de <strong>Diodo</strong> (símbolo <code>→|</code>). Tanto a ponte retificadora trifásica (L1, L2, L3 contra P e N) quanto os 6 IGBTs internos do IPM (U, V, W contra P e N) comportam-se como junções semicondutoras simétricas! Em uma polaridade conduzem queda típica de <strong>~0,3V a 0,6V</strong> (semelhante nas 3 fases!), e invertendo as pontas mostram <strong>OL (aberto)</strong>. Viu <strong>0,000V (curto)</strong> ou <strong>OL nas duas direções (aberto)</strong> em qualquer uma das 6 medições? Diagnóstico 100% provado matematicamente em menos de 3 minutos — zero achismo!</p>`,
      'Bloco C — Tubulação VRF e Oil Return': `
<p><strong>Quando o defeito "eletrônico" na verdade está escondido no cobre:</strong> nunca esqueça que uma Refnet inclinada (&gt; 10°), ausência de sifão de óleo numa prumada alta ou erro grosseiro de bitola geram sintomas que enganam até técnicos experientes (uma evaporadora gelando pouco, descarga subindo para P4, óleo migrando sem voltar). Quando os sensores, placas e cargas estiverem conferidos e o comportamento continuar assimétrico entre ramais, peça o <em>as-built</em> da tubulação e inspecione os pontos críticos no forro!</p>`,
      'Bloco D — Contaminação e Falha do Compressor': `
<p><strong>Lendo a história no óleo retirado da máquina:</strong> antes de dar qualquer diagnóstico final após uma quebra mecânica ou entupimento crônico, colha uma pequena amostra do óleo em um frasco transparente limpo:
<ul>
  <li><strong>Óleo claro/âmbar límpido e sem cheiro acre:</strong> sistema quimicamente saudável (falha provavelmente mecânica ou elétrica externa).</li>
  <li><strong>Óleo escurecido/preto com partículas sólidas e cheiro forte pungente ("queimado/azedo"):</strong> <strong>burnout ácido!</strong> Umidade + alta temperatura + queima de verniz criaram ácido corrosivo que ataca todo o cobre e o verniz de um compressor novo — limpeza química/flushing rigorosa, troca de filtros e teste de acidez negativo são obrigatórios antes de recomeçar!</li>
  <li><strong>Pó fino escuro magnético ou borra metálica:</strong> desgaste severo de mancais/espirais por falta de lubrificação ou carepa de solda sem nitrogênio!</li>
</ul></p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Fantasma" da Rede E2 Que Assombrou Um Prédio Por Um Ano Inteiro</h4>
  <p>Três empresas já tinham trocado placas principais, módulos de comunicação e controles centrais num edifício comercial onde o erro E2 voltava toda semana. Quando medimos a resistência P↔Q desenergizada, deu 120 Ω (faltava uma terminação) e havia 4,8V AC de diferença de potencial no terminal E entre a cobertura e o 4º andar — um <strong>ground loop clássico</strong> porque a blindagem tinha sido aterrada nos dois extremos! Soltar o terra na ponta remota e ajustar a terminação para ~60 Ω encerrou um ano de sofrimento em 30 minutos.</p>
</div>
<ol>
  <li><strong>RS-485:</strong> Daisy-Chain obrigatória, blindagem aterrada apenas na ODU Master (sem ground loop) e <strong>R(P↔Q) ≈ 60 Ω</strong> desenergizado.</li>
  <li><strong>IPM &amp; Retificador:</strong> teste simétrico em <strong>modo diodo</strong> nas 3 fases contra P e N (com barramento DC descarregado!) antes de comprar qualquer placa.</li>
  <li><strong>Contaminação &amp; Óleo:</strong> faça sempre inspeção visual + teste de acidez do óleo após qualquer falha de compressor — jamais instale peça nova sobre circuito contaminado!</li>
</ol>
<blockquote>“Para uma engenharia de sucesso, a realidade tem de prevalecer sobre o discurso — quem entende os primeiros princípios da física e da química resolve qualquer máquina no mundo.”</blockquote>`,
  },
};

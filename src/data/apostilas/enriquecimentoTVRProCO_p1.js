// src/data/apostilas/enriquecimentoTVRProCO_p1.js
// Enriquecimento integral no Padrão Simon (detalhado, bem-humorado, sincero, prático,
// didático e filosófico) para as Partes 1, 2 e 3 (9 aulas) do TVR Pro CO 380V.

export const ENRIQUECIMENTO_TVR_CO_P1 = {
  '01-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Lendo o Ecossistema TVR Pro CO Sem Cair em Armadilha</h2>
<p>Vamos começar esta jornada pelo Service Manual do <strong>TVR Pro CO 380V</strong> com a franqueza que você não encontra em catálogo bonito de feira: muita gente acha que "entender capacidades e combinações" é assunto burocrático de vendedor ou projetista de ar-condicionado sentado no escritório. Até o dia em que sobe na cobertura de um hospital ou prédio comercial, vê três condensadoras ligadas sem o kit de derivação certo, ou abre um orçamento de troca de evaporadora e descobre que comprou um <strong>Q4</strong> onde o forro só comportava um <strong>Q4C</strong>!</p>
<p>Nesta aula você aprende a enxergar o sistema de <strong>8HP até 90HP</strong> como um quebra-cabeça de engenharia onde cada peça tem função exata, faixa de potência própria e interface mecânica obrigatória. Quem domina a anatomia de combinações nunca improvisa "gambiarra de cobre" entre módulos externos nem subestima o impacto de uma unidade de ar novo (FA) no balanço térmico da obra.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Empilhar Módulos Sem Kit TODK Vira Pesadelo</h4>
  <p>Já vi instalador tentar "economizar" o kit de junção <strong>TODK02UTHP / TODK03UTHP</strong> fazendo um coletor soldado na oficina com Tês comuns. Nos primeiros meses parecia que tinha dado certo... até o módulo Mestre ficar com o cárter afogado de óleo enquanto o módulo Escravo secava até travar! Kit de derivação não é luxo de fabricante: é hidráulica calibrada para dividir refrigerante e óleo igualmente.</p>
</div>`,
    notasPorBloco: {
      'Ventiladores de Recuperação de Calor (HRV)': `
<p><strong>Na prática de campo e PMOC:</strong> o HRV é o grande aliado invisível da eficiência energética em escritórios fechados e clínicas. Em vez de jogar fora ar já climatizado a 23 °C e puxar ar quente da rua a 35 °C direto para cima das evaporadoras, o trocador do HRV pré-resfria o ar novo usando a energia do ar que está saindo. Para o técnico de manutenção, lembre-se de incluir os <strong>filtros e o núcleo entálpico do HRV</strong> no cronograma periódico: HRV entupido derruba a renovação de ar, eleva o CO₂ da sala e faz o cliente reclamar de "ar pesado" mesmo com a temperatura em 21 °C!</p>`,
      'Unidades Externas — Faixa de Capacidade e Modelos': `
<p><strong>Leitura inteligente da cobertura:</strong> memorizar que os módulos individuais vão de <strong>8HP a 30HP</strong> e que acima disso o sistema cresce sempre por agrupamento modular (2 módulos de 32 a 60HP; 3 módulos de 62 a 90HP) te permite auditar qualquer projeto em segundos. Viu uma obra com 40HP na proposta? Já cobre imediatamente na lista de materiais o <strong>kit TODK02UTHP</strong> e o espaço físico para dois gabinetes com afastamento de serviço!</p>`,
      'Aparência Externa e Classes de Chassi': `
<p><strong>Por que as 3 classes de chassi importam tanto no dia a dia?</strong> Porque cada classe (<strong>Classe A: 8–16HP, 1 ventilador</strong>; <strong>Classe B: 18–22HP, 2 ventiladores</strong>; <strong>Classe C: 24–30HP, 2 ventiladores em gabinete maior</strong>) muda completamente o peso de içamento, a área da base civil, a quantidade de compressores internos e o roteiro de acesso aos sensores na manutenção. Saber reconhecer a classe do chassi de longe significa já subir com a escada, a chave e o diagrama certos!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 Dor Real de Obra — A Unidade FA (Fresh Air) Que "Não Gelava a Sala"</h4>
  <p>Num edifício comercial, instalaram uma unidade <strong>FA (Ar Novo)</strong> tratando ar externo puro de 36 °C úmido e tentaram usar o mesmo raciocínio de uma evaporadora comum de recirculação — pior, excedendo o limite de capacidade da condensadora. Lembre-se sempre: ar novo externo carrega altíssima carga latente (umidade!). Sempre respeite rigorosamente os percentuais de combinação e limites do manual quando combinar unidades <strong>FA</strong> com evaporadoras padrão.</p>
</div>
<ol>
  <li>Identifique sempre os <strong>9 códigos de IDUs</strong> (Q1, Q2, Q4C, Q4, T2, T1, G, DL, F) + <strong>FA</strong> e <strong>HRV</strong> na planta antes de cotar infraestrutura.</li>
  <li>Confira se a capacidade total exige 1 módulo (8–30HP), 2 módulos com <strong>TODK02UTHP</strong> (32–60HP) ou 3 módulos com <strong>TODK03UTHP</strong> (62–90HP).</li>
  <li>Cruze o chassi (1 vs. 2 ventiladores) com peso, base de concreto e folga de descarga de ar antes do içamento.</li>
</ol>
<blockquote>“Modularidade de verdade só existe quando as peças de conexão respeitam a física do conjunto — empilhar módulos sem interface vira sucata cara.”</blockquote>`,
  },

  '01-02': {
    abertura: `
<h2>Guia de Bancada do Simon — A Etiqueta Lateral é o RG e o Exame de Sangue da Máquina</h2>
<p>Sabe aquela mensagem clássica de WhatsApp que chega sexta-feira às 17h? <em>"Ô chefe, queimou a placa da evaporadora Trane da sala 3, pede uma nova aí!"</em>. Aí você pergunta: <em>"Qual o código completo na etiqueta?"</em> e a pessoa responde: <em>"É um cassete branco de 18 mil!"</em>. Pronto — receita garantida para pedir a peça errada, travar o atendimento por 15 dias e perder credibilidade!</p>
<p>No ecossistema <strong>TVR Pro CO 380V</strong>, aquela sequência aparentemente assustadora de 15 caracteres (como <code>4TVY0290HE000AA</code> ou <code>4TVE0007EF000AA</code>) não é uma senha aleatória de fábrica: é um <strong>código genético completo</strong>. Lendo posição por posição, você descobre em 30 segundos tipo de fluido, família do chassi, capacidade exata em BTU/h ou HP, tensão/frequência (380V 3F vs. 220V 1F) e geração da plataforma eletrônica!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Uma Letra Ignorada Custa Um Dia Inteiro</h4>
  <p>A diferença entre pedir uma placa de unidade interna 220V monofásica ou errar a plataforma eletrônica está literalmente em <strong>uma única letra</strong> no meio do código. Fotografar a etiqueta de dados nítida (sem reflexo de flash!) antes de encostar numa chave de fenda é a regra nº 1 do técnico que nunca volta duas vezes com a peça errada na mão.</p>
</div>`,
    notasPorBloco: {
      'Nomenclatura dos Ventiladores de Recuperação de Calor (HRV)': `
<p><strong>Dica rápida de campo para HRV:</strong> ao contrário das evaporadoras que trazem a capacidade térmica (BTU/h ou kW), no código do HRV o número central revela a <strong>vazão nominal de ar em m³/h</strong> (de 200 a 2.000 m³/h). Conferir esse número na etiqueta evita subdimensionar dutos de tomada de ar externo ou comprar elementos filtrantes do tamanho errado na preventiva.</p>`,
      'Exemplos Práticos de Decodificação — Exercícios de Campo': `
<p><strong>Treino de olho clínico na oficina:</strong> pegue o costume de decodificar o código completo em voz alta sempre que abrir uma ordem de serviço. Comece sempre pela família (4TVY = condensadora; 4TVE/prefixo interno = evaporadora), salte para os dígitos de capacidade e confirme imediatamente a letra de <strong>tensão e fase</strong>. Com uma semana fazendo isso na rotina, você lê códigos de 15 dígitos tão natural quanto placa de carro!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Tensão Errada Que Ninguém Conferiu na Etiqueta</h4>
  <p>Em grandes obras onde o cliente mistura alimentações 220V e 380V nos quadros elétricos, confiar no "eu acho que esse modelo é 380V" sem conferir o dígito de tensão/frequência na nomenclatura já mandou fontes chaveadas e placas novas direto para o lixo no primeiro segundo de energização.</p>
</div>
<ol>
  <li>Fotografe sempre a etiqueta completa (modelo + número de série) de cada ODU e IDU no levantamento inicial.</li>
  <li>Decodifique capacidade, tipo construtivo, plataforma e tensão antes de cotar peças ou configurar chaves ENC2/capacidade.</li>
  <li>Anexe a tabela de etiquetas decodificadas ao dossiê PMOC da obra — isso acelera qualquer atendimento emergencial futuro em 10×.</li>
</ol>
<blockquote>“Quem não lê o nome exato do equipamento trabalha às cegas — uma letra ignorada na etiqueta custa um dia inteiro de diagnóstico errado.”</blockquote>`,
  },

  '02-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Nunca Opere Um Paciente Sem Conhecer Anatomia</h2>
<p>Imagine um cirurgião abrindo o peito de alguém e dizendo: <em>"Ué, deixa eu ver qual desses tubos aqui é o coração e qual é o pulmão..."</em>. Você sairia correndo da sala, certo? Pois é exatamente isso que acontece quando um técnico abre o gabinete frontal de uma condensadora <strong>TVR Pro CO 380V</strong> e sai apalpando tubo quente sem saber onde está o separador de óleo, onde fica a caixa de controle elétrica, qual compressor é o nº 1 e onde está escondida a válvula de expansão externa (EXVA).</p>
<p>Neste tópico você memoriza o <strong>mapa interno completo por Classe de Chassi (A, B e C)</strong> — os 13 órgãos vitais da máquina — e ganha um método disciplinado de inspeção visual por zonas. Abrir uma condensadora sabendo o endereço exato de cada peça transforma pânico em cirurgia de precisão.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Dois Compressores Não Significam "Tudo Igual"</h4>
  <p>Nos chassis maiores (Classe B e Classe C), a presença de dois compressores exige atenção dobrada: confundir qual compressor é o <strong>Inverter 1</strong> e qual é o <strong>Inverter 2</strong> (ou qual placa driver alimenta qual) faz você medir o componente saudável enquanto o defeituoso continua sorrindo do lado!</p>
</div>`,
    notasPorBloco: {
      'Chassi Classe A — Unidades de 8 a 16HP': `
<p><strong>Olhar de manutenção na Classe A:</strong> por ser um gabinete mais compacto com 1 ventilador e 1 compressor Inverter, o espaço interno é mais justo. Antes de usar maçarico num reparo dentro do chassi Classe A, proteja rigorosamente chicotes, mantas acústicas e a caixa de controle metálica com manta térmica antichama — espaço apertado cobra caro qualquer descuido com a chama!</p>`,
      'Chassi Classe B — Unidades de 18 a 22HP': `
<p><strong>Olhar de manutenção na Classe B:</strong> aqui o salto construtivo traz gabinete mais largo, ventiladores duplos e maior densidade de tubulação de equalização/descarga. Na inspeção preventiva, verifique sempre se os dois ventiladores giram com a mesma suavidade mecânica (sem folga de rolamento) e se o fluxo de ar está uniforme nas duas metades da serpentina.</p>`,
      'Chassi Classe C — Unidades de 24 a 30HP': `
<p><strong>Olhar de manutenção na Classe C:</strong> é o peso-pesado da família, projetado para entregar até 30HP num único gabinete (e 90HP em trio!). A carga térmica rejeitada e as correntes elétricas aqui são altíssimas: dê atenção especial ao aperto dos bornes de potência, à limpeza profunda da serpentina de condensação em toda a altura e à fixação das abraçadeiras dos tubos de descarga (evitando fadiga por vibração em alta frequência).</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Sensor Trocado de Lugar Depois da Manutenção</h4>
  <p>Um clássico silencioso em chassis multi-compressor (Classes B e C): durante uma troca de compressor ou limpeza pesada, alguém remove os sensores de descarga dos dois compressores e na hora de montar <strong>inverte o chicote do Compressor 1 com o Compressor 2</strong>! Na partida, o Compressor 1 aquece, a placa acha que quem aqueceu foi o 2 e toma ações completamente erradas. Etiquete cada chicote com fita numerada antes de desconectar!</p>
</div>
<ol>
  <li>Identifique a classe do chassi (A, B ou C) antes mesmo de abrir o gabinete.</li>
  <li>Execute sempre a <strong>inspeção visual por zonas</strong> (superior/ventilação → caixa elétrica → área de válvulas/trocador → base/compressores/acumulador).</li>
  <li>Verifique manchas de óleo nas curvas de descarga, abraçadeiras frouxas e integridade das mantas térmicas dos compressores em toda visita preventiva.</li>
</ol>
<blockquote>“Abrir uma máquina sem mapa mental é cirurgia no escuro — conhecer a posição e a função de cada órgão transforma improviso em precisão.”</blockquote>`,
  },

  '02-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Lendo o Diagrama Frigorífico Como Um Mapa de Metrô</h2>
<p>Olhar o diagrama de tubulação de um VRF TVR Pro CO 380V cheio de siglas — <strong>SV2, SV4, SV5, SV6, SV7, EXVA, T3, T4, T7C1, H-PRO, L-PRO</strong> — assusta quem tenta decorar tudo de uma vez. Mas tem um truque infalível de bancada: <strong>nenhuma válvula solenoide nem nenhum sensor foi colocado ali de enfeite pelo engenheiro da Trane!</strong> Cada peça existe porque resolve um problema real da física (descarga quente demais, igualar pressão na partida, devolver óleo pro cárter ou proteger o compressor).</p>
<p>Quando você entende a lógica de cada solenoide e das temporizações do circuito fechado, para de achar que "aquela válvula que abriu do nada está com defeito" e começa a reconhecer instantaneamente se o sistema está em defesa fisiológica saudável ou se existe uma falha real.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Solenoide Aberta Quase Nunca é a Culpada</h4>
  <p>Se você encosta o termômetro na linha de injeção/bypass da <strong>SV2</strong> e vê que ela está aberta injetando líquido para esfriar a descarga do compressor, não corra pra condenar a SV2! Ela está fazendo o papel de bombeiro apagando um incêndio térmico. Pergunte logo: <em>quem colocou fogo na temperatura de descarga?</em></p>
</div>`,
    notasPorBloco: {
      'Diagrama de Tubulação — Classe A (8-16HP)': `
<p><strong>Leitura prática da Classe A:</strong> com circuito concentrado em um único compressor Inverter, o trajeto da descarga ao separador de óleo, condensador, sub-resfriador/EXVA e retorno pelo acumulador é mais direto — o melhor diagrama para treinar sua leitura antes de encarar os chassis duplos. Acompanhe com o dedo o caminho do líquido e o caminho do vapor até conseguir explicar cada derivação sem colar!</p>`,
      'Diagrama de Tubulação — Classe B (18-22HP)': `
<p><strong>Leitura prática da Classe B:</strong> aqui o grande divisor de águas no diagrama são as linhas de <strong>equalização de óleo e descarga compartilhada</strong> entre compressores. Em campo, observe sempre se as válvulas de retenção (check valves) de descarga não estão dando retorno de gás quente para o compressor que está parado — um sintoma clássico é o compressor parado esquentar anormalmente e apresentar dificuldade na partida!</p>`,
      'Diagrama de Tubulação — Classe C (24-30HP)': `
<p><strong>Leitura prática da Classe C:</strong> o diagrama de maior porte reúne máxima capacidade de troca térmica, sub-resfriamento de alta eficiência (placa trocadora + EXVA) e rede completa de válvulas auxiliares. Dominar o papel da <strong>EXVA</strong> no sub-resfriamento da linha de líquido aqui é vital: sem o sub-resfriamento adequado, o líquido ferve antes de chegar às evaporadoras mais altas do prédio (<em>flash gas</em>), matando a capacidade frigorífica nos andares superiores!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Defeito" na Válvula de Retenção Que Enganou Dois Técnicos</h4>
  <p>Num sistema de chassi maior, um compressor parava com alta corrente logo na partida. Mediram bobinas, trocaram placa driver e o problema persistia. Ao ler o diagrama frigorífico, perceberam que a válvula de retenção na descarga do compressor adjacente estava travada aberta — jogando pressão alta de descarga nas costas do compressor desligado! Ler o diagrama teria resolvido o mistério na primeira hora.</p>
</div>
<ol>
  <li>Imprima ou tenha no tablet o diagrama de tubulação da classe de chassi (A, B ou C) sempre que for diagnosticar anomalia de pressão ou temperatura.</li>
  <li>Teste solenoides em dois níveis: primeiro <strong>elétrico</strong> (tensão chegando na bobina + resistência ôhmica da bobina), depois <strong>térmico/mecânico</strong> (diferença de temperatura antes e depois do corpo da válvula ao energizar).</li>
  <li>Nunca troque uma válvula de proteção (como SV2) sem antes auditar se ela só abriu obedecendo à lógica normal de defesa térmica da placa!</li>
</ol>
<blockquote>“Sem entender válvulas e temporizações de um circuito fechado, o técnico confunde defesa fisiológica com defeito mecânico.”</blockquote>`,
  },

  '02-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Enxergando o Fluxo Invisível Dentro do Cobre</h2>
<p>Qual é a superpoder que todo grande especialista em refrigeração tem? <strong>Visão de Raio-X mental!</strong> Ele olha para uma parede de tubos de cobre isolados e enxerga, em tempo real, onde o refrigerante está em vapor superaquecido a alta pressão, onde virou líquido sub-resfriado, onde está fervendo em estado bifásico dentro das evaporadoras e o que muda quando o sistema entra em <strong>Retorno de Óleo</strong>!</p>
<p>Lembrando uma particularidade importantíssima da série <strong>CO (Cooling Only)</strong>: esta linha é dedicada ao resfriamento de altíssima performance (e nos tópicos comparativos do manual, compreender o fluxo de Cooling vs. Oil Return e como os 4 estados operacionais das IDUs interagem com a ODU é a base absoluta de todo diagnóstico frigorífico!). Vamos traduzir cada trecho seco do manual em raciocínio vivo de campo.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Parar Totalmente o Fluxo Mata a Máquina</h4>
  <p>Sistemas mecânicos parados ou operando sempre em velocidade mínima acumulam óleo nos cantos da rede, assim como sangue parado forma coágulo. Quando o TVR Pro CO dispara o modo de Retorno de Óleo mudando rotação e abertura das EXVs, ele não está gastando energia à toa — está garantindo a circulação vital que mantém os mancais lubrificados por décadas!</p>
</div>`,
    notasPorBloco: {
      'Dois Modos de Operação — Dois Comportamentos Distintos': `
<p><strong>Atenção de bancada na série CO:</strong> nunca chegue numa obra presumindo que toda máquina VRF é Heat Pump (quente/frio)! Na família <strong>TVR Pro CO (Cooling Only)</strong>, o foco estrutural é refrigeração pura com controle fino de sub-resfriamento e retorno de óleo — sem válvula reversora de 4 vias mudando ciclo para aquecimento. Saber exatamente qual arquitetura está na sua frente evita procurar válvula que nem existe no chassi!</p>`,
      'Os 4 Estados Operacionais das Unidades Internas': `
<p><strong>O erro que todo iniciante comete ao medir temperatura na evaporadora:</strong> uma unidade interna ligada no controle remoto pode estar em <strong>Thermo OFF</strong> (já atingiu a temperatura da sala, então fechou a EXV e só circula ar!). Medir ΔT de 1 °C numa evaporadora em Thermo OFF e sair gritando "tá sem gás!" é a gafe mais famosa do campo. Antes de julgar qualquer evaporadora, baixe o setpoint temporariamente para forçar <strong>Thermo ON</strong> pleno!</p>`,
      'Cenários de Diagnóstico — Correlacionando Fluxo e Sintomas': `
<p><strong>A regra de ouro da correlação:</strong> nunca analise um sintoma isolado! Cruzar <em>pressão de sucção + pressão de descarga + temperatura do tubo de líquido + abertura da EXV</em> te diz na hora se o problema é <strong>restrição mecânica</strong> (alta descarga / baixa sucção / alto superaquecimento), <strong>falta de fluido</strong> (baixa sucção / descarga quente / sub-resfriamento baixo) ou <strong>troca térmica bloqueada</strong> (baixa troca no ar com pressões fora de curva).</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Defeito de Fábrica" Que Era Apenas Thermo OFF</h4>
  <p>Já vi equipe inteira passar a manhã procurando entupimento numa evaporadora porque o tubo estava morno e o ar saía natural — ninguém tinha olhado o setpoint no controle remoto (24 °C num dia ameno de 23 °C!). A máquina estava cumprindo brilhantemente o estado de <strong>Thermo OFF</strong>. Sempre confirme o estado operacional antes de abrir o manifold!</p>
</div>
<ol>
  <li>Antes de medir rendimento de qualquer IDU, confirme que ela está em <strong>Thermo ON</strong> real (setpoint bem abaixo da temperatura ambiente).</li>
  <li>Acompanhe os 3 estados do refrigerante (vapor alta, líquido sub-resfriado, bifásico/vapor baixa) com termopar de contato + manifold para localizar restrições sem chute.</li>
  <li>Durante o ciclo de retorno de óleo, reconheça a mudança intencional de fluxo e aguarde sua conclusão antes de coletar leituras de regime estável.</li>
</ol>
<blockquote>“Em sistemas dinâmicos, movimento periódico não é desperdício: é o que impede a estagnação silenciosa que destrói a máquina por dentro.”</blockquote>`,
  },

  '03-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Por Que a Máquina Demora Para Partir (E Ainda Bem Que Demora!)</h2>
<p>Cena clássica de sexta-feira: você acabou de energizar a condensadora, o cliente mandou ligar a sala de reunião no controle remoto, você sobe na cobertura esperando o compressor rugir na hora... e passam 1, 2, 3 minutos e o compressor ainda não entrou! O técnico ansioso já começa a suar frio: <em>"Ih, deu pau na placa! Vou desligar e ligar o disjuntor de novo!"</em>.</p>
<p><strong>CALMA!</strong> Aquele "silêncio" durante o <strong>Startup Control</strong> não é defeito — é a engenharia de software executando equalização de pressões, inicialização de posição de todas as válvulas EXV (zerando o motor de passo para saber exatamente onde está o passo 0!), checagem de sensores e temporização anti-curto-ciclo para impedir o compressor de partir contra pressão bloqueada ou em ciclos assassinos!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Pressa Humana é o Maior Inimigo do Compressor</h4>
  <p>Se você fica ligando e desligando o disjuntor porque achou que "demorou 3 minutos demais", você zera o temporizador de proteção toda vez e atrasa ainda mais a partida — além de estressar os relés e capacitores de pré-carga. Olhe o display da Main PCB, respeite a timeline de partida e deixe a máquina completar seu pré-voo em paz!</p>
</div>`,
    notasPorBloco: {
      'Stop Operation — As 3 Condições de Parada': `
<p><strong>Diagnóstico inteligente de parada:</strong> quando um compressor para sozinho, nunca assuma de cara que houve "quebra". Separe imediatamente qual das 3 paradas ocorreu: <strong>Parada Normal</strong> (todas as IDUs satisfeitas ou desligadas — parabéns, a máquina fez o trabalho dela!), <strong>Parada por Proteção Temporária</strong> (aguarda normalização de pressão/temperatura) ou <strong>Parada por Erro/Travamento</strong> (exibe código claro no display exigindo investigação!). Tratar parada normal como defeito faz perder horas preciosas.</p>`,
      'Resumo da Sequência de Partida — Timeline': `
<p><strong>Use a Timeline como cronômetro de diagnóstico:</strong> se a máquina trava <em>antes</em> do compressor tentar girar, olhe primeiro comunicação, sensores abertos/em curto, chaves ENC/DIP ou proteção ativa. Se o compressor chega a tentar partir na rampa inicial e desarma em segundos, olhe imediatamente tensão de alimentação trifásica, válvulas de serviço fechadas, bloqueio mecânico ou módulo Inverter!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Mistério" da Partida Que Nunca Acontecia Porque o Técnico Resetava a Cada 2 Minutos</h4>
  <p>Num comissionamento real, o técnico jurava que a condensadora estava travada porque não partia em 90 segundos — e toda vez ele baixava e subia o disjuntor! A placa estava simplesmente cumprindo o temporizador de segurança e equalização de partida. Quando esperamos 4 minutos olhando os passos reais da timeline no display, a rampa de partida subiu macia como seda.</p>
</div>
<ol>
  <li>Aguarde sempre a janela completa de inicialização e equalização (sem resetar o disjuntor por ansiedade!).</li>
  <li>Verifique no display se há solicitação real de carga (IDUs em Thermo ON) antes de diagnosticar "não parte".</li>
  <li>Se houver parada anormal durante o Startup, anote o <strong>momento exato</strong> da timeline em que a máquina abortou — isso já elimina 70% das hipóteses erradas.</li>
</ol>
<blockquote>“Temporizadores de partida e equalização não são burocracia da placa — são a engenharia protegendo o equipamento contra a pressa humana.”</blockquote>`,
  },

  '03-02': {
    abertura: `
<h2>Guia de Bancada do Simon — A Arte de Acelerar Com Calma e Frear Com Firmeza</h2>
<p>Já andou de carro com motorista que só conhece dois jeitos de dirigir: pé no fundo no acelerador ou pé no fundo no freio? Todo mundo passa mal e o carro quebra na metade do tempo. Na climatização VRF, o controle em <strong>Operação Normal</strong> do TVR Pro CO 380V é o oposto exato disso: um motorista de Fórmula 1 guiando uma limusine com suavidade absoluta!</p>
<p>Por trás daquela sala confortavelmente estável a 23 °C existem quatro malhas de controle trabalhando em harmonia simultânea: <strong>frequência do compressor em degraus (Step Control)</strong>, <strong>rotação e prioridade de compressores</strong>, <strong>abertura fina da EXVA</strong> e <strong>controle contínuo dos ventiladores DC externos</strong>. Entender essa matemática de histerese e rampas evita que você mexa no que está funcionando perfeitamente!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que a Placa Sobe Devagar e Desce Rápido</h4>
  <p>Repare na beleza da engenharia de controle: quando falta capacidade, o algoritmo aumenta a frequência do compressor em degraus calmos (evitando picos de corrente e golpe de líquido); mas quando a pressão ou a temperatura encostam na zona de risco, ele freia com firmeza! Histerese não é lentidão — é inteligência para impedir a máquina de ficar "caçando" (oscilando sem parar).</p>
</div>`,
    notasPorBloco: {
      'Compressor Step Control — Incremento de Frequência': `
<p><strong>O que observar no tacômetro (display em Hz):</strong> ver a frequência subir degrau por degrau (e não saltar de 0 para 100 Hz em 1 segundo) é sinal de saúde total da placa e do algoritmo PI/histerese. Se a frequência ficar travada num patamar baixo mesmo com todas as salas quentes, você já sabe que alguma malha de proteção (descarga, condensador, corrente ou dissipador) entrou na frente da demanda!</p>`,
      'Electronic Expansion Valve Control — Controle da EXVA': `
<p><strong>Por que a EXVA vive mudando de passos?</strong> Porque a temperatura externa muda, nuvens passam no sol, portas abrem nas salas e a carga varia a cada minuto. A EXVA ajusta a abertura continuamente (de 0 até 3000 steps conforme a condição térmica) para manter o sub-resfriamento e a temperatura de descarga dentro da zona doce de eficiência. Se você medir os steps no menu de diagnóstico e vir a EXVA travada em um extremo (0 ou máximo) por muito tempo, desconfie imediatamente de carga de refrigerante incorreta ou bobina/mecanismo emperrado!</p>`,
      'Outdoor Fan Control — Velocidade dos Ventiladores DC': `
<p><strong>Não se assuste com ventilador externo rodando devagar em dia ameno!</strong> Muita gente vê o ventilador externo da ODU rodando bem lentinho numa manhã de 20 °C e acha que o motor está morrendo. É o contrário: se o ventilador soprasse no máximo no frio, a pressão de condensação despencaria tanto que faltaria diferencial de pressão para empurrar refrigerante até o 10º andar! O controle dos ventiladores DC segura a pressão de condensação exatamente no ponto ideal para o sistema funcionar o ano inteiro.</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Ventilador "Lento" Que Quase Foi Trocado À Toa</h4>
  <p>Numa manhã fria de inverno com apenas duas salas pedindo ar-condicionado para resfriar servidores, o ventilador DC da condensadora girava em baixa rotação controlando a pressão de condensação. O técnico despreparado ia condenar o Fan Module! Ao acompanhar a pressão de alta no manifold e os parâmetros no menu da Main PCB, comprovou-se que a máquina estava regulando a pressão com perfeição cirúrgica.</p>
</div>
<ol>
  <li>Acompanhe sempre a frequência do compressor (Hz) junto com a demanda real das salas (Thermo ON) e as pressões de alta e baixa.</li>
  <li>Verifique a modulação da EXVA e dos ventiladores DC no menu de diagnóstico antes de condenar qualquer atuador.</li>
  <li>Respeite o tempo de estabilização (15 a 20 minutos em carga constante) antes de anotar leituras definitivas de comissionamento ou laudo.</li>
</ol>
<blockquote>“Sistemas bem projetados usam histerese e rampas assimétricas para amortecer oscilações — o bom controle sabe acelerar com calma e frear com firmeza.”</blockquote>`,
  },

  '03-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Proteção em Camadas: O Sistema Avisa Três Vezes Antes de Travar!</h2>
<p>Se você entender este único tópico de verdade, já vai se destacar de 90% dos técnicos de campo do Brasil. A engenharia do <strong>TVR Pro CO 380V</strong> não desliga a máquina no primeiro susto — e também não deixa o compressor queimar por teimosia. Ela opera como uma fortaleza com <strong>camadas progressivas de defesa</strong>:</p>
<ul>
  <li><strong>Camada 1 (Autocorreção Silenciosa):</strong> a placa reduz frequência do compressor, acelera ventilador ou abre válvula auxiliar (como a <strong>SV2</strong> a 100 °C na descarga!) tentando resolver o estresse sem parar a climatização do cliente.</li>
  <li><strong>Camada 2 (Parada Temporária de Proteção — ex.: P1, P2, P4, PL):</strong> o limite foi ultrapassado, então o compressor desliga para esfriar/equalizar e tenta voltar sozinho quando a física normalizar.</li>
  <li><strong>Camada 3 (Travamento Definitivo — Latching Errors H5, H6, C7):</strong> se o mesmo perigo se repete <strong>3 vezes dentro da janela crítica</strong> (60 min para P2→H5; 100 min para P4→H6 e PL→C7), o sistema tranca a porta de vez! Ele está te gritando: <em>"Chega! Já tentei salvar esse compressor três vezes hoje e ninguém veio resolver o problema — agora só volta com reinício manual de um humano responsável!"</em>.</li>
</ul>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Resetar H5, H6 ou C7 Sem Investigar é Crime Técnico</h4>
  <p>Quando o painel trava em <strong>H5</strong>, <strong>H6</strong> ou <strong>C7</strong>, a pior coisa que alguém pode fazer é baixar o disjuntor, contar até 30, religar e ir embora feliz porque o erro sumiu da tela! O erro só sumiu porque você zerou o contador — daqui a 40 minutos a máquina vai sofrer mais 3 pancadas seguidas até destruir o compressor ou o módulo Inverter.</p>
</div>`,
    notasPorBloco: {
      'Inverter Module Protection (xH4 / PL → C7)': `
<p><strong>Leitura cirúrgica dos 3 níveis térmicos do Inverter (74 °C → 79 °C → C7):</strong> repare como a placa te dá um mapa de ouro. Se o módulo está apenas reduzindo frequência acima de 74 °C (Nível 1), pode ser sujeira no dissipador de alumínio, pasta térmica ressecada, tampa da caixa elétrica aberta (matando o túnel de vento!) ou temperatura ambiente sufocante na casa de máquinas. Resolver no Nível 1 ou no primeiro <strong>PL</strong> (79 °C) custa limpeza e ajuste; ignorar até virar <strong>C7</strong> repetido custa o módulo Inverter inteiro!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Limite de Corrente Que Só Bate Quando Você Sabe o Modelo do Compressor</h4>
  <p>No erro de sobrecorrente <strong>xH4(xL0)</strong>, olhar o alicate amperímetro sem saber se o compressor interno é <strong>LNB53 (limite 48,5 A)</strong> ou <strong>LNB65 (limite 59 A)</strong> é medir sem régua! Sempre confira a etiqueta física do compressor e compare a corrente real nas três fases antes de condenar o módulo Inverter.</p>
</div>
<ol>
  <li>Diante de <strong>H5 (3× P2 em 60 min)</strong>: conecte o manifold antes do reset — verifique se falta refrigerante/vazamento ou se há restrição severa!</li>
  <li>Diante de <strong>H6 (3× P4 em 100 min)</strong>: investigue por que a descarga passou de 120 °C mesmo após a SV2 abrir a 100 °C (carga baixa, condensação ruim ou EEV restrita).</li>
  <li>Diante de <strong>C7 (3× PL em 100 min)</strong>: audite ventilação da caixa elétrica, dissipador do Inverter, pasta térmica, tensão 380V e corrente real do compressor!</li>
</ol>
<blockquote>“Quando múltiplas camadas de proteção falham em sequência até o travamento final, desligar o disjuntor sem tratar a causa é assinar o atestado de óbito do compressor.”</blockquote>`,
  },

  '03-04': {
    abertura: `
<h2>Guia de Bancada do Simon — Não Conserte o Que Está Funcionando Para Salvar a Máquina!</h2>
<p>Existe um fenômeno engraçado — e caríssimo — na manutenção de VRF: o chamado técnico disparado porque a máquina está fazendo <strong>exatamente o que a engenharia projetou para mantê-la viva!</strong></p>
<p>Veja três cenas que acontecem toda semana em prédios com TVR Pro CO 380V: (1) o display acende <strong>"d0"</strong> e alguém liga desesperado achando que é código de erro (não é! É o <strong>Oil Return Operation</strong> resgatando o óleo da rede!); (2) uma evaporadora desligada (em standby) faz um chiadinho leve de gás passando e a dona da sala acha que está "vazando gás" (é a EXV dela abrindo exatamente para <strong>300 steps</strong> com ventilador desligado para lavar o óleo acumulado!); (3) num sistema de 3 módulos, o técnico vê o <strong>Slave 1</strong> partir antes do <strong>Master</strong> e acha que a placa ficou maluca (é o <strong>Duty Cycling</strong> rotacionando a prioridade para equalizar óleo e desgaste sem mudar os endereços!).</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Timer do Retorno de Óleo Tem Memória de Elefante</h4>
  <p>Lembre-se do detalhe que pega todo mundo em prova e em campo: o primeiro Oil Return dispara em <strong>140 minutos acumulados</strong> (e os seguintes a cada <strong>8 horas acumuladas</strong>). Se o sistema rodou 60 minutos de manhã, parou pro almoço e rodou mais 80 minutos à tarde, o relógio interno soma <code>60 + 80 = 140 min</code> e dispara o "d0"! Ele não zera quando você desliga o controle remoto.</p>
</div>`,
    notasPorBloco: {
      'Controle ODU durante Oil Return (Table 3-6.1)': `
<p><strong>Por que o compressor trava em frequência fixa e a EXVA vai para 480 steps?</strong> Porque arrastar óleo lubrificante de volta por centenas de metros de cobre exige velocidade mínima garantida de gás! Se o compressor continuasse modulando bem baixinho pela carga leve do prédio, o óleo jamais venceria a gravidade e o atrito. A frequência fixa + EXVA travada em <strong>480 steps</strong> cria a "onda de lavagem" controlada que limpa as paredes dos tubos e devolve o lubrificante ao cárter.</p>`,
      'Comparação: EXVA Position por Modo de Operação': `
<p><strong>O mapa dos steps da EXVA na ponta da língua:</strong> memorizar essa comparação rápida transforma o menu de diagnóstico da placa num verdadeiro raio-X! Viu <strong>EXVA = 2112 steps</strong> com compressor parado? Standby saudável! Viu <strong>EXVA = 480 steps</strong> com <strong>"d0"</strong> no display e IDUs em standby marcando <strong>300 steps</strong> com fan OFF? Retorno de óleo em plena execução — não toque no disjuntor, tome um café e deixe a máquina terminar o banho de óleo dela!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Erro de Desligar o "d0" Achando Que Era Defeito</h4>
  <p>Em um hotel de grande porte, o porteiro via "d0" piscando no painel técnico, ouvia a tubulação acelerar por alguns minutos e desligava a chave geral toda noite "para não queimar o ar". Dois meses depois, o compressor travou por falta de óleo! Explicar o código <strong>d0</strong> (e colar uma etiqueta discreta "d0 = Retorno Automático de Óleo — NÃO DESLIGAR" na porta do quadro) evita esse desastre para sempre.</p>
</div>
<ol>
  <li><strong>Viu "d0" no display?</strong> Respire aliviado: é Retorno de Óleo (140 min iniciais, depois a cada 8h acumuladas) — jamais desligue o disjuntor durante o ciclo!</li>
  <li><strong>Viu Slave 1 ou Slave 2 ligar antes do Master?</strong> É o Duty Cycling rotacionando prioridade operacional — os endereços na PCB continuam intactos (Master segue sendo Master de comunicação!).</li>
  <li><strong>Viu chiado leve em IDU desligada durante "d0"?</strong> Normalíssimo: fan OFF + EXV em 300 steps arrastando óleo de volta para a condensadora.</li>
</ol>
<blockquote>“A pior intervenção em engenharia é tratar uma rotina saudável de autocontrole como anomalia — quem mexe no que o sistema faz para se proteger fabrica a quebra.”</blockquote>`,
  },
};

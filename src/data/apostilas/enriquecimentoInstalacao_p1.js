// src/data/apostilas/enriquecimentoInstalacao_p1.js
// Enriquecimento integral no Padrão Simon (detalhado, bem-humorado, sincero, prático,
// didático e filosófico) para as 11 primeiras aulas de Instalação HVAC (apresentacao a 03-03).

export const ENRIQUECIMENTO_INSTALACAO_P1 = {
  apresentacao: {
    abertura: `
<h2>Guia de Bancada do Simon — Bem-Vindo Ao Fim do "Sempre Fiz Assim e Nunca Deu Nada"</h2>
<p>Antes de mergulhar nos 7 módulos desta apostila, vamos fazer um pacto de sinceridade de oficina: no mercado de ar-condicionado existem dois tipos de profissional. O primeiro chega na obra sem vacuômetro, sem nitrogênio, sem balança e sem torquímetro — faz um serviço que "gela na sexta-feira", cobra barato, passa os meses seguintes bloqueando cliente no WhatsApp e vive correndo atrás de retorno sem ganhar dinheiro. O segundo entende a física invisível por trás do cobre, mede cada parâmetro com rigor, entrega laudo digital e tem agenda cheia o ano inteiro cobrando o que o trabalho realmente vale!</p>
<p>Esta apostila integral foi construída para te levar — sem atalho mentiroso e sem enrolação acadêmica — para o segundo grupo. Aqui você tem a <strong>teoria profunda explicada na língua do campo</strong>, os números exatos que a física exige e o motivo real pelo qual cada detalhe acima do forro de gesso decide a vida útil da máquina.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Como Estudar Esta Apostila Para Rendimento Máximo</h4>
  <p>Não tente decorar números soltos como se fosse prova de colégio! A cada módulo, pergunte três coisas: <strong>(1) qual fenômeno físico está acontecendo aqui? (2) qual ferramenta da minha maleta prova isso em campo? (3) o que acontece 6 meses depois se alguém pular essa etapa na pressa?</strong> Quem responde essas três perguntas nunca mais esquece uma norma!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo &amp; Filosofia da Formação</h2>
<div class="infobox-dor">
  <h4>🔥 A Diferença Entre "Funcionar Hoje" e "Durar 15 Anos"</h4>
  <p>Quase toda gambiarra em HVAC sobrevive às primeiras 24 horas: solda sem nitrogênio gela no primeiro dia; vácuo mal feito no relógio de pulso gela na primeira semana; fio flexível sem terminal funciona até o primeiro verão forte. A engenharia de elite existe justamente para vencer o teste do tempo, quando você não está mais com a escada encostada na parede.</p>
</div>
<blockquote>“Aristóteles na obra: excelência é o hábito que sobrevive trancado acima do forro depois que a escada vai embora.”</blockquote>`,
  },

  '01-01': {
    abertura: `
<h2>Guia de Bancada do Simon — O Segredo Que Ninguém Te Contou: "Frio" Não Existe!</h2>
<p>Quer derrubar 80% das confusões de diagnóstico logo na primeira aula? Rasgue a ideia de que ar-condicionado é uma "fábrica de frio"! Na física do universo, <strong>frio não existe como substância — frio é apenas a ausência de calor</strong>. Um ar-condicionado é, na verdade, uma <strong>bomba transportadora de calor</strong>: ele entra na sala com uma esponja química gelada (o refrigerante fervendo no evaporador), enxuga o calor do ambiente e leva esse calor de carona lá para fora para despejar na rua pelo condensador!</p>
<p>Parece uma frase bonitinha de sala de aula, mas pense no impacto brutal disso na bancada: toda vez que um cliente reclama que <em>"a máquina não tá gelando"</em>, você para de chutar "falta gás" e faz a única pergunta científica que importa: <strong>onde o transporte de calor travou? Na hora de absorver calor na sala (evaporador/ar), na hora de bombear (compressor/expansão) ou na hora de jogar calor fora na rua (condensador)?</strong></p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Analogia do Táxi de Calor</h4>
  <p>Imagine o fluido refrigerante como uma frota de táxis rodando em círculo fechado: ele entra no evaporador vazio e gelado para pegar passageiros (o calor da sala), pega a rodovia de alta pressão no compressor para ficar ainda mais quente que o ar da rua (afinal calor só viaja do quente pro frio!) e desembarca os passageiros lá fora no condensador antes de voltar pela válvula de expansão!</p>
</div>`,
    notasPorBloco: {
      'Refrigerantes A2L e Misturas Zeotrópicas': `
<p><strong>Por que este detalhe já entra na Aula 1?</strong> Porque o mundo dos fluidos mudou de vez! Quem ainda acha que "gás é tudo igual, só abrir o cilindro em pé e mandar pra dentro" destrói instantaneamente uma mistura zeotrópica (como o R-454B) por fracionamento — mandando o componente mais volátil primeiro e deixando uma receita química estragada na máquina e no cilindro. Desde a primeira aula, grave no osso: <strong>mistura se carrega em fase líquida e pesada na balança!</strong></p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Defeito de Gás" Que Era Apenas Uma Condensadora Afogada no Sol</h4>
  <p>Numa loja de rua, o técnico colocou gás duas vezes porque a sala não gelava — até disparar alta pressão e travar o compressor! O problema? A condensadora estava trancada numa caixa de alvenaria sem saída de ar, reciclando ar a 58 °C. Se o calor não consegue sair lá fora (2ª Lei da Termodinâmica!), não adianta botar mais "táxis" na pista — você só piora o engarrafamento!</p>
</div>
<ol>
  <li>Sempre diagnostique nos <strong>4 Pilares</strong>: Compressor (bombeia e eleva pressão/temperatura), Condensador (rejeita calor), Expansão (derruba pressão e dosa fluxo), Evaporador (absorve calor fervendo o líquido).</li>
  <li>Se o tubo de descarga está pelando e o condensador sujo/abafado, limpe e ventile antes de pensar em refrigerante.</li>
  <li>Enxergue a mudança de fase (evaporação e condensação) como o verdadeiro motor do transporte de energia — é no calor latente que mora a potência real da máquina!</li>
</ol>
<blockquote>“Ninguém fabrica o frio: somos artesãos pagos para vencer a entropia com respeito absoluto às leis da termodinâmica.”</blockquote>`,
  },

  '01-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Aposentando o "Mãozômetro" Para Sempre</h2>
<p>Confessa aqui entre nós: você já viu (ou já foi!) o técnico que encosta a palma da mão no tubo de cobre da sucção, faz cara de filósofo pensativo, olha o ponteiro do manifold tremendo e decreta: <em>"Ó, tá suando bonito, pode fechar que tá perfeito!"</em>. Pois bem: o "mãozômetro" tem precisão de ±10 °C — exatamente a margem entre uma máquina rodando no auge da eficiência e um compressor bebendo refrigerante líquido pelas costas até estourar as palhetas ou espirais!</p>
<p>Nesta aula você domina os <strong>dois exames de sangue definitivos de qualquer sistema frigorífico</strong>: <strong>Sobreaquecimento (SH)</strong> — que garante que só chega 100% vapor seco na sucção do compressor — e <strong>Subarrefecimento (SC)</strong> — que garante uma coluna 100% líquida e densa batendo na porta do dispositivo de expansão. Somados ao fluxo de ar (CFM) e ao ΔT, eles tornam o chutômetro completamente obsoleto!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Regra de Ouro Que Salva Todo Diagnóstico</h4>
  <p><strong>Orifício Fixo / Capilar?</strong> Ajuste e valide pelo <strong>Sobreaquecimento (SH)</strong>! <strong>Válvula de Expansão Termostática (TXV) ou Eletrônica (EEV)?</strong> A válvula controla o SH sozinha — então você julga a carga de fluido pelo <strong>Subarrefecimento (SC)</strong>! Misturar essas duas regras faz o cara injetar 1 kg de gás a mais num sistema com TXV tentando baixar um SH que era na verdade falta de fluxo ou válvula restrita!</p>
</div>`,
    notasPorBloco: {
      'Parte IV: A Anomalia Microcanal': `
<p><strong>Atenção redobrada em campo com condensadores microcanal:</strong> por terem volume interno minúsculo comparado às serpentinas tradicionais de tubo/aleta, sistemas microcanal são ultra-sensíveis a poucos gramas de erro na carga — qualquer "chorinho" de excesso faz o subarrefecimento e a pressão de alta dispararem de uma vez! Em microcanal, <strong>balança digital calibrada</strong> e limpeza suave (jamais jato de alta pressão dobrando aletas nem ácido corrosivo!) são lei absoluta.</p>`,
      'Parte VI: Gases Não-Condensáveis (NCGs)': `
<p><strong>Como desmascarar ar (NCG) preso dentro do sistema em 3 minutos:</strong> desligue a máquina, deixe equalizar completamente com a temperatura ambiente (até o cobre e o ar ficarem na mesma temperatura), leia a pressão estática no manifold e compare com a tabela P-T do refrigerante para aquela temperatura ambiente exata! Se a pressão medida estiver significativamente <strong>acima</strong> da pressão de saturação tabelada (por exemplo, +15 ou +30 psi acima!), parabéns — tem ar/nitrogênio (gás não-condensável) preso lá dentro ocupando espaço no condensador e roubando eficiência! Remédio único: recolher, corrigir a causa, evacuar abaixo de 500 mícrons e recarregar fluido virgem na balança.</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Falta de Gás" Que Na Verdade Era Filtro Entupido e Baixo CFM</h4>
  <p>Antes de sacar o manifold ao ver SH baixo e sucção fria demais, olhe o fluxo de ar (<strong>Parte VII</strong>)! Com menos de ~350–400 CFM por tonelada (filtro entupido, turbina imunda ou velocidade baixa), o ar não entrega calor suficiente para evaporar todo o líquido — o SH despenca, o evaporador congela e o técnico que mede só pressão sem checar o ar acaba cometendo o erro duplo de mexer na carga!</p>
</div>
<ol>
  <li><strong>Sempre cheque o fluxo de ar primeiro</strong> (filtros, serpentina, turbina, ΔT) antes de julgar a carga frigorífica.</li>
  <li>Isole sempre o termopar de contato no cobre limpo (a ~15 cm da entrada do compressor para SH e na saída do condensador para SC) — sensor sem isolamento lê o calor da rua e mente 4 °C!</li>
  <li>Use a <strong>Matriz dos 4 Quadrantes (SH × SC)</strong> para separar cientificamente falta de carga, excesso de carga, restrição na linha de líquido e falha de troca térmica.</li>
</ol>
<blockquote>“Lord Kelvin na bancada: sensação na palma da mão é opinião; sonda isolada no cobre é ciência.”</blockquote>`,
  },

  '01-03': {
    abertura: `
<h2>Guia de Bancada do Simon — A Nova Era Química do HVAC/R (Sem Medo e Sem Improviso!)</h2>
<p>Esta é uma das aulas mais estratégicas de todo o curso — porque separa quem vai liderar o mercado nos próximos 15 anos de quem vai ficar parado no passado reclamando que "no tempo do R-22 tudo era mais fácil". Com a <strong>Emenda Kigali</strong> e as metas globais de eliminação de HFCs de alto GWP, o setor migrou de vez para os <strong>fluidos A2L (levemente inflamáveis)</strong> como o <strong>R-32</strong> e o <strong>R-454B</strong> — acompanhados de óleos sintéticos altamente reativos como <strong>POE</strong> e <strong>PVE</strong>.</p>
<p>Esqueça o terrorismo sensacionalista de grupo de WhatsApp dizendo que "R-32 explode igual botijão de cozinha" — e esqueça também o relaxo perigoso de tratar A2L como se fosse R-410A velho! Aqui você vai entender nos mínimos detalhes a química real, as diferenças práticas entre <strong>R-410A, R-32 e R-454B</strong>, por que <strong>POE e PVE</strong> se comportam de jeitos opostos diante da umidade, e como trabalhar com segurança cirúrgica e ferramentas certificadas A2L.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Segredo Químico Que Pouca Gente Domina</h4>
  <p>Todo técnico ouve falar de "óleo POE" e "óleo PVE", mas quase ninguém sabe responder na lata: <em>"Se o PVE absorve ainda mais água que o POE (até 6.500 ppm!), por que os engenheiros de VRF adoram o PVE?"</em>. A resposta está na ligação química! O POE tem ligação <strong>éster</strong> (sofre hidrólise e vira ácido corrosivo que come o verniz do compressor!); o PVE tem ligação <strong>éter</strong> (<strong>risco zero de hidrólise ácida!</strong>) — mas atenção: água livre no PVE ainda congela na micro-agulha da EEV, então vácuo profundo continua inegociável!</p>
</div>`,
    notasPorBloco: {
      'Parte I: Perfis Termodinâmicos dos Refrigerantes Modernos': `
<div class="infobox-cafe">
  <h4>🔍 Tradução de Campo — R-410A vs. R-32 vs. R-454B na Hora do Serviço</h4>
  <p>Na prática da sua bancada, olhe o que realmente muda entre os três: o <strong>R-32</strong> é componente único (puro, glide zero!) — se houver um pequeno vazamento em uma máquina de R-32, o gás restante não muda de composição química, mas lembre-se que ele trabalha com <strong>temperatura de descarga naturalmente mais alta</strong> (cuidado com superaquecimento excessivo!). Já o <strong>R-454B</strong> é uma mistura zeotrópica (R-32 + R-1234yf) com glide mensurável e GWP baixíssimo (~466): <strong>jamais carregue em fase vapor</strong> e use sempre tabela de ponto de bolha (<em>bubble</em>) para Sub-resfriamento e ponto de orvalho (<em>dew</em>) para Sobreaquecimento!</p>
</div>`,
      'Parte II: Química de Lubrificação — Óleos Sintéticos': `
<p><strong>Aprofundamento prático na batalha POE × PVE:</strong> se você abrir uma lata de óleo <strong>POE (Polyolester)</strong> na oficina úmida e deixar destampada por meia hora enquanto vai tomar café, ela já absorveu umidade atmosférica suficiente para disparar a reação de <strong>hidrólise</strong> assim que o compressor aquecer em operação: <code>Óleo Éster + Água + Calor → Ácidos Carboxílicos + Álcool</code>. Esse ácido invisível ataca o esmalte isolante das bobinas do estator, libera íons de cobre que se depositam nos mancais (<em>copper plating</em>) e mata o compressor silenciosamente em meses! Já o <strong>PVE (Polyvinyl Ether)</strong>, adotado em peso em mini-splits inverter e VRFs modernos, troca o grupo éster pela <strong>ligação éter</strong> — eliminando a hidrólise ácida e oferecendo excelente miscibilidade com o refrigerante. Contudo, como o PVE é extremamente higroscópico (absorve até ~6.500 ppm!), deixar umidade dentro do sistema provoca formação de cristais de gelo exatamente no orifício de expansão da EEV/TXV e corrosão metálica. Resumo sincero de bancada: <strong>POE odeia água porque vira ácido; PVE não vira ácido, mas trava a expansão e sofre com umidade — nos dois casos, frasco lacrado e vácuo digital abaixo de 500 mícrons são sagrados!</strong></p>`,
      'Parte III: Protocolos Elite de Evacuação e Desidratação': `
<p><strong>Por que uma bomba de vácuo gigante demais pode te sabotar (Armadilha da Sublimação / Flash Freezing):</strong> parece contraintuitivo, mas puxar vácuo rápido demais num sistema encharcado de água líquida faz a água perder tanto calor latente ao ferver rapidamente que <strong>o restante da água congela em gelo sólido dentro do tubo!</strong> E gelo demora uma eternidade para sublimar — enganando o técnico no teste de estagnação. Solução de elite: <strong>evacuação escalonada / Triple Evacuation com quebra de vácuo por Nitrogênio Seco</strong> (trazendo calor sensível e varrendo a umidade antes do puxão final abaixo de 500 mícrons)!</p>`,
      'Parte IV: Arquitetura de Segurança Ativa A2L': `
<p><strong>Entendendo a lógica da classe A2L sem mito nem descuido:</strong> na classificação ASHRAE 34, <strong>"A"</strong> significa baixa toxicidade e <strong>"2L"</strong> significa levemente inflamável com baixíssima velocidade de propagação de chama (&lt; 10 cm/s) — muito mais seguro que um hidrocarboneto A3 (como propano R-290), mas exigindo respeito real em ambientes fechados! É por isso que os sistemas A2L modernos integram <strong>RDS (Refrigerant Detection Systems)</strong>: se o sensor detectar concentração crítica de vazamento, a placa executa a mitigação automática em 4 passos (corta compressor/fontes de ignição, liga o ventilador interno para diluir a concentração abaixo do limite inferior de inflamabilidade LFL, fecha válvulas de isolamento quando presentes e dispara alarme). <strong>Nunca faça "jumper" nem desative um sensor RDS</strong> — isso configura responsabilidade civil e criminal gravíssima!</p>`,
      'Parte V: Ferramentas Especializadas A2L': `
<p><strong>Por que o cilindro A2L tem rosca esquerda (reversa) e a bomba precisa ser Spark-Proof?</strong> A rosca reversa (esquerdista, identificada por entalhes visuais na porca e faixa vermelha no ombro do cilindro) é um dispositivo mecânico <em>poka-yoke</em> à prova de distração: impede fisicamente você de misturar acidentalmente um fluido inflamável A2L numa mangueira ou equipamento de A1 sem o adaptador consciente! Já a <strong>bomba de vácuo e a recolhedora Spark-Proof (à prova de faísca / sem escovas e com chaves seladas)</strong> garantem que nenhum centelhamento interno no relé de partida da bomba encontre uma nuvem concentrada de R-32 ou R-454B saindo pela descarga da bomba — segurança real que custa muito menos do que um acidente em obra!</p>`,
      'Parte VI: Conformidade Regulatória Global': `
<p><strong>O que a legislação internacional (EPA 608 / F-Gas / Kigali) ensina para o profissional brasileiro:</strong> o Brasil é signatário do Protocolo de Montreal e da Emenda Kigali, e a fiscalização ambiental (IBAMA / normas ABNT) aperta ano após ano. Soltar fluido refrigerante na atmosfera ("dar uma aliviadinha no ar") deixou de ser apenas crime ambiental — hoje é atestado público de amadorismo diante de clientes corporativos com metas ESG! Trabalhar com <strong>recolhedora, cilindro de recolhimento dedicado, balança e registro de massa recuperada/carregada</strong> abre as portas dos maiores contratos industriais e hospitalares do país.</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Erro Que Estraga Dois Cilindros e Um Compressor no Mesmo Dia</h4>
  <p>Carregar <strong>R-454B</strong> com o cilindro em pé na fase vapor parece inofensivo, mas o R-32 escapa mais rápido que o R-1234yf. Você entrega um coquetel desequilibrado para a máquina (mudando pressões, capacidade e até o perfil de segurança!) e o que sobra dentro do cilindro caro também perdeu a proporção de fábrica! Em misturas zeotrópicas, <strong>carga 100% em fase líquida</strong> é mandamento inegociável.</p>
</div>
<ol>
  <li>Identifique sempre o fluido (<strong>R-410A, R-32, R-454B</strong>) e o óleo (<strong>POE vs. PVE</strong>) antes de abrir qualquer conexão — jamais misture fluidos ou óleos incompatíveis!</li>
  <li>Em fluidos <strong>A2L</strong>, use obrigatoriamente ferramentas certificadas <strong>Spark-Proof</strong>, adaptador de <strong>rosca reversa</strong>, ambiente ventilado e <strong>zero chama aberta</strong> enquanto houver refrigerante no circuito.</li>
  <li>Proteja a química do sistema com vácuo digital profundo (&lt; 500 mícrons) e jamais desative sensores de detecção RDS.</li>
</ol>
<blockquote>“Lavoisier na bancada: nada some no circuito — cada gota de umidade e cada grama de fluido cobram sua conta.”</blockquote>`,
  },

  '01-04': {
    abertura: `
<h2>Guia de Bancada do Simon — Ferramenta Digital Não é Luxo; É Seu Olho Contra a Autoilusão</h2>
<p>Vamos ser sinceros sobre um hábito perigoso da nossa profissão: o ser humano adora acreditar no que quer ver! Se está dando 17h45 de uma sexta-feira, o técnico olha pro manômetro analógico antigo (aquele de ponteiro que nem marca mícrons, só tem uma faixa verde de "-30 inHg"), vê o ponteiro encostado no pino e diz pra si mesmo: <em>"Beleza, deu vácuo, bora soltar o gás e ir embora!"</em>.</p>
<p>A física não liga pro seu relógio de pulso nem pro seu cansaço! Entre <strong>-29,9 inHg</strong> no relógio analógico (onde o ponteiro já parece no zero!) e os <strong>500 mícrons reais</strong> de um vacuômetro digital existe um abismo gigantesco — ainda há ar e umidade suficientes ali dentro para iniciar a hidrólise do óleo POE e arruinar a eficiência da máquina! Nesta aula você entende por que <strong>instrumentação digital calibrada + segurança LOTO/EPI</strong> são a armadura indispensável do técnico moderno.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O "Vazamento Fantasma" Que Engana Até Veterano</h4>
  <p>Sabe quando você fecha o registro da bomba e o vacuômetro sobe rápido de 400 para 1.800 mícrons e depois estabiliza? <strong>Vazamento ou umidade?</strong> A resposta está no comportamento da curva! Se sobe e <strong>estabiliza num patamar</strong>, é umidade evaporando (o sistema ainda está molhado — continue desidratando!). Se sobe <strong>continuamente sem nunca parar</strong> rumo à pressão atmosférica, é <strong>vazamento real</strong> — pare o vácuo e volte para a pressurização com nitrogênio!</p>
</div>`,
    notasPorBloco: {
      '1. A Obsolescência da Instrumentação Analógica': `
<p><strong>A matemática brutal do ponteiro analógico:</strong> um manômetro composto comum tem resolução na casa de ~25.000 mícrons (1 polegada de mercúrio equivale a 25.400 mícrons!). Tentar enxergar <strong>500 mícrons</strong> num ponteiro analógico é literalmente igual a tentar medir a espessura de um fio de cabelo usando uma trena de pedreiro de 5 metros! O manifold digital + vacuômetro digital independente conectado no ponto certo não é "ostentação de Instagram" — é a única forma fisicamente possível de enxergar o que está acontecendo lá dentro.</p>`,
      '4. Gases Não-Condensáveis (NCGs) e Perda de Eficiência': `
<p><strong>Quanto custa "uma pitadinha de ar" deixada dentro do tubo?</strong> O ar não condensa nas temperaturas do condensador — ele se acumula na parte superior das serpentinas, bloqueando área real de troca térmica, elevando a pressão e a temperatura de descarga, aumentando o consumo de energia em kW e acelerando a degradação térmica do óleo! Pior: o cliente nunca sabe por que a conta de luz veio mais alta todo mês — mas a física cobra a fatura com juros!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Choque de "Só Um Fiozinho" Sem Cadeado LOTO</h4>
  <p>Num prédio comercial, o técnico baixou o disjuntor no quadro do corredor sem trancar nem etiquetar (sem <strong>LOTO — Lockout/Tagout</strong>). Cinco minutos depois, o zelador passou pelo corredor, viu o disjuntor "caído", achou que tinha desarmado à toa e ligou de volta enquanto o técnico estava com a mão dentro do painel da condensadora! Cadeado LOTO + etiqueta nominal + teste de ausência de tensão custam R$ 40 e salvam sua vida.</p>
</div>
<ol>
  <li>Aposente o vácuo "por tempo" ou "por ponteiro analógico": valide sempre com <strong>vacuômetro digital &lt; 500 mícrons</strong> e teste de estagnação.</li>
  <li>Aplique <strong>LOTO + teste de ausência de tensão + EPIs</strong> em toda intervenção elétrica e mecânica.</li>
  <li>Calibre e proteja seus instrumentos digitais — eles são a prova científica que justifica seu preço e blinda sua garantia.</li>
</ol>
<blockquote>“Richard Feynman em campo: ferramenta digital e cadeado LOTO existem porque nossa própria pressa adora nos enganar.”</blockquote>`,
  },

  '02-01': {
    abertura: `
<h2>Guia de Bancada do Simon — A "Regra dos 600 BTU/m²" é o Inimigo Silencioso do Conforto</h2>
<p>Chegou a hora de destruir o mito mais caro da climatização brasileira: aquela conta de padaria de <em>"multiplica a metragem quadrada por 600 ou 800 BTU/h, arredonda pra cima 'pra sobrar' e tá resolvido!"</em>. Vamos falar a verdade nua e crua: <strong>ar-condicionado grande demais para o ambiente é quase tão ruim quanto ar-condicionado pequeno demais!</strong></p>
<p>Quando você superdimensiona uma máquina por medo ou preguiça de calcular a carga térmica (Manual J / ISO 52016-1), ela entra na sala como um trator, despenca a temperatura do termostato em 4 minutos (<em>calor sensível</em>) e desliga antes de ter tempo de condensar a umidade do ar na serpentina (<em>calor latente</em>)! O resultado? A sala fica a 21 °C, mas com 75% de umidade relativa — aquela sensação horrível de <strong>"porão frio e pegajoso"</strong>, com cheiro de mofo, consumo alto de partida e vida útil cortada pela metade por ciclos curtos (<em>short-cycling</em>)!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Dois Quartos de 20 m² Podem Ter Cargas Completamente Opostas!</h4>
  <p>Pense bem: o Quarto A tem 20 m², janela pequena voltada pro sul, andar intermediário com sombra e 1 pessoa dormindo. O Quarto B tem exatamente os mesmos 20 m², mas é cobertura com laje no sol, vitrine de vidro voltada pro poente (oeste!), 4 pessoas e equipamentos eletrônicos! Quem joga "600 BTU/m²" nos dois erra feio nos dois: congela o Quarto A em ciclos curtos e deixa o Quarto B suando às 15h!</p>
</div>`,
    notasPorBloco: {
      '1.2 A Umidade e a Sensação de "Frio e Úmido"': `
<p><strong>A ciência da desumidificação no dia a dia:</strong> o corpo humano sente conforto real quando a temperatura está entre 22–24 °C <strong>E</strong> a umidade relativa fica entre 40% e 60%. Para a evaporadora remover água do ar, a serpentina precisa rodar continuamente abaixo do ponto de orvalho por tempo suficiente (ciclos longos e estáveis!). Máquina superdimensionada trabalha 5 minutos e descansa 15 — o ar esfria, a umidade fica, e o cliente reclama que o ar "não rende" e vive abaixando o controle pra 17 °C tentando se livrar do abafamento!</p>`,
      '2. Evolução Normativa: Manual J e ISO 52016-1': `
<p><strong>Como aplicar precisão sem virar refém de planilha infinita:</strong> levantar os dados reais do envelope (orientação solar N/S/L/O, área e tipo de vidro, isolamento de teto/cobertura, taxa de infiltração de ar externo, número real de ocupantes e dissipação de equipamentos/iluminação) leva 15 minutos numa visita técnica bem feita — e gera uma proposta com <strong>memória de cálculo profissional</strong> que esmaga qualquer concorrente que só mediu o quarto "a passos"!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Restaurante Com 4 Máquinas Gigantes Onde as Paredes Pingavam Água</h4>
  <p>Para "não correr risco de faltar gelo", venderam 40% a mais de capacidade do que o cálculo térmico pedia — e sem renovação controlada. Nas noites de meia ocupação, os aparelhos ligavam e desligavam em ciclos curtíssimos, o salão ficava gelado porém encharcado de umidade e as paredes começaram a suar e mofar. Corrigir carga e trabalhar com equipamentos modulantes bem dimensionados (Manual S) resolveu o conforto e derrubou a conta de luz!</p>
</div>
<ol>
  <li>Abandone a "regra de bolso por m²": avalie sempre <strong>sol/vidro (radiação), cobertura, ocupação, equipamentos e renovação de ar</strong>.</li>
  <li>Lembre-se do equilíbrio entre <strong>calor sensível (temperatura)</strong> e <strong>calor latente (umidade)</strong> — superdimensionar destrói a desumidificação!</li>
  <li>Use a memória de cálculo térmica como arma comercial na proposta: o cliente confia em quem calcula, não em quem chuta.</li>
</ol>
<blockquote>“W. Edwards Deming no projeto: conforto térmico invisível nasce nos dados do Manual J/S, nunca na ‘regra de bolso’.”</blockquote>`,
  },

  '02-02': {
    abertura: `
<h2>Guia de Bancada do Simon — O Ar-Condicionado Precisa Respirar, Não Tremular e Ter Espaço Para Médico!</h2>
<p>Tem uma cena que todo técnico de manutenção odeia com todas as forças: você chega pra dar manutenção numa condensadora e descobre que o instalador original enfiou a máquina num nicho de concreto apertadíssimo, encostada na parede, sem amortecedor de vibração e a 10 centímetros de uma grade decorativa fechada porque <em>"o arquiteto não queria ver a máquina"</em>. Resultado: a máquina sufoca no próprio ar quente, faz a laje inteira vibrar como caixa de som e exige desmontar metade da fachada só para trocar um capacitor!</p>
<p>Nesta aula você aprende a projetar o <strong>posicionamento físico como um engenheiro</strong>: aerodinâmica contra curto-circuito térmico, desacoplamento acústico real (molas/coxins corretos) e mentalidade de <strong>Serviceability</strong> — porque quem instala pensando em quem vai fazer manutenção no futuro constrói uma máquina que dura o dobro!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Conta Oculta do Curto-Circuito de Ar</h4>
  <p>Quando o ar quente de 45 °C que sai do ventilador da condensadora bate num muro ou teto baixo e dá meia-volta entrando de novo atrás da serpentina, a temperatura de condensação sobe absurdamente! Cada aumento brutal na temperatura de condensação derruba a capacidade frigorífica e dispara a corrente elétrica do compressor — o cliente paga 30% a 50% mais energia todo santo mês por causa de uma grade bonita mal projetada!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Condensadora "Invisível" Que Custou Três Placas e Dois Guindastes</h4>
  <p>Num prédio de alto padrão, embutiram duas condensadoras numa sacada fechada com brises horizontais fechados e apenas 15 cm de folga frontal. No primeiro verão, o ar reciclado bateu 57 °C, disparando alta pressão e queimando placas Inverter — e na hora da troca, não havia nem espaço para abrir a tampa frontal! Respeitar os afastamentos mínimos do manual e direcionar o jato de descarga livre para fora custa zero reais no projeto e evita fortunas depois.</p>
</div>
<ol>
  <li>Garanta <strong>entrada e descarga de ar 100% livres</strong> — zero curto-circuito térmico (se houver veneziana/brise, confirme área livre real e defletor de descarga!).</li>
  <li>Isole vibração estrutural com <strong>coxins elastoméricos ou amortecedores de mola dimensionados para o peso real</strong> — nunca parafuso rígido transmitindo 60 Hz direto para a viga da suíte!</li>
  <li>Deixe <strong>folga real de serviço</strong> diante do quadro elétrico, das válvulas de serviço e da tampa superior — pergunte sempre: <em>"Eu conseguiria trocar o compressor aqui em 1 hora sem quebrar parede?"</em>.</li>
</ol>
<blockquote>“Arquimedes na casa de máquinas: apoie no amortecedor certo, deixe a máquina respirar e nunca emparedar quem vai precisar de cuidado.”</blockquote>`,
  },

  '02-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Um Cano de PVC de R$ 20 Que Derruba Uma Obra de R$ 200 Mil</h2>
<p>Pode reparar: você pode fazer a brasagem mais linda do planeta com purga de nitrogênio, bater 280 mícrons no vacuômetro digital e entregar um equilíbrio elétrico impecável — mas se pingar <strong>uma única gota d'água no forro de gesso</strong> da sala de reuniões ou começar a voltar <strong>cheiro de esgoto pelo ar-condicionado</strong>, o cliente esquece toda a sua engenharia em 3 segundos!</p>
<p>Muita gente trata drenagem de condensado como "serviço menor de encanador", e é exatamente por isso que dreno mal feito é campeão absoluto de retorno em garantia! Nesta aula você domina a <strong>física hidráulica real da drenagem</strong>: pressão negativa na bandeja (o motivo matemático do <strong>Sifão / P-Trap</strong>), declividade correta, <strong>proibição do duplo sifonamento</strong>, respiros (<em>vents</em>), sifões a seco e bombas de condensado seguras.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que a Água "Se Recusa" a Descer Sem Sifão em Unidade de Pressão Negativa?</h4>
  <p>Em fancoils e evaporadoras dutadas onde a serpentina fica <em>antes</em> do ventilador (pressão estática negativa), o ventilador suga ar para dentro da bandeja pelo próprio cano de dreno aberto! Esse vento subindo pelo tubo segura a água presa dentro da bandeja até ela transbordar no teto — e quando o ar desliga, a água toda despenca de uma vez só! O <strong>Sifão (P-Trap)</strong> com altura calculada pela pressão estática cria um selo d'água que bloqueia a sucção de ar e deixa a água escoar lisinha!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Duplo Sifonamento" Que Fez a Bandeja Transbordar Mesmo Com Tubo Limpo</h4>
  <p>O instalador fez um sifão bonito na saída da evaporadora dutada — e 4 metros adiante deixou a mangueira flexível fazer uma "barriga" caída sobre o forro (um segundo sifão sem respiro entre eles!). Formou-se uma bolha de ar presa entre os dois selos d'água (<em>air lock</em>) que travou totalmente o escoamento! Regra de ouro: <strong>um único sifão por unidade + respiro (vent) após o sifão + caimento rígido contínuo sem barrigas + teste real jogando 1 litro de água na bandeja antes de fechar o forro!</strong></p>
</div>
<ol>
  <li>Dimensione o <strong>P-Trap (Sifão)</strong> conforme a pressão estática negativa da máquina e <strong>jamais</strong> crie duplo sifonamento (sempre instale respiro após o sifão principal).</li>
  <li>Garanta declividade contínua mínima (1% a 2%), tubulação rígida bem abraçada (sem barrigas!) e <strong>isolamento térmico no tubo de dreno</strong> para não suar água gelada no forro!</li>
  <li>Nunca conecte dreno direto em coluna de esgoto sem desconexão sanitária/sifão adequado — e teste sempre com água real (e teste a boia de corte de segurança em bombas de condensado!) antes de ir embora.</li>
</ol>
<blockquote>“Blaise Pascal no forro: a água não negocia com a pressa — nenhuma obra de milhões sobrevive a um dreno de centavos improvisado.”</blockquote>`,
  },

  '03-01': {
    abertura: `
<h2>Guia de Bancada do Simon — A Cirurgia das Artérias de Cobre (Onde Um Cavaco Mata Um Compressor)</h2>
<p>Quer avaliar em 30 segundos o nível técnico de um instalador? Não pergunte quantos certificados ele tem na parede — dê um pedaço de tubo de cobre de 1/2" na mão dele e peça para cortar, escarear e fazer um flange! Quem aperta a roldana do cortador de uma vez amassa o tubo e encrua a borda; quem escareia apontando o tubo para o céu joga limalha de cobre direto para dentro do sistema; quem aperta a porca de latão no "braço de ferro" sem torquímetro esmaga o cobre além do regime elástico e planta um micro-vazamento lento pro próximo verão!</p>
<p>Nesta aula você aprende a tratar o cobre como <strong>metalurgia de precisão</strong>: por que uma simples rebarba interna cria turbulência e aprisiona óleo (<em>oil logging</em>), como um cavaco metálico atravessa o circuito e risca espirais de precisão micrométrica, e por que <strong>flangeador excêntrico de embreagem + torquímetro calibrado + técnica de duas chaves</strong> são a assinatura do instalador de elite.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Boca do Tubo Para Baixo (90° Para o Chão) SEMPRE!</h4>
  <p>A gravidade é de graça e nunca falha! Ao escarear a rebarba interna de qualquer tubo de cobre, aponte a abertura <strong>rigorosamente para baixo</strong> para que 100% dos cavacos caiam no chão (nunca para dentro do tubo!). Depois limpe a borda com pano sem fiapos e passe a ponta do dedo confirmando uma superfície espelhada, sem trincas nem riscos longitudinais.</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Flange "Bonito" Que Rachou Seis Meses Depois</h4>
  <p>Na pressa de uma sexta-feira, o instalador usou cortador com lâmina cega, deu volta pesada de uma vez (endurecendo o cobre por encruamento!) e fez o flange num flangeador comum sem embreagem. No dia do teste segurou — seis meses depois, com centenas de ciclos de dilatação térmica quente/frio e vibração do compressor Inverter, o cobre encruado abriu uma micro-trinca bem na base do cone e vazou toda a carga de R-410A!</p>
</div>
<ol>
  <li>Corte em giros suaves (1/4 de volta no avanço da lâmina por vez), mantendo a roldana sempre afiada para não esmagar o diâmetro interno.</li>
  <li>Escareie SEMPRE com a boca do tubo apontada <strong>90° para o chão</strong> — zero rebarba, zero cavaco dentro da linha!</li>
  <li>Execute o flange com <strong>flangeador excêntrico com embreagem</strong>, aplique uma gotícula mínima do óleo compatível (apenas na face de vedação do cone se indicado pelo OEM, mantendo rosca seca conforme especificação) e aperte com <strong>torquímetro + contra-chave (Double Wrenching)</strong>!</li>
</ol>
<blockquote>“Robert Hooke no flange: trate o cobre como artéria cirúrgica — sem rebarbas, sem cavacos e sempre dentro do regime elástico.”</blockquote>`,
  },

  '03-02': {
    abertura: `
<h2>Guia de Bancada do Simon — O Que Brilha Por Fora Pode Estar Podre Por Dentro!</h2>
<p>Tem uma frase que todo instalador veterano já ouviu na obra: <em>"Olha que solda linda eu fiz! Lixei, ficou brilhando que parece joia!"</em>. Aí você corta aquele tubo ao meio com uma serra e mostra o lado de dentro pro dono da "joia": <strong>está forrado de fuligem preta grossa descascando igual casca de árvore queimada!</strong></p>
<p>Aquela fuligem é <strong>óxido cúprico (CuO)</strong>, formado instantaneamente quando o cobre quente acima de 400 °C encontra o oxigênio do ar atmosférico. E sabe quem adora soltar essa carepa preta e jogar direto na tela microscópica da Válvula de Expansão Eletrônica (EEV) e nos mancais do compressor? Os óleos sintéticos <strong>POE e PVE</strong>, que são detergentes implacáveis! Por isso a <strong>purga contínua com Nitrogênio Seco regulada em fluxômetro (2 a 5 SCFH)</strong> não é frescura — é o que separa instalação limpa de sabotagem mecânica interna!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Quanto Custa o Nitrogênio Perto de Um Compressor?</h4>
  <p>A carga de nitrogênio seco para fazer a purga de todas as soldas de um Split ou VRF pequeno custa literalmente poucos reais por obra. Uma única EEV entupida de carepa num VRF escondido no forro de gesso — ou um compressor Inverter gripado — custa milhares de reais e semanas de dor de cabeça! Economizar nitrogênio na brasagem é a "economia" mais burra da história da climatização.</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Sopro Forte Demais" Que Criou Uma Solda Cheia de Furos</h4>
  <p>Outro clássico de quem usa nitrogênio sem fluxômetro (só "abrindo um tiquinho no registro de pressão"): jogar pressão demais na hora da brasagem sopra a liga foscoper derretida de dentro pra fora, criando micro-bolhas e canais de vazamento (porosidade) invisíveis a olho nu! O segredo está no <strong>fluxômetro de purga (2 a 5 SCFH)</strong>: primeiro dê um breve pulso mais alto só para varrer o ar da tubulação, depois reduza para a brisa suave de 2–5 SCFH durante toda a brasagem e mantenha fluindo até o cobre esfriar abaixo de 200 °C!</p>
</div>
<ol>
  <li>Limpe as pontas, garanta encaixe concêntrico e <strong>mantenha sempre uma saída aberta</strong> na outra extremidade da linha para o nitrogênio fluir sem pressurizar a poça de solda.</li>
  <li>Varra o ar inicial e ajuste o <strong>fluxômetro entre 2 e 5 SCFH</strong> — confira o fluxo suave na ponta de saída antes de acender o maçarico!</li>
  <li>Faça a brasagem cobre–cobre com liga fosfórica (sem fluxo ácido!) e <strong>mantenha o nitrogênio circulando até a junta esfriar</strong> para impedir oxidação pós-chama.</li>
</ol>
<blockquote>“Heráclito no maçarico: lixa por fora engana o olho; purga a 2–5 SCFH por dentro convence a física.”</blockquote>`,
  },

  '03-03': {
    abertura: `
<h2>Guia de Bancada do Simon — O Isolamento Que Não Enxerga O Vapor Acaba Pingando no Gesso!</h2>
<p>Muita gente olha pro tubo de espuma elastomérica preta como se fosse apenas uma "roupinha bonita" pra embrulhar o cobre — e na pressa da obra corta um pedaço curto, rasga no meio pra vestir o tubo depois, passa uma fita isolante qualquer por cima e ainda enfia a linha de gás e a linha de líquido juntas dentro do mesmo tubo esponjoso fino! Pronto: construiu uma <strong>fábrica de gotas no forro de gesso</strong> e um <strong>aquecedor clandestino na sucção do compressor!</strong></p>
<p>Pense na física simples e implacável de Joseph Fourier: o calor <strong>sempre</strong> invade qualquer fresta sem barreira de vapor, e a umidade do ar quente no entreforro condensa instantaneamente em qualquer milímetro de cobre exposto abaixo do ponto de orvalho! Além disso, roubar calor pela linha de sucção antes de chegar na condensadora eleva brutalmente o superaquecimento e faz o compressor trabalhar com "febre" constante (perdendo o resfriamento do motor elétrico!). Nesta aula você domina a engenharia do <strong>Isolamento Térmico Blindado (ASTM C534 + Wet Seal)</strong>.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Jamais Isolar Gás e Líquido Juntos no Mesmo Tubo?</h4>
  <p>Enfiar a linha de sucção gelada (~8–12 °C) colada na linha de líquido morna (~35–45 °C) dentro do mesmo isolante cria um <strong>trocador de calor indesejado</strong> ao longo de todo o trajeto! A linha quente esquenta o gás frio da sucção (disparando o superaquecimento e a temperatura de descarga do compressor!) e reduz a eficiência do sistema. Em sistemas modernos (especialmente Inverter e VRF onde ambos os tubos podem condensar ou trocar calor), <strong>isole sempre cada tubulação individualmente</strong> com espessura adequada ao clima local!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Abraçadeira Apertada Direto na Espuma Que Criou Uma Cachoeira no Teto</h4>
  <p>Sabe aquele suporte metálico apertado com força diretamente em cima da espuma elastomérica? Ele esmaga a parede de 19 mm da espuma até virar 2 mm (<strong>deformação por compressão</strong>!), destruindo o isolamento térmico exatamente naquele ponto e criando uma <strong>ponte térmica</strong> gelada! A água começa a condensar no aço da abraçadeira e pinga dia e noite no forro de gesso. Solução de elite: <strong>suportes isolantes rígidos (calços de poliuretano de alta densidade / abraçadeiras térmicas)</strong> que sustentam o peso do tubo sem jamais esmagar o elastômero!</p>
</div>
<ol>
  <li>Use espuma elastomérica de <strong>célula fechada certificada (ASTM C534)</strong> com espessura dimensionada para a umidade/ponto de orvalho da região — nunca espuma branca barata de célula aberta que encharca igual esponja de cozinha!</li>
  <li>Isole cada tubulação individualmente e faça <strong>colagem química em 100% das emendas e cortes longitudinais (Wet Seal)</strong> com cola de contato apropriada — fita sozinha descola e abre passagem para vapor!</li>
  <li>Proteja todo trecho exposto ao sol contra <strong>radiação UV</strong> (pintura elastomérica UV, fita PVC/alumínio ou jaqueta mecânica) e use suportes rígidos para não esmagar o isolante.</li>
</ol>
<blockquote>“Joseph Fourier na tubulação: o calor sempre acha a fresta — proteja o retorno para salvar o compressor e o gesso.”</blockquote>`,
  },
};

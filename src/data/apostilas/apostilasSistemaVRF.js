// src/data/apostilas/apostilasSistemaVRF.js
// Apostilas integrais detalhadas, tabelas de referência e alertas de campo
// para as 8 aulas do curso "Dominando o Sistema VRF (TVR Ultra)".

export const APOSTILAS_SISTEMA_VRF = {
  1: {
    conteudo_html: `
<h2>1. Por Que o "Bater o Olho na Planta" Separa o Profissional do Aventureiro</h2>
<p>Vamos combinar uma verdade sincera de obra antes mesmo de subir na escada: metade das dores de cabeça em uma obra de <strong>VRF (Variable Refrigerant Flow)</strong> começa antes de soldar o primeiro tubo de cobre. Ela começa quando alguém recebe a planta baixa do arquiteto, olha uma sopa de letrinhas do tipo <em>W, C, B, D, A</em> acompanhada de números em <strong>HP (Horse Power)</strong>, faz cara de quem entendeu tudo na reunião e sai cortando forro de gesso no chute.</p>
<p>No sistema <strong>Trane TVR Ultra</strong>, cada letra da nomenclatura das unidades internas e cada detalhe construtivo do gabinete das unidades externas carrega uma informação mecânica, hidráulica e arquitetônica direta. Ler esse alfabeto com fluência significa saber — antes de tirar a parafusadeira da maleta — qual é o espaço de manutenção exigido no forro, qual é o dreno necessário, se há bomba de condensado embutida, qual a faixa de capacidade térmica e quantos módulos externos precisam conversar lá na cobertura.</p>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Letra Que Vale um Forro Inteiro</h4>
  <p>Já vi equipe experiente rasgar dois metros de gesso acartonado da sala da diretoria jurando que ali entrava uma evaporadora Hi-Wall porque não conferiu a letra na legenda. Era uma unidade de Duto de média pressão estática! Cinco minutos lendo o código na prancheta economizam cinco dias de retrabalho, poeira branca e conversa difícil com o cliente.</p>
</div>

<h2>2. Decodificando as Unidades Internas: O Alfabeto Visual da Planta</h2>
<p>Quando você abre um projeto de TVR Ultra, as unidades internas (IDUs — <em>Indoor Units</em>) não aparecem desenhadas como fotografia de catálogo; elas chegam identificadas por códigos curtos que definem o formato construtivo e o modo de insuflamento do ar. Dominar esses códigos na ponta da língua permite validar o ambiente real contra o projeto na primeira visita técnica:</p>
<ul>
  <li><strong>Código W — Hi-Wall (Parede Alta):</strong> a clássica evaporadora montada em parede, muito usada em salas pequenas, consultórios, quartos de hotel e escritórios compactos. Exige parede estrutural firme, atenção redobrada ao caimento natural do dreno (já que normalmente não traz bomba de condensado interna de fábrica) e distância mínima do teto para não estrangular o retorno de ar superior.</li>
  <li><strong>Códigos C / B — Cassete (1 via, 2 vias ou 4 vias / Redondo):</strong> embutidas no entreforro, distribuem ar de forma homogênea em lojas, recepções, escritórios abertos e restaurantes. A grande pegadinha de campo aqui é conferir a altura livre real do entreforro (descontando vigas, eletrocalhas e tubulação de incêndio) e lembrar que o acesso para manutenção da bandeja e da placa fica pela própria grelha de retorno.</li>
  <li><strong>Códigos D / A — Duto (Baixa, Média ou Alta Pressão Estática):</strong> são as "invisíveis" da climatização de alto padrão. Ficam escondidas no forro ou em casas de máquina e entregam o ar tratado por meio de redes de dutos, grelhas lineares ou difusores. Na bancada, nunca olhe apenas para a capacidade em HP de uma unidade de duto: olhe imediatamente para a <strong>pressão estática disponível (Pa)</strong> e garanta alçapão de visita amplo — porque filtro de duto sem alçapão vira filtro eterno (ninguém limpa nunca mais!).</li>
  <li><strong>Piso-Teto e Console:</strong> aparecem em vãos com pé-direito alto ou sem entreforro disponível, onde o jato de ar precisa vencer grandes alcances horizontais ou trabalhar próximo ao piso.</li>
</ul>

<div class="infobox-dor">
  <h4>🔥 Dor Real de Obra: "O Projeto Não Dizia Que Tinha Viga Bem Ali"</h4>
  <p>Na planta 2D, um Cassete (C/B) cabe em qualquer quadrado branco. Na vida real, o entreforro tem uma viga de 35 cm, um sprinkler de combate a incêndio e um cano de esgoto cruzando exatamente no centro da sala. Antes de comprar suporte ou furar laje, faça sempre o <strong>levantamento físico com trena a laser</strong> cruzando o código da IDU com o gabarito de dimensões do manual.</p>
</div>

<h2>3. Capacidade em Foco: Pensando em Horse Power (HP) de 0,6 HP a 96 HP</h2>
<p>Quem vem do mundo do ar-condicionado residencial pensa automaticamente em BTU/h (9.000, 12.000, 18.000, 24.000). No universo VRF — especialmente no Trane TVR Ultra — a língua franca da engenharia é o <strong>HP (Horse Power)</strong>. E não confunda HP elétrico de motor de bomba d'água com HP nominal de climatização VRF: aqui o HP é uma <strong>classe de capacidade térmica padronizada</strong> (grosso modo, na faixa de referência comercial, 1 HP equivale a aproximadamente 9.000 a 9.600 BTU/h, dependendo do ponto de operação e da tabela do fabricante — por isso sempre valide o valor exato em kW ou BTU/h no catálogo da série).</p>
<p>A beleza da arquitetura TVR Ultra está na amplitude absurda de escala dentro de uma única linguagem:</p>
<ul>
  <li><strong>Na ponta compacta (a partir de 0,6 HP):</strong> unidades internas delicadas e silenciosas para pequenos closets, quartos de hotel bem isolados, salas técnicas compactas ou cabines individuais. Evita superdimensionar o ambiente — porque ar-condicionado grande demais para sala pequena gela rápido demais, não desumidifica direito e deixa o ambiente com aquela sensação pegajosa de caverna úmida.</li>
  <li><strong>Na ponta colossal (até 96 HP por sistema combinado):</strong> múltiplas condensadoras modulares agrupadas em paralelo alimentando dezenas de unidades internas em edifícios corporativos, hospitais, hotéis e centros comerciais. É a mesma lógica física de uma geladeira, mas escalada com precisão eletrônica de precisão cirúrgica.</li>
</ul>

<h2>4. O Truque de Ouro nas Condensadoras: Lendo Capacidade Pelos Ventiladores</h2>
<p>Quer parecer alguém com 20 anos de cobertura sem precisar abrir um único parafuso da tampa frontal da unidade externa (ODU — <em>Outdoor Unit</em>)? Olhe primeiro para o <strong>chassi e a quantidade de ventiladores no topo do gabinete</strong>. No TVR Ultra, a área de troca térmica do condensador e o fluxo de ar necessário crescem proporcionalmente à capacidade frigorífica do módulo — física pura: mais calor rejeitado exige mais serpentina e mais vazão de ar.</p>
<ul>
  <li><strong>Módulos de 1 ventilador (gabinete compacto/médio):</strong> correspondem às faixas iniciais de capacidade modular individual. São mais leves para içamento e cabem em varandas técnicas estreitas, mas têm um teto claro de rejeição de calor.</li>
  <li><strong>Módulos de 2 ventiladores (gabinete largo de alta capacidade):</strong> concentram maior área de condensador e suportam compressores de maior deslocamento volumétrico por módulo. Quando você sobe na laje e vê dois ou três gabinetes de duplo ventilador interligados por kits de derivação, você já sabe no olhar que está diante de um sistema de altíssima capacidade chegando perto da faixa máxima da linha (até 96 HP no conjunto combinado).</li>
</ul>
<p>Claro que o olhar treinado é o <strong>primeiro filtro</strong>, nunca o laudo final: depois de identificar a família pelo chassi e pelos ventiladores, você confirma o modelo exato na etiqueta lateral (placa de dados), confere tensão elétrica, carga de fábrica e capacidade nominal em kW/HP. Olho treinado ganha velocidade; etiqueta e manual garantem certeza.</p>

<blockquote>
  “Dieter Rams na obra: leia o alfabeto da planta antes de furar a parede — clareza no papel evita quebra-quebra no gesso.”
</blockquote>

<h2>5. Síntese de Campo: Seu Ritual de 5 Minutos ao Chegar na Obra</h2>
<p>Transforme esta aula em hábito imediato toda vez que receber uma prancha de VRF ou subir em uma casa de máquinas:</p>
<ol>
  <li>Circule na planta todos os códigos das evaporadoras (<strong>W, C/B, D/A</strong>) e confira se o ambiente físico comporta cada tipologia.</li>
  <li>Some as capacidades nominais em <strong>HP</strong> das unidades internas (de 0,6 HP em diante) e compare com a capacidade da condensadora ou conjunto modular (até 96 HP).</li>
  <li>Na área externa, identifique visualmente a quantidade de módulos e ventiladores, valide a placa de dados e verifique se o fluxo de descarga superior está 100% desimpedido.</li>
</ol>
`,
    tabelas_html: `
<h3>Tabela 1 — Guia Rápido de Identificação de Unidades Internas (IDUs) em Planta</h3>
<table>
  <thead>
    <tr>
      <th>Código na Planta</th>
      <th>Tipologia do Equipamento</th>
      <th>Aplicação Típica</th>
      <th>Ponto Crítico de Inspeção em Obra</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>W</strong></td>
      <td>Hi-Wall (Parede Alta)</td>
      <td>Consultórios, quartos, salas compactas</td>
      <td>Caimento natural do dreno e folga superior para retorno de ar</td>
    </tr>
    <tr>
      <td><strong>C / B</strong></td>
      <td>Cassete (1, 2 ou 4 vias)</td>
      <td>Escritórios abertos, lojas, recepções</td>
      <td>Altura livre real do entreforro, vigas, sprinklers e nível exato da bandeja</td>
    </tr>
    <tr>
      <td><strong>D / A</strong></td>
      <td>Duto (Baixa, Média ou Alta Pressão)</td>
      <td>Ambientes corporativos de alto padrão e salas integradas</td>
      <td>Pressão estática da rede de dutos e <strong>alçapão de acesso obrigatório</strong> para filtro/placa</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Escala de Capacidade & Leitura Visual das Unidades Externas (TVR Ultra)</h3>
<table>
  <thead>
    <tr>
      <th>Camada do Sistema</th>
      <th>Faixa / Indicador Visual</th>
      <th>Significado Prático na Obra</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Unidade Interna (IDU) mínima</td>
      <td>A partir de <strong>0,6 HP</strong></td>
      <td>Atende salas pequenas sem superdimensionamento e com melhor desumidificação</td>
    </tr>
    <tr>
      <td>Conjunto Modular Combinado (ODU)</td>
      <td>Até <strong>96 HP</strong></td>
      <td>Múltiplos gabinetes externos trabalhando em paralelo num único circuito VRF</td>
    </tr>
    <tr>
      <td>Identificação Rápida na Cobertura</td>
      <td><strong>Quantidade de ventiladores</strong> no topo</td>
      <td>Indica imediatamente o porte do módulo (compacto de 1 ventilador vs. alta capacidade de 2 ventiladores) antes mesmo de abrir o painel</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ ALERTA DE CAMPO — Nunca Assuma a Tipologia Sem Conferir a Legenda e o Entreforro</h3>
  <p>Trocar mentalmente uma unidade <strong>D/A (Duto)</strong> por <strong>C/B (Cassete)</strong> ou <strong>W (Hi-Wall)</strong> na fase de infraestrutura altera posição de ponto elétrico, trajeto de dreno, altura de forro e bitola de ramal. Sempre cruze o código da planta com a folha de dados do modelo antes de fixar tirantes ou perfurar alvenaria.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Leitura Relâmpago na Visita Técnica</h3>
  <p>Ao chegar em uma cobertura para orçamento ou manutenção de um TVR Ultra, conte os módulos externos, conte os ventiladores por gabinete, fotografe todas as etiquetas laterais e anote quantas evaporadoras de cada código (W, C/B, D/A) estão instaladas. Esse raio-X de 5 minutos te coloca anos-luz à frente de quem só pergunta "quantos BTUs tem isso aqui?".</p>
</div>
`,
  },

  2: {
    conteudo_html: `
<h2>1. Abrindo o Capô do Gigante: Por Que o VRF Existe?</h2>
<p>Se você pegar um prédio comercial com 30 salas e instalar 30 splits individuais, a fachada vira uma vitrine de gaiolas metálicas, o consumo elétrico dispara e cada compressor liga e desliga aos trancos. O <strong>Trane TVR Ultra</strong> nasce para resolver exatamente esse caos com elegância matemática: uma central modular de condensação na cobertura (ou laje técnica) conversando com dezenas de evaporadoras e entregando <strong>apenas a fração exata de fluido refrigerante que cada sala precisa naquele segundo</strong>.</p>
<p>Mas existe um detalhe que separa quem só "instala máquina" de quem domina engenharia VRF: entender as <strong>decisões invisíveis de projeto</strong> dentro do capô — a matemática da simultaneidade, a aerodinâmica das juntas em "Y" e os dois guarda-costas mecânicos que impedem o compressor Inverter de morrer jovem.</p>

<h2>2. O Dilema do Dimensionamento e o Poder da Simultaneidade</h2>
<p>Pense com sinceridade na vida real de um prédio corporativo ou de uma residência grande. Às 9h da manhã, o sol bate na fachada leste e as salas de reunião estão lotadas, enquanto o auditório e as salas do lado oeste estão vazios. Às 16h, o jogo inverte: o sol castiga o oeste, a diretoria saiu para visitar cliente e só metade das salas pede carga máxima.</p>
<p>Se você dimensionasse a condensadora externa para <strong>100% da soma de todas as evaporadoras ligadas no talo ao mesmo tempo</strong> em um prédio com perfis variados, o cliente pagaria por ferro, cobre e energia que quase nunca usaria juntos. É aí que entra o conceito de <strong>simultaneidade (fator de diversidade)</strong>: projetar o sistema para atender 100% dos espaços instalados aproveitando o fato de que o pico térmico não ocorre em todas as salas no mesmo minuto.</p>
<ul>
  <li><strong>Onde a simultaneidade brilha:</strong> escritórios com múltiplos setores, hotéis, clínicas com consultórios alternados e residências amplas (quartos à noite, área social de dia). O resultado é menor CapEx na compra dos módulos externos e compressores trabalhando na faixa ótima de eficiência em carga parcial.</li>
  <li><strong>Onde a simultaneidade vira armadilha:</strong> data centers, salões únicos de eventos, auditórios lotados ou ambientes com carga térmica constante 24h. Nesses lugares, <em>todo mundo pede 100% ao mesmo tempo</em> — querer fazer "economia esperta" de simultaneidade ali garante reclamação de sala quente exatamente no dia mais importante do cliente!</li>
</ul>

<h2>3. Escalando Até 96 HP: Modularidade e Juntas em "Y" (Branch Joints)</h2>
<p>Para levar um sistema VRF até capacidades monumentais de <strong>até 96 HP</strong>, a engenharia não constrói uma condensadora do tamanho de um ônibus — seria impossível transportar, içar ou manter. Em vez disso, o TVR Ultra combina módulos padronizados que trabalham em equipe, somando capacidade e garantindo redundância operacional.</p>
<p>E como o fluido refrigerante é dividido entre esses módulos e entre as dezenas de ramais internos sem gerar turbulência, perda de carga absurda ou desbalanceamento? Através das <strong>juntas em "Y" (Branch Joints / Refnets)</strong> — jamais com um simples "Tê" comum de encanamento!</p>

<div class="infobox-dor">
  <h4>🔥 Por Que o "Tê" Comum Destrói o Fluxo — E a Junta em "Y" Salva a Obra</h4>
  <p>Imagine uma rodovia a 100 km/h batendo de frente num muro a 90 graus para decidir quem vai para a esquerda e quem vai para a direita: vira engarrafamento, choque de pressão e separação violenta entre líquido e vapor. A <strong>junta em "Y" (Branch Joint)</strong> oferece uma curva suave e aerodinâmica que divide o escoamento bifásico de forma equilibrada, reduz perda de carga e impede que um ramal roube fluido enquanto o outro passa sede.</p>
</div>

<h2>4. Anatomia Interna: O Coração Inverter e Seus Dois Coletes à Prova de Balas</h2>
<p>Quando você remove a tampa frontal de uma unidade externa TVR Ultra, encontra uma sinfonia compacta de mecânica dos fluidos e eletrônica de potência. No centro de tudo está o <strong>compressor Inverter</strong> — o coração do sistema. Diferente do compressor liga/desliga antigo (que só conhecia 0% ou 100%, como dirigir um carro alternando entre pé no fundo e freio de mão), o compressor Inverter modula sua rotação continuamente para acompanhar a demanda real das salas.</p>
<p>Só que esse coração de precisão tem <strong>dois inimigos mortais</strong>: <em>beber refrigerante líquido</em> (que não é compressível e quebra a mecânica interna na hora — o famoso golpe de líquido) e <em>trabalhar sem óleo</em> (gripando mancais e espirais por atrito seco). Para blindá-lo, o TVR Ultra traz dois guardiões dedicados trabalhando em tempo integral:</p>
<h3>4.1. O Acumulador de Sucção (Escudo Contra Líquido)</h3>
<p>Instalado estrategicamente imediatamente antes da sucção do compressor, o <strong>Acumulador</strong> funciona como uma câmara pulmão de segurança. Se, numa troca brusca de carga ou durante um degelo, escapar um gole de refrigerante ainda em fase líquida pela linha de sucção, ele fica retido no fundo do acumulador para evaporar antes de seguir viagem. O compressor aspira apenas <strong>vapor</strong> pelo tubo pescador superior (com um pequeno furo calibrado na base para devolver óleo dosado sem afogar a sucção).</p>
<h3>4.2. O Separador de Óleo (Escudo Contra a Fome de Lubrificação)</h3>
<p>Logo na saída da descarga do compressor, o gás comprimido sai em alta velocidade carregando uma névoa fina de óleo lubrificante. Se esse óleo passear livremente por centenas de metros de tubulação pelo prédio e demorar para voltar, o cárter do compressor seca. O <strong>Separador de Óleo</strong> força o fluxo em movimento ciclônico/inercial: o gás refrigerante, mais leve, segue adiante para o ciclo térmico, enquanto as gotículas de óleo, mais densas, decantam nas paredes e retornam rapidamente ao cárter. Resultado: lubrificação garantida mesmo em redes longas e cargas parciais.</p>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Coletinho Que Ninguém Vê</h4>
  <p>Na hora de vender, todo mundo fala do compressor Inverter bonito no folder. Mas quem mantém esse compressor vivo por 15 anos sem virar sucata no primeiro inverno são o <strong>Acumulador</strong> e o <strong>Separador de Óleo</strong> trabalhando quietinhos lá dentro — e o instalador que respeita as juntas em "Y" lá fora. Engenharia boa é trabalho em equipe entre mecânica dos fluidos e eletrônica.</p>
</div>

<blockquote>
  “Arquimedes na engenharia VRF: use juntas em Y aerodinâmicas, aplique simultaneidade com critério e respeite os guardiões que protegem o compressor.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Anatomia Vital da Unidade Externa TVR Ultra</h3>
<table>
  <thead>
    <tr>
      <th>Componente</th>
      <th>Posição no Circuito</th>
      <th>Função Real de Engenharia</th>
      <th>O Que Acontece Sem Ele / Com Falha</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Compressor Inverter</strong></td>
      <td>Coração do circuito frigorífico</td>
      <td>Modula rotação e vazão mássica exatamente conforme a demanda das IDUs</td>
      <td>Ciclos bruscos, picos elétricos e desconforto térmico</td>
    </tr>
    <tr>
      <td><strong>Separador de Óleo</strong></td>
      <td>Logo na saída da descarga</td>
      <td>Captura a névoa de óleo da descarga e devolve direto ao cárter</td>
      <td>Migração excessiva de óleo para a rede e travamento por falta de lubrificação</td>
    </tr>
    <tr>
      <td><strong>Acumulador de Sucção</strong></td>
      <td>Imediatamente antes da sucção</td>
      <td>Retém eventuais gotas de líquido garantindo sucção apenas em vapor</td>
      <td>Golpe de líquido e quebra mecânica imediata do compressor</td>
    </tr>
    <tr>
      <td><strong>Junta em "Y" (Branch Joint)</strong></td>
      <td>Derivações de rede e união de módulos</td>
      <td>Divisão aerodinâmica equilibrada do escoamento bifásico</td>
      <td>Turbulência, perda de carga, ruído e evaporadoras com falta de capacidade</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Quando Aplicar Simultaneidade no Dimensionamento VRF</h3>
<table>
  <thead>
    <tr>
      <th>Perfil da Edificação</th>
      <th>Uso de Simultaneidade</th>
      <th>Justificativa Técnica</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Escritórios multi-setor, hotéis, clínicas, residências</td>
      <td><strong>Recomendado (dentro do limite do manual)</strong></td>
      <td>Picos solares e de ocupação acontecem em horários diferentes por zona</td>
    </tr>
    <tr>
      <td>Data centers, auditórios únicos, salas de operação 24h</td>
      <td><strong>Não aplicar (≤ 100%)</strong></td>
      <td>Todas as unidades exigem capacidade plena simultaneamente</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ PROIBIDO IMPROVISAR — Nunca Substitua Junta em "Y" (Branch Joint) por "Tê" Comum</h3>
  <p>A economia aparente de usar um "Tê" de cobre comum no lugar da junta em "Y" original cobra juros compostos: o choque a 90° separa líquido e vapor, causa desbalanceamento crônico entre ramais, gera ruído de fluxo e pode comprometer o retorno de óleo aos compressores — além de invalidar a garantia de fábrica.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Respeite a Zona de Proteção do Compressor</h3>
  <p>Ao diagnosticar ruído estranho ou aquecimento anormal na ODU, verifique sempre se o retorno de óleo do separador está desobstruído (tubo capilar/solenoide aquecendo conforme o ciclo) e se o acumulador não está congelando por excesso de retorno líquido. Ouvir os guardiões evita trocar o coração inteiro.</p>
</div>
`,
  },

  3: {
    conteudo_html: `
<h2>1. Entrando Pelas Artérias de Cobre do TVR Ultra</h2>
<p>Chegou a hora de abandonar o papel de espectador do lado de fora da carenagem e <strong>entrar literalmente no circuito frigorífico</strong>. Se você olhar uma unidade externa TVR Ultra por dentro sem entender o trânsito interno, parece um prato de espaguete de cobre com solenoides e sensores para todo lado. Mas quando você aprende quem controla o trânsito ali dentro, tudo faz sentido como um relógio suíço.</p>
<p>Cada curva, cada válvula e cada rotina eletrônica do sistema existem para cumprir duas missões simultâneas que nunca podem falhar: <strong>transportar calor</strong> (seja tirando da sala no verão ou jogando para dentro no inverno) e <strong>garantir que toda gota de óleo lubrificante volte viva para o cárter do compressor</strong>.</p>

<h2>2. Os Agentes de Trânsito: Quem Manda no Fluxo Interno</h2>
<p>Para o fluido refrigerante saber para onde ir e com qual pressão chegar, três "agentes de trânsito" trabalham coordenados pela placa principal:</p>
<ul>
  <li><strong>Separador de Óleo:</strong> o primeiro posto de controle na saída do compressor. Ele intercepta a maior parte do óleo arrastado pelo gás quente de descarga e o redireciona de volta ao cárter antes mesmo do refrigerante chegar à válvula de 4 vias.</li>
  <li><strong>Válvula Reversora de 4 Vias:</strong> é o grande trevo rodoviário do sistema. Com um simples comando eletromagnético da bobina piloto, ela inverte o sentido da viagem do fluido — decidindo se o calor vai ser rejeitado lá fora (resfriamento) ou absorvido lá fora e entregue dentro da sala (aquecimento).</li>
  <li><strong>Válvulas de Expansão Eletrônicas (EEVs):</strong> instaladas tanto nas unidades internas quanto na unidade externa, funcionam como pedágios de altíssima precisão com motor de passo. Elas abrem ou fecham em centenas de pulsos microscópicos para reduzir a pressão do líquido, regular o superaquecimento e dosar exatamente quanto fluido cada evaporadora recebe conforme o setpoint daquela sala.</li>
</ul>

<h2>3. Jornadas Climáticas: Resfriamento vs. Aquecimento</h2>
<p>Entender a inversão de ciclo tira qualquer técnico da categoria "trocador de peça" e coloca na prateleira de diagnóstico real:</p>
<h3>3.1. Modo Resfriamento (O Calor Sai da Sala)</h3>
<p>O compressor eleva pressão e temperatura do vapor refrigerante → passa pelo <strong>separador de óleo</strong> → a <strong>válvula de 4 vias</strong> direciona o gás quente para o <strong>trocador externo (condensador)</strong>, onde o ventilador rejeita calor para a rua e transforma vapor em líquido de alta pressão → o líquido viaja pela linha de líquido até as unidades internas → cada <strong>EEV interna</strong> derruba a pressão → o fluido ferve dentro da evaporadora roubando calor da sala → volta como vapor de baixa pressão pela linha de gás → atravessa a válvula de 4 vias e o <strong>acumulador de sucção</strong> → retorna ao compressor pronto para recomeçar.</p>
<h3>3.2. Modo Aquecimento (Bomba de Calor Reversa)</h3>
<p>A <strong>válvula de 4 vias</strong> comuta e vira o jogo de cabeça para baixo! O gás superaquecido da descarga viaja agora direto para as <strong>unidades internas</strong>, que passam a trabalhar como condensadores (liberando calor dentro da sala enquanto o refrigerante condensa em líquido). Esse líquido volta para a unidade externa, passa pela <strong>EEV da condensadora</strong> para baixar a pressão e evapora no trocador externo (roubando calor até mesmo do ar frio da rua!) antes de voltar pelo acumulador ao compressor. É a mesma física — só mudou quem faz papel de esponja e quem faz papel de radiador!</p>

<h2>4. O "Tsunami de Refrigerante": A Rotina de Retorno de Óleo</h2>
<p>Aqui está uma das cenas mais geniais — e mais mal compreendidas — do campo. Mesmo com um excelente separador de óleo na descarga, uma pequena parcela do óleo inevitavelmente escapa e viaja com o refrigerante pela tubulação. Quando o prédio está em <strong>carga parcial baixa</strong> (por exemplo, um hotel de madrugada com apenas 2 quartos ligados de 40 evaporadoras), a velocidade do gás nos tubos principais cai muito. Sem velocidade suficiente, o óleo começa a se depositar lentamente nas paredes de cobre e nos trechos baixos da rede.</p>
<p>Se o sistema não fizesse nada, o compressor rodaria até secar o cárter! Por isso, a placa do TVR Ultra dispara periodicamente a <strong>rotina automática de retorno de óleo</strong> — um verdadeiro <em>"tsunami controlado de refrigerante"</em>:</p>
<ul>
  <li>O sistema eleva propositalmente a rotação do compressor por alguns minutos e abre estrategicamente as EEVs (inclusive de evaporadoras que estavam em standby, por um curto instante), gerando um pico de velocidade mássica nas tubulações.</li>
  <li>Essa onda de alta velocidade <strong>"lava" as paredes internas do cobre</strong>, arrasta o óleo acumulado de volta para a linha de sucção, atravessa o acumulador e reabastece o cárter do compressor.</li>
</ul>

<div class="infobox-dor">
  <h4>🔥 O Causinho Clássico do Hotel: O Vigia Que Desligava o Disjuntor!</h4>
  <p>Durante o ciclo de retorno de óleo de madrugada, a máquina muda o som — o compressor acelera e as válvulas fazem um chiado de passagem de fluido nas tubulações. Se ninguém explicar isso para a manutenção predial ou para o cliente, sempre aparece um "herói da madrugada" achando que a máquina enlouqueceu e <strong>desligando o disjuntor geral no meio do retorno de óleo</strong>. Resultado? O óleo nunca volta para o cárter e semanas depois o compressor funde por lubrificação deficiente!</p>
</div>

<h2>5. O Preço da Falha: A Autópsia de Um Compressor Sem Óleo</h2>
<p>A física não negocia e não aceita desculpa. Quando a lubrificação falha — seja por falta de retorno de óleo, por tubulação mal executada sem sifões, por entupimento de filtros/capilares com carepa de solda ou por interrupção constante das rotinas automáticas — a autópsia mecânica dentro do compressor é sempre brutal e cara:</p>
<ul>
  <li><strong>Virabrequins e eixos riscados/azulados</strong> por atrito metal-metal em altíssima temperatura.</li>
  <li><strong>Mancais destruídos</strong> com folgas catastróficas que fazem o rotor arrastar no estator e disparar sobrecorrente/queima de IPM.</li>
  <li><strong>Filtros internos e telas entupidos</strong> com limalha metálica e borra ácida, contaminando toda a rede de cobre do edifício e exigindo limpeza rigorosa (flushing) antes mesmo de sonhar em instalar um compressor novo.</li>
</ul>

<blockquote>
  “William Harvey nas artérias de cobre: toda gota de óleo que sai pela descarga precisa ter caminho garantido de volta ao cárter.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Comparativo do Fluxo Termodinâmico (Resfriamento vs. Aquecimento)</h3>
<table>
  <thead>
    <tr>
      <th>Etapa do Circuito</th>
      <th>Modo Resfriamento</th>
      <th>Modo Aquecimento (Reverso)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Trocador Externo (ODU)</strong></td>
      <td>Atua como <strong>Condensador</strong> (rejeita calor para a rua)</td>
      <td>Atua como <strong>Evaporador</strong> (absorve calor do ar externo)</td>
    </tr>
    <tr>
      <td><strong>Unidades Internas (IDUs)</strong></td>
      <td>Atuam como <strong>Evaporadores</strong> (resfriam a sala)</td>
      <td>Atuam como <strong>Condensadores</strong> (aquecem a sala)</td>
    </tr>
    <tr>
      <td><strong>Expansão Principal</strong></td>
      <td>EEVs das unidades internas (IDUs)</td>
      <td>EEV da unidade externa (ODU)</td>
    </tr>
    <tr>
      <td><strong>Agente de Comutação</strong></td>
      <td colspan="2"><strong>Válvula Reversora de 4 Vias</strong> comandada pela PCB principal</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Sinais de Risco de Lubrificação e Ação de Campo</h3>
<table>
  <thead>
    <tr>
      <th>Causa Raiz de Campo</th>
      <th>Consequência Interna</th>
      <th>Prevenção Obrigatória</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Desligar disjuntor durante o ciclo de retorno de óleo</td>
      <td>Óleo retido na tubulação; cárter opera seco</td>
      <td>Orientar equipe predial; nunca cortar energia em rotina ativa</td>
    </tr>
    <tr>
      <td>Solda sem purga de N₂ (carepa interna)</td>
      <td>Filtros e capilar de retorno de óleo entupidos</td>
      <td>Brasagem 100% com nitrogênio seco e filtragem íntegra</td>
    </tr>
    <tr>
      <td>Falta de lubrificação prolongada</td>
      <td>Virabrequim desgastado, mancais destruídos, contaminação da rede</td>
      <td>Monitorar temperatura de descarga, níveis e histórico de alarmes</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ NUNCA INTERROMPA O "TSUNAMI" — Deixe o Retorno de Óleo Concluir</h3>
  <p>Alteração temporária de ruído na tubulação ou aceleração breve do compressor em carga baixa faz parte da rotina programada de retorno de óleo do TVR Ultra. Cortar o disjuntor nesse momento impede o resgate do lubrificante e acelera o desgaste de virabrequim e mancais.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Teste Térmico Rápido na Válvula de 4 Vias</h3>
  <p>Suspeita que a válvula de 4 vias está dando passagem interna (bypass)? Com um termômetro de contato ou termovisor, meça a temperatura dos 4 tubos conectados a ela: a linha de sucção nunca pode estar aquecendo anormalmente encostada na descarga, nem o ΔT entre entrada e saída pode colapsar sem explicação na carga.</p>
</div>
`,
  },

  4: {
    conteudo_html: `
<h2>1. De Caixa de Metal Pesada a Organismo Inteligente</h2>
<p>Desligue a placa principal de um VRF e o que sobra na cobertura é apenas meia tonelada de ferro, cobre e alumínio parados ao sol. O que transforma esse conjunto mecânico em um organismo capaz de gerenciar dezenas de salas, prever desgaste e se salvar sozinho antes de explodir um compressor é a <strong>Placa Principal (PCB)</strong> — o verdadeiro sistema nervoso central do Trane TVR Ultra.</p>
<p>Só que existe um vício terrível na nossa área: quando a máquina para e pisca um código no display, muito técnico reage como se a placa estivesse "de pirraça" contra ele. Vai lá, desarma o disjuntor, espera 10 segundos, liga de novo e torce pro código sumir. Vamos falar sério: <strong>alarme no display não é inimigo; é o cinto de segurança segurando o compressor antes da batida frontal!</strong></p>

<h2>2. Rotinas de Saúde e Manutenção Autônoma</h2>
<p>Enquanto ninguém está olhando para a cobertura, a inteligência embarcada do TVR Ultra executa check-ups proativos e rotinas de preservação que nenhum operador humano conseguiria fazer manualmente:</p>
<h3>2.1. Revezamento Automático de Compressores</h3>
<p>Em sistemas modulares ou com múltiplos compressores, se o Compressor A trabalhasse 100% do tempo e o Compressor B ficasse só de enfeite para os dias de calor extremo, o A estaria destruído com 5 anos enquanto o B ficaria com óleo parado e rolamentos marcados. A PCB contabiliza horas acumuladas de operação e promove o <strong>ciclo de revezamento inteligente</strong> — dividindo o esforço mecânico igualmente entre os compressores para maximizar a vida útil de toda a central.</p>
<h3>2.2. Descongelamento Automático no Inverno (Defrost)</h3>
<p>No modo aquecimento em dias frios e úmidos, a serpentina externa trabalha abaixo de 0 °C e inevitavelmente acumula gelo vindo da umidade do ar. Esse gelo atua como um cobertor isolante que derruba a troca térmica e afoga a eficiência. A placa monitora sensores de temperatura do trocador externo e tempo de operação para acionar o <strong>degelo automático</strong> na hora exata: inverte brevemente o ciclo (ou abre rotas quentes) para derreter o gelo rapidamente e volta ao aquecimento sem que o usuário passe frio prolongado.</p>

<h2>3. Os Três Escudos de Proteção Vitais: P1, P4 e P5</h2>
<p>Aprender a dialogar com a lógica da máquina significa traduzir cada código de proteção de volta para a física real do equipamento. Três códigos clássicos do TVR Ultra contam histórias muito claras quando você sabe ler o recado deles:</p>
<ul>
  <li><strong>Alerta P1 — Proteção de Alta Pressão:</strong> o pressostato/transdutor gritou que a pressão de descarga disparou para a zona de perigo. Antes de pensar em "placa louca", pergunte à física: <em>por que o condensador não está conseguindo rejeitar calor?</em> Causas campeãs de campo: serpentina externa entupida de poeira/gordura, ventilador parado ou em baixa rotação, curto-circuito de ar (descarga batendo num teto ou parede e voltando pra sucção), válvula de serviço fechada ou excesso grosseiro de carga de refrigerante / gases não-condensáveis (ar no sistema!).</li>
  <li><strong>Alerta P4 — "Febre" na Temperatura de Descarga do Compressor:</strong> o termistor no topo da descarga registrou temperatura perigosamente alta (o lubrificante começa a perder viscosidade e carbonizar em temperaturas extremas!). O que dá febre no compressor? Falta de refrigerante (pouco gás frio voltando para resfriar o motor), superaquecimento excessivo na sucção, válvula de expansão entupida/travada fechada, ou taxa de compressão altíssima combinada com condensador sufocado.</li>
  <li><strong>Alerta P5 — Superaquecimento no Trocador Externo (Condensador):</strong> o sensor cravado na serpentina externa (como o T3) detectou temperatura excessiva no próprio trocador. Sinal clássico de ventilação comprometida, recirculação de ar quente na casa de máquinas, obstrução externa na aleta ou sobrecarga severa sob temperatura ambiente extrema.</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A "Placa Queimada" Que Só Queria Respirar</h4>
  <p>Já fomos chamados pra dar segunda opinião num orçamento de troca de placa principal porque a máquina dava P1 e P5 toda tarde às 14h. Chegamos na cobertura e o cliente tinha fechado a condensadora dentro de uma "casinha de veneziana bonita" para o arquiteto não ver o equipamento! A condensadora estava respirando o próprio ar de 55 °C em círculo. Abrimos a ventilação, limpamos a serpentina e a "placa condenada" nunca mais deu um pio. A placa não estava quebrada — estava pedindo socorro por asfixia!</p>
</div>

<h2>4. Dialogar Com a Lógica Em Vez de Brigar Com Ela</h2>
<p>Quando você enxerga P1, P4 e P5 como sinais vitais — equivalentes à pressão arterial e à febre de um paciente na UTI —, o diagnóstico muda completamente de patamar. Em vez de resetar o disjuntor três vezes esperando um milagre, você mede pressões reais com manifold, checa o estado físico da serpentina e dos ventiladores, verifica sensores e descobre <strong>qual lei da termodinâmica foi violada</strong>. O alarme só existe para evitar a autópsia do compressor.</p>

<blockquote>
  “Walter Cannon na cobertura: dialogue com os escudos P1, P4 e P5 em vez de brigar com a placa — todo alarme existe para evitar uma autópsia.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Os 3 Escudos de Proteção Clássicos do TVR Ultra</h3>
<table>
  <thead>
    <tr>
      <th>Código</th>
      <th>O Que a PCB Detectou</th>
      <th>Causas Físicas Mais Comuns em Campo</th>
      <th>Primeira Ação do Técnico</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>P1</strong></td>
      <td>Alta Pressão de Descarga</td>
      <td>Condensador sujo, ventilador falhando, recirculação de ar, válvula fechada, excesso de gás ou ar na linha</td>
      <td>Conferir ventilação, serpentina, abertura das válvulas e medir pressão real no manifold</td>
    </tr>
    <tr>
      <td><strong>P4</strong></td>
      <td>Temperatura Alta na Descarga ("Febre")</td>
      <td>Falta de fluido refrigerante, superaquecimento elevado, EEV restrita ou alta taxa de compressão</td>
      <td>Medir temperatura real de descarga, checar carga, EEVs e resistência do sensor de descarga</td>
    </tr>
    <tr>
      <td><strong>P5</strong></td>
      <td>Superaquecimento no Trocador Externo</td>
      <td>Curto-circuito de ar quente, obstrução das aletas, falha no motor do ventilador externo ou sensor T3 desviado</td>
      <td>Inspecionar fluxo livre do ar externo, corrente do ventilador e calibragem do termistor</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Rotinas Autônomas da Inteligência Embarcada</h3>
<table>
  <thead>
    <tr>
      <th>Rotina Automática</th>
      <th>Objetivo de Engenharia</th>
      <th>Comportamento Observado</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Revezamento de Compressores</strong></td>
      <td>Equalizar horas de uso e desgaste mecânico entre módulos/compressores</td>
      <td>Alternância automática de quem parte primeiro em carga parcial</td>
    </tr>
    <tr>
      <td><strong>Degelo Automático (Defrost)</strong></td>
      <td>Remover gelo da serpentina externa no modo aquecimento</td>
      <td>Pausa curta no aquecimento interno com derretimento visível na ODU</td>
    </tr>
    <tr>
      <td><strong>Check-up Proativo</strong></td>
      <td>Validar sensores, pressões e retorno de óleo continuamente</td>
      <td>Ajuste de rotação Inverter e prevenção de falha antes do travamento</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ PARE DE "CURAR" ALARME NO DISJUNTOR!</h3>
  <p>Reiniciar repetidamente um sistema em <strong>P1, P4 ou P5</strong> sem corrigir a causa física empurra o compressor repetidas vezes até o limite térmico e mecânico. A placa protege até onde consegue — forçar partidas seguidas transforma uma limpeza de serpentina ou ajuste de carga na queima de um compressor de dezenas de milhares de reais.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Cruzar Display com Instrumento Real</h3>
  <p>Sempre que aparecer P1, P4 ou P5, pergunte em dois tempos: 1) A temperatura ou pressão <em>real</em> medida com meu termopar/manifold está realmente alta? (Problema frigorífico/ventilação). 2) A leitura real está normal, mas a placa acha que está alta? (Verifique o sensor NTC ou o pressostato/transdutor!).</p>
</div>
`,
  },

  5: {
    conteudo_html: `
<h2>1. Domando o Gigante: Quando a Mecânica Está Perfeita, Mas os Usuários Brigam</h2>
<p>Você instalou tudo impecável: vácuo nos padrões de elite, carga pesada na balança, rede P-Q-E blindada, zero vazamento. Aí chega segunda-feira às 10h num escritório de advocacia com sistema VRF de <strong>2 tubos</strong> (que opera toda a rede ou em resfriamento ou em aquecimento por vez). O sócio da sala 1 coloca o controle em <strong>18 °C (Frio)</strong> porque veio correndo da rua; a secretária da sala 4 coloca em <strong>25 °C (Quente)</strong> porque está com frio nos pés.</p>
<p>O que acontece? A física não deixa o mesmo tubo principal mandar gás gelado e gás quente ao mesmo tempo! Surge o famoso <strong>Conflito de Modo</strong> (sinalizado na linha como <strong>Erro E0 / conflito de operação</strong>) — e se você não configurou a inteligência da <strong>PCB principal</strong> corretamente, o telefone não vai parar de tocar com o cliente jurando que o ar-condicionado novo "veio com defeito".</p>

<h2>2. A PCB Principal na Ponta dos Dedos: Botões, Chaves e Hierarquia</h2>
<p>No Trane TVR Ultra, a placa principal da unidade externa não é uma caixa-preta intocável — ela oferece <strong>botões físicos de navegação e chaves seletoras (DIP switches / encoders)</strong> justamente para que o técnico molde o comportamento do sistema à realidade política e acústica do prédio.</p>
<p>Configurar a placa sem pressa durante o comissionamento é o que separa uma entrega "funciona mais ou menos" de uma automação predial de alto nível:</p>
<ul>
  <li><strong>Sempre configure com a documentação da placa na mão:</strong> anotar cada chave alterada no relatório de entrega (e nunca mexer em chaves reservadas de fábrica) evita que o próximo técnico — ou você mesmo daqui a um ano — tenha que adivinhar o que foi personalizado.</li>
  <li><strong>Atenção ao fluxo de ar interno da caixa elétrica:</strong> terminou a parametrização e a conferência no display? <strong>Feche corretamente todas as tampas metálicas do painel!</strong> Painel aberto destrói a circulação forçada de ar que refrigera o dissipador do módulo Inverter e permite entrada de chuva e insetos.</li>
</ul>

<h2>3. Resolvendo Conflitos de Modo: Prioridades Inteligentes e o "Modo VIP"</h2>
<p>Como a engenharia resolve a "guerra civil dos termostatos" sem precisar colocar um juiz de paz em cada corredor? Através da programação de <strong>modos de prioridade diretamente na PCB</strong>:</p>
<ul>
  <li><strong>Prioridade Automática (Primeira Demanda / Maioria / Aquecimento ou Resfriamento):</strong> você escolhe a regra de desempate que faz mais sentido para o perfil do prédio. Em regiões quentes ou prédios comerciais corporativos, por exemplo, fixar prioridade de <strong>Resfriamento</strong> (ou bloqueio de aquecimento) impede que uma única pessoa com frio paralise o ar gelado de outras 15 salas.</li>
  <li><strong>O Poder do "Modo VIP":</strong> imagine o consultório do dono da clínica, a sala da presidência ou o quarto principal de uma cobertura. Ao designar aquela evaporadora como <strong>Unidade VIP</strong> na lógica da placa, ela ganha voto de minerva: o modo escolhido na sala VIP define automaticamente o modo do sistema inteiro, encerrando qualquer conflito de modo instantaneamente!</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Metade da Automação é Engenharia, a Outra Metade é Conversa</h4>
  <p>Não adianta programar o Modo VIP perfeito na placa se você não explicar em 2 minutos pro gestor do prédio como funciona um VRF de 2 tubos! Quando o usuário entende que o ícone piscando no controle não é "máquina quebrada", mas sim outra sala operando no modo oposto, você elimina 90% dos chamados falsos no primeiro mês.</p>
</div>

<h2>4. Modos Silenciosos Automáticos: Conforto Acústico Sem Matar a Máquina</h2>
<p>Sabe aquele prédio residencial chique ou hotel boutique onde a condensadora fica na cobertura perto dos quartos do último andar? De dia, com o trânsito da avenida e todo mundo acordado, o ruído normal do ventilador e do compressor passa despercebido. Às 23h, no silêncio absoluto da madrugada, qualquer zumbido vira reclamação no grupo do condomínio!</p>
<p>Os <strong>modos silenciosos automáticos (Silent / Night Silent)</strong> programados na PCB principal resolvem isso de forma genial:</p>
<ul>
  <li>A placa detecta automaticamente a janela noturna (a partir do pico de temperatura diurna mais quente registrado pelo sensor ambiente externo, aguardando o intervalo configurado — tipicamente algumas horas após o pico — para entrar em regime silencioso durante a noite e sair de manhã).</li>
  <li>Nesse período, a PCB reduz a rotação máxima dos ventiladores externos e limita a frequência de pico do compressor, derrubando drasticamente os decibéis (dB) exatamente quando a carga térmica do prédio também já é menor.</li>
  <li><strong>O equilíbrio técnico (sinceridade de campo):</strong> lembre ao cliente que limitar velocidade de ventilador e compressor em horário de pico solar reduz capacidade frigorífica! Por isso o modo silencioso automático (noturno) é tão superior a deixar a máquina travada em modo silencioso 24 horas por dia.</li>
</ul>

<blockquote>
  “Elinor Ostrom na automação: defina prioridade clara na PCB, feche o painel pro ar circular certo e explique as regras de modo ao cliente.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Estratégias de Resolução de Conflito de Modo na PCB (TVR Ultra)</h3>
<table>
  <thead>
    <tr>
      <th>Configuração na PCB</th>
      <th>Como Decide o Modo do Sistema</th>
      <th>Melhor Aplicação Prática</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Modo VIP</strong></td>
      <td>A unidade interna cadastrada como VIP impõe o modo (Frio/Quente) às demais</td>
      <td>Sala da diretoria, suíte master, consultório principal</td>
    </tr>
    <tr>
      <td><strong>Prioridade Resfriamento / Aquecimento</strong></td>
      <td>Um modo fixo sempre vence em caso de conflito (ex.: Frio vence Quente)</td>
      <td>Prédios corporativos em clima tropical ou hotéis em alta temporada</td>
    </tr>
    <tr>
      <td><strong>Primeira Demanda / Maioria</strong></td>
      <td>Quem ligou primeiro ou a maioria de capacidade demandada define o ciclo</td>
      <td>Ambientes compartilhados com governança equilibrada</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Checklist de Automação & Entrega Acústica</h3>
<table>
  <thead>
    <tr>
      <th>Item de Configuração</th>
      <th>O Que Verificar na Entrega</th>
      <th>Benefício Direto</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Regra de prioridade de modo</td>
      <td>Testar propositalmente 1 IDU em Frio e 1 em Quente para validar resposta</td>
      <td>Zero surpresas e fim dos chamados por "conflito de modo"</td>
    </tr>
    <tr>
      <td>Modo silencioso noturno</td>
      <td>Confirmar se há vizinhança/quartos próximos e programar janela noturna adequada</td>
      <td>Conforto acústico sem sacrificar a capacidade sob sol do meio-dia</td>
    </tr>
    <tr>
      <td>Fechamento do painel e documentação</td>
      <td>Registrar todas as chaves ajustadas no laudo e fechar tampas da caixa elétrica</td>
      <td>Resfriamento correto do Inverter e manutenção futura rastreável</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ CUIDADO COM O MODO SILENCIOSO PERMANENTE SOB SOL FORTE</h3>
  <p>Ativar redução acústica severa 24h em um prédio com carga térmica cheia às 14h derruba a rotação dos ventiladores externos e pode provocar queda de capacidade ou até disparo de alta pressão (P1). Prefira o <strong>modo silencioso noturno automático</strong> sempre que o objetivo for silêncio durante o sono.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Teste o Modo VIP Na Frente do Cliente</h3>
  <p>Antes de ir embora da obra, faça a demonstração ao vivo com o gestor: coloque uma sala em Quente e outra em Frio, mostre o comportamento da prioridade configurada e entregue uma folha simples de "Guia Rápido de Operação" colada junto ao controle central. Isso gera percepção imediata de engenharia de elite.</p>
</div>
`,
  },

  6: {
    conteudo_html: `
<h2>1. Enxergando o VRF Como Um Corpo Humano Completo</h2>
<p>Muita gente trava diante de um VRF moderno porque tenta analisá-lo como se fosse uma máquina puramente mecânica da década de 1980. Se você olhar o <strong>Trane TVR Ultra</strong> com essa lente antiga, vai ficar maluco vendo um compressor rodando devagarinho ou parado quando você acha que ele "deveria estar a todo vapor".</p>
<p>A chave didática que destrava qualquer diagnóstico avançado é enxergar o equipamento como um <strong>corpo completo dotado de sistema nervoso central</strong>:</p>
<ul>
  <li><strong>Os Pedidos (Vontade):</strong> vêm dos controles remotos e termostatos de cada ambiente (temperatura desejada, modo de operação, velocidade do ventilador).</li>
  <li><strong>Os Sentidos (Visão e Tato):</strong> são os sensores termistores de temperatura, transdutores e pressostatos espalhados pelas evaporadoras e condensadoras, medindo a realidade física em tempo real.</li>
  <li><strong>O Cérebro (PCB Principal):</strong> recebe todos os pedidos das unidades internas e todos os sinais dos sensores, cruza tudo com dezenas de algoritmos de segurança e eficiência em milissegundos e decide o comando ótimo.</li>
  <li><strong>Os Músculos (Atuadores e Potência):</strong> são o módulo Inverter acionando o compressor, os ventiladores DC, as válvulas de expansão eletrônicas (EEVs), a válvula de 4 vias e as solenoides auxiliares.</li>
</ul>

<h2>2. O Fluxo de Decisão: Pedido → Visão → PCB → Inverter/Válvulas</h2>
<p>Acompanhe um segundo comum da vida de uma PCB principal de TVR Ultra para entender a beleza dessa orquestração:</p>
<ol>
  <li><strong>Entrada de Demanda:</strong> três salas estão ligadas — uma pedindo 21 °C (cheia de gente, temperatura atual 25 °C), outra quase atingindo 23 °C e a terceira já satisfeita no setpoint.</li>
  <li><strong>Leitura Sensorial:</strong> a PCB lê as temperaturas de ambiente (T1), serpentinas internas (T2/T2B), serpentina externa (T3), ar externo (T4), descarga do compressor (T5/Tp) e pressões de sucção e descarga.</li>
  <li><strong>Cálculo e Comando:</strong> a PCB calcula a capacidade instantânea necessária. Envia pulso de abertura maior para a EEV da sala mais quente, fecha quase totalmente a EEV da sala já climatizada e envia o comando de frequência exata (em Hz) para o módulo Inverter acelerar ou reduzir o compressor — enquanto ajusta os ventiladores externos para manter a pressão de condensação na faixa ideal.</li>
  <li><strong>Supervisão Contínua:</strong> se a temperatura de descarga subir rápido demais ou a corrente do Inverter encostar no teto de proteção, a própria PCB entra em <em>limitação de frequência</em> — ela reduz a rotação do compressor voluntariamente para manter a máquina viva em vez de deixá-la queimar!</li>
</ol>

<div class="infobox-dor">
  <h4>🔥 O Erro Clássico de Bancada: Condenar o "Músculo" Que Só Estava Obedecendo ao Cérebro</h4>
  <p>O técnico mede a frequência do compressor em 35 Hz num dia quente, vê que a sala não gela o suficiente e crava o diagnóstico apressado: <em>"Compressor perdeu compressão / Inverter fraco!"</em>. Aí você olha os parâmetros da PCB e descobre que o sensor de descarga estava marcando 115 °C (ou um sensor T3 estava mentindo 68 °C por oxidação no conector), forçando o cérebro eletrônico a segurar o compressor por autoproteção! O músculo estava 100% saudável — ele só estava obedecendo à ordem do cérebro.</p>
</div>

<h2>3. A Conversa Contínua Entre PCB, Compressores e Válvulas</h2>
<p>No TVR Ultra, nenhum componente atua sozinho. Observe como a comunicação entre a PCB principal e os periféricos garante eficiência e segurança simultâneas:</p>
<ul>
  <li><strong>PCB ↔ Módulo Inverter / Compressor:</strong> a placa principal decide a frequência-alvo, mas o driver Inverter monitora corrente de fase, tensão do barramento DC e temperatura do dissipador do IPM em tempo real, reportando qualquer anomalia de volta à placa principal em frações de segundo.</li>
  <li><strong>PCB ↔ Válvulas EEV e Solenoides:</strong> a placa sincroniza abertura de válvulas de expansão, bypass de gás quente, injeção/equalização e retorno de óleo exatamente com a rampa de aceleração do compressor. Se uma bobina de EEV queimar ou perder o contato mecânico, o fluido para de responder aos pulsos — a PCB tenta compensar até o limite e acaba disparando proteção térmica ou de pressão.</li>
  <li><strong>PCB Externa ↔ PCBs Internas:</strong> toda essa coordenação depende de um barramento de comunicação limpo. Se a "conversa" entre o cérebro externo e as placas das evaporadoras falhar, a condensadora perde visibilidade de quem está pedindo carga e entra em parada segura.</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Pergunte Sempre: "O Que o Cérebro Está Vendo?"</h4>
  <p>A frase mais poderosa na frente de qualquer VRF moderno não é "qual peça eu troco?", mas sim: <strong>"o que a PCB está enxergando pelos sensores para estar tomando essa decisão agora?"</strong>. Quando você lê os sensores e os comandos da placa antes de sacar a chave de fenda, o sistema inteiro conta o segredo dele para você.</p>
</div>

<blockquote>
  “Ramón y Cajal no painel: nunca julgue o músculo sem ouvir o cérebro — entenda o fluxo Pedido → Visão → PCB → Inverter antes de condenar qualquer peça.”
</blockquote>

<h2>4. Protocolo de Bancada: Lendo o Cérebro Antes de Trocar Qualquer Peça</h2>
<p>Na prática de obra, o protocolo para respeitar a arquitetura nervosa do TVR Ultra é direto e evita orçamentos constrangedores:</p>
<ol>
  <li><strong>Confirme o pedido:</strong> verifique qual modo e qual setpoint estão ativos nas unidades internas e se não há bloqueio de central ou conflito de modo.</li>
  <li><strong>Audite os sentidos (sensores):</strong> compare o valor lido pelos termistores/transdutores com termômetro de contato e manifold reais — sensor mentiroso faz o cérebro reagir a um incêndio que não existe.</li>
  <li><strong>Consulte limitações ativas:</strong> confirme se a PCB reduziu a frequência do Inverter por temperatura de descarga, condensação alta, corrente ou temperatura do dissipador do IPM antes de julgar o compressor ou a placa.</li>
</ol>
`,
    tabelas_html: `
<h3>Tabela 1 — Anatomia Funcional do "Sistema Nervoso" do TVR Ultra</h3>
<table>
  <thead>
    <tr>
      <th>Analogia Corporal</th>
      <th>Camada no TVR Ultra</th>
      <th>Componentes Reais</th>
      <th>Sintoma Quando Esta Camada Falha</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Vontade / Pedido</strong></td>
      <td>Interface do Usuário</td>
      <td>Controles remotos, termostatos de parede, automação central</td>
      <td>Máquina não recebe comando ou entra em conflito de modo</td>
    </tr>
    <tr>
      <td><strong>Sentidos (Visão/Tato)</strong></td>
      <td>Rede de Sensores</td>
      <td>Termistores (ar, serpentinas, descarga), transdutores e pressostatos</td>
      <td>Cérebro recebe "alucinação" e limita frequência ou dispara alarme falso</td>
    </tr>
    <tr>
      <td><strong>Cérebro</strong></td>
      <td>Processamento & Lógica</td>
      <td>Placa Principal (Main PCB) da ODU + PCBs das IDUs</td>
      <td>Ausência de comando, travamento de comunicação ou erro de EEPROM</td>
    </tr>
    <tr>
      <td><strong>Músculos</strong></td>
      <td>Potência & Atuação</td>
      <td>Módulo Inverter, Compressores, Ventiladores DC, EEVs, Válvula 4 vias</td>
      <td>Cérebro envia ordem correta, mas o atuador não responde fisicamente</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Sequência de Raciocínio Antes de Condenar Qualquer Componente</h3>
<table>
  <thead>
    <tr>
      <th>Passo</th>
      <th>Pergunta de Bancada</th>
      <th>Verificação Prática</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1</strong></td>
      <td>O pedido das IDUs está chegando à ODU?</td>
      <td>Conferir contagem de IDUs no display e ausência de falha de rede</td>
    </tr>
    <tr>
      <td><strong>2</strong></td>
      <td>Os sensores estão informando a realidade física?</td>
      <td>Comparar leitura dos sensores/termistores com termômetro e manifold reais</td>
    </tr>
    <tr>
      <td><strong>3</strong></td>
      <td>A PCB está em limitação de proteção?</td>
      <td>Verificar temperatura de descarga, condensador, corrente e dissipador IPM</td>
    </tr>
    <tr>
      <td><strong>4</strong></td>
      <td>O comando chega ao atuador (Inverter/EEV/ventilador)?</td>
      <td>Só após validar os passos 1 a 3 testar e diagnosticar o atuador suspeito</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ NUNCA CONDENE O COMPRESSOR POR BAIXA FREQUÊNCIA SEM CHECAR LIMITAÇÕES DA PCB</h3>
  <p>Um compressor Inverter travado em frequência reduzida quase sempre está obedecendo a um limite de proteção térmica, de pressão ou de corrente imposto pela placa principal. Trocar o compressor sem descobrir quem acionou a proteção fará o compressor novo repetir exatamente o mesmo comportamento!</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Mapeie Causa vs. Efeito no Caderno</h3>
  <p>Desenhe uma seta simples no bloco de notas: <code>Pedido → Sensores → PCB → Atuadores</code>. Em qualquer defeito complexo, comece verificando da esquerda para a direita. Em menos de 10 minutos você descobre exatamente em qual elo a corrente quebrou.</p>
</div>
`,
  },

  7: {
    conteudo_html: `
<h2>1. Acabando Com o Pânico Diante do Diagrama Elétrico</h2>
<p>Seja 100% honesto: na primeira vez que você abriu a tampa de uma condensadora VRF e viu aquele mapa elétrico colado na chapa metálica — cheio de quadradinhos, siglas CN1, CN2, P, Q, E, dezenas de linhas cruzando de um lado pro outro — deu uma leve vontade de fechar a tampa e fingir que nunca viu aquilo, não deu? Relaxa: todo profissional passou por esse momento.</p>
<p>O segredo dos mestres de diagnóstico não é decorar o diagrama inteiro de cabeça (ninguém saudável decora 80 conectores de placa!). O segredo é <strong>quebrar a selva de fios em 4 famílias lógicas</strong> que existem em praticamente qualquer VRF moderno. Quando você aplica esse filtro, o emaranhado vira um mapa cristalino em menos de 2 minutos.</p>

<h2>2. O Método das 4 Famílias Lógicas do Mapa Elétrico</h2>
<p>Sempre que encarar o diagrama elétrico do <strong>Trane TVR Ultra</strong>, pegue mentalmente quatro marca-textos e classifique cada conector da placa principal em uma destas quatro famílias:</p>
<ul>
  <li><strong>1. Família da Visão (Sensores):</strong> conectores finos de baixa tensão (geralmente 2 ou 3 fios) ligados aos termistores NTC (temperatura de ar, serpentina, descarga, tubulação) e transdutores/pressostatos. Eles <em>levam informação do mundo físico para dentro da PCB</em>.</li>
  <li><strong>2. Família dos Músculos (Válvulas Atuadoras):</strong> bobinas das Válvulas de Expansão Eletrônicas (EEVs, geralmente 5 ou 6 fios do motor de passo), válvula reversora de 4 vias e válvulas solenoides de bypass/óleo. Elas <em>recebem comando da PCB para redirecionar ou dosar o fluido</em>.</li>
  <li><strong>3. Família do Sopro (Ventiladores):</strong> motores de ventilador DC (ou AC em modelos específicos) e seus respectivos módulos de acionamento. Garantem a troca de calor no condensador e nas evaporadoras — sem sopro, a pressão dispara em segundos.</li>
  <li><strong>4. Família da Fala (Portas de Comunicação):</strong> os bornes seriais <strong>P, Q e E</strong> (e comunicação entre condensadoras quando modular). É por essa família que a placa externa "conversa" com todas as unidades internas. Se essa família fica muda ou cheia de ruído, o sistema perde a coordenação e grita erro de comunicação!</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Como Ler Qualquer Placa Em 90 Segundos</h4>
  <p>Na frente do cliente, quem abre o painel e começa a puxar fio aleatório passa insegurança. Quem olha o diagrama colado na tampa e diz com calma: <em>"Esse código é da Família da Fala — vamos direto nos bornes P, Q e E sem mexer em nenhum sensor nem válvula à toa"</em> mostra domínio absoluto do ofício.</p>
</div>

<h2>3. Estudo de Caso Real: Caçando o Erro E2 Pelos Cabos P, Q e E</h2>
<p>Vamos colocar o chapéu de detetive na prática com um dos chamados mais famosos do universo VRF: o temido <strong>Erro E2 (Falha de Comunicação entre Unidade Externa e Unidades Internas)</strong>. O instalador apressado olha o E2 piscando, coça a cabeça e solta o clássico: <em>"É placa principal queimada, chefe!"</em>. Já o detetive de elite rastreia o fluxo da informação pelos cabos <strong>P, Q e E</strong> com método cirúrgico:</p>
<ol>
  <li><strong>Inspeção Física e Polaridade (O Básico Que Derruba Gigantes):</strong> verifique se P está ligado em P, Q em Q e E em E em toda a cadeia — uma única emenda invertida no meio do forro (P trocado com Q) ou um parafuso de borne frouxo derruba a conversa da rede inteira!</li>
  <li><strong>Conferência de Alimentação das Evaporadoras:</strong> parece bobagem, mas se um disjuntor de um grupo de unidades internas desarmou, aquelas placas ficam desligadas e param de responder à ODU — gerando falha de comunicação sem nenhum fio rompido!</li>
  <li><strong>Topologia, Ruído e Terminação:</strong> confira se o cabo de comunicação é blindado, se não foi passado colado em cabos de força 380V (gerando interferência eletromagnética) e se a rede segue em cadeia limpa sem ramificações caóticas.</li>
  <li><strong>Teste por Divisão ao Meio (Técnica da Bipartição):</strong> num prédio com 16 evaporadoras dando E2, não saia testando da 1 até a 16 no desespero! Desconecte a rede no meio (na IDU 8). Se as 8 primeiras voltarem a comunicar sem erro, o defeito está garantidamente entre a 9 e a 16! Divida ao meio de novo (na 12) e em apenas <strong>3 ou 4 passos</strong> você isola exatamente qual trecho de cabo ou qual placa interna está matando o barramento!</li>
</ol>

<div class="infobox-dor">
  <h4>🔥 A Emenda Invertida Que Ia Custar Uma Placa Principal Nova</h4>
  <p>Numa reforma de escritório, o eletricista predial mexeu numa luminária de forro, esbarrou na caixa de passagem do cabo blindado P-Q-E e "refez" a emenda rapidinho sem olhar as cores — invertendo P com Q. A condensadora acusou E2. O primeiro orçamento pedia troca da placa principal da ODU! Usando a técnica da bipartição e checando continuidade/polaridade nos bornes P, Q e E, o detetive achou a emenda invertida em 20 minutos — custo de peça: zero reais!</p>
</div>

<blockquote>
  “Sherlock Holmes no painel: divida o diagrama nas 4 famílias, leia o fluxo do sinal antes de tocar na chave e nunca troque peça no escuro.”
</blockquote>

<h2>4. Checklist do Detetive: Saindo do Erro E2 Sem Gastar Um Real em Peça Errada</h2>
<p>Antes de fechar o diagnóstico em qualquer chamado de comunicação ou falha de mapa elétrico, valide estes quatro pontos no seu caderno de campo:</p>
<ol>
  <li><strong>Energia em todas as pontas:</strong> confirme disjuntores ligados em 100% das evaporadoras e na condensadora.</li>
  <li><strong>Continuidade e polaridade P-Q-E:</strong> valide visualmente e no multímetro que não houve inversão de par em nenhuma caixa de passagem no forro.</li>
  <li><strong>Isolamento por bipartição:</strong> divida a rede ao meio para apontar exatamente qual segmento ou placa está derrubando o barramento.</li>
  <li><strong>Afastamento de EMI e terminação:</strong> garanta cabo blindado longe da força e resistor de terminação correto no fim da cadeia.</li>
</ol>
`,
    tabelas_html: `
<h3>Tabela 1 — As 4 Famílias Lógicas Para Ler Qualquer Diagrama TVR Ultra</h3>
<table>
  <thead>
    <tr>
      <th>Família Lógica</th>
      <th>Componentes Típicos</th>
      <th>Sentido do Sinal</th>
      <th>Instrumento Principal de Teste</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Visão</strong></td>
      <td>Termistores NTC, transdutores, pressostatos</td>
      <td>Campo → PCB</td>
      <td>Multímetro em Ohms (kΩ) / continuidade + termômetro real</td>
    </tr>
    <tr>
      <td><strong>Músculos</strong></td>
      <td>EEVs, válvula 4 vias, solenoides</td>
      <td>PCB → Campo</td>
      <td>Multímetro (resistência de bobina e tensão de acionamento)</td>
    </tr>
    <tr>
      <td><strong>Sopro</strong></td>
      <td>Motores de ventilador (ODU e IDUs)</td>
      <td>PCB ↔ Motor</td>
      <td>Multímetro (tensão DC/AC, sinais de feedback) + giro mecânico livre</td>
    </tr>
    <tr>
      <td><strong>Fala</strong></td>
      <td>Barramento serial <strong>P, Q e E</strong></td>
      <td>Bidirecional (ODU ↔ IDUs)</td>
      <td>Multímetro (continuidade, resistência do barramento e tensão de sinal)</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Roteiro Detetive Para Resolver o Erro E2 Sem Trocar Placa à Toa</h3>
<table>
  <thead>
    <tr>
      <th>Etapa</th>
      <th>Checagem em Campo</th>
      <th>O Que Ela Elimina</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1</strong></td>
      <td>Todas as IDUs e a ODU estão energizadas?</td>
      <td>Disjuntor desligado de evaporadora simulando erro de rede</td>
    </tr>
    <tr>
      <td><strong>2</strong></td>
      <td>Polaridade P-P, Q-Q, E-E e aperto dos bornes</td>
      <td>Fio invertido em emenda ou mau contato mecânico</td>
    </tr>
    <tr>
      <td><strong>3</strong></td>
      <td>Teste de bipartição (desconectar no meio da cadeia)</td>
      <td>Isola em minutos o trecho de cabo rompido ou placa em curto no barramento</td>
    </tr>
    <tr>
      <td><strong>4</strong></td>
      <td>Inspeção de blindagem, afastamento de força e terminação</td>
      <td>Ruído eletromagnético (EMI) e reflexão de sinal</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ DESLIGUE A ENERGIA ANTES DE DESCONECTAR BORNES OU FAZER BIPARTIÇÃO</h3>
  <p>Desconectar ou reconectar cabos de comunicação com placas energizadas pode gerar surtos transitórios nos transceptores RS-485 e transformar um simples fio invertido numa placa realmente queimada. Sempre desenergize, aguarde descarga segura e só então manipule os bornes P, Q e E.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — A Bipartição Economiza Horas no Forro</h3>
  <p>Em uma linha com 16 ou 32 evaporadoras em Erro E2, jamais abra uma por uma do início ao fim. Corte a rede exatamente na metade e veja se o erro some na primeira metade. Em no máximo 4 ou 5 cortes lógicos você chega cirurgicamente à unidade ou emenda culpada!</p>
</div>
`,
  },

  8: {
    conteudo_html: `
<h2>1. O Grande Encerramento: Quando o Display Pisca em Vermelho</h2>
<p>Chegamos à última aula da jornada TVR Ultra, e ela começa exatamente naquela cena que faz o coração de qualquer técnico bater mais forte: você chega na cobertura ou no painel central e o display está piscando códigos vermelhos como <strong>P1</strong> ou <strong>PL</strong>. O gerente do prédio está olhando por cima do seu ombro perguntando <em>"vai demorar muito? o pessoal já está reclamando!"</em>.</p>
<p>É nesse minuto exato que se separa o técnico comum do <strong>especialista em diagnóstico de elite</strong>. O técnico comum entra em pânico, chuta a peça mais cara para tentar "garantir" ou fica religando o disjuntor. O especialista respira fundo, pega o multímetro, abre a tabela do fabricante e aplica um método científico de <strong>troubleshooting estruturado</strong> que prova a causa raiz antes de comprar um único parafuso.</p>

<h2>2. A Árvore de Diagnóstico: Separando Pressão, Temperatura e Eletrônica</h2>
<p>Para não girar em círculos num sistema VRF complexo, todo código vermelho precisa ser imediatamente classificado em uma de três grandes rotas de investigação:</p>
<ul>
  <li><strong>Rota 1 — Problemas de Pressão (ex.: P1 — Alta Pressão):</strong> a pergunta-mestra é <em>"o calor está conseguindo sair do sistema?"</em>. Valide fisicamente a condensadora: aletas limpas, ventiladores girando na velocidade certa, descarga de ar livre sem obstáculos ou recirculação, válvulas de serviço 100% abertas e leitura real de pressão no manifold cruzada com a temperatura de saturação.</li>
  <li><strong>Rota 2 — Problemas de Superaquecimento / Temperatura (ex.: P4, P5):</strong> a pergunta-mestra é <em>"a temperatura física do tubo/descarga está realmente fora de faixa ou o sensor está mentindo?"</em>. Meça o tubo com termopar externo confiável e compare com o que a máquina acredita estar acontecendo. Se o tubo está quente de verdade, investigue fluxo de massa (carga, EEV, filtro, vazão de ar). Se o tubo está normal, teste o termistor!</li>
  <li><strong>Rota 3 — Falhas Eletrônicas / Potência (ex.: PL — Proteção do Módulo Inverter / Barramento DC):</strong> o código <strong>PL</strong> aponta para uma anomalia crítica na etapa de potência/Inverter (como tensão fora de faixa no barramento DC ou proteção do módulo de potência/IPM, frequentemente agravada por queda de tensão da rede elétrica, superaquecimento do dissipador do módulo ou sobrecarga mecânica do compressor). Antes de condenar a placa Inverter, cheque sempre: <strong>alimentação trifásica de entrada, aperto dos bornes de potência, resfriamento do dissipador/ventilação da caixa elétrica e isolação/bobinas do compressor!</strong></li>
</ul>

<div class="infobox-dor">
  <h4>🔥 O Ninho de Pombo Que Derrubava o Prédio Pelo Código PL</h4>
  <p>Numa cobertura comercial, o TVR Ultra desarmava todo dia no início da tarde piscando proteção no módulo Inverter (PL). Já tinham orçado uma placa Inverter nova! Ao abrir a unidade com calma e seguir o roteiro completo, descobrimos que o duto de ventilação do dissipador de calor da caixa elétrica estava parcialmente obstruído por restos de ninho de pombo e sujeira grossa — o módulo de potência superaquecia sob carga alta e desligava para não derreter. Limpeza técnica + revisão de bornes + tela de proteção: zero placa trocada e cliente encantado com a honestidade!</p>
</div>

<h2>3. A Arma Secreta na Prática: Testando Termistores Com Multímetro e Tabela</h2>
<p>Um sensor termistor NTC custa uma fração minúscula perto de uma PCB ou de um compressor — mas um único termistor alterado (com desvio ôhmico por infiltração de umidade ou fadiga térmica) faz a placa tomar decisões completamente erradas e derrubar um sistema de dezenas de HPs.</p>
<p>Veja o passo a passo exato da bancada de elite para testar qualquer sensor termistor isoladamente, sem chutômetro:</p>
<ol>
  <li><strong>Desenergize o equipamento com segurança</strong> e aguarde o tempo de descarga elétrica do barramento.</li>
  <li><strong>Desconecte o plugue do termistor da PCB:</strong> <em>nunca</em> meça resistência com o sensor espetado na placa, porque os circuitos internos da PCB ficam em paralelo e falseiam totalmente a leitura do multímetro!</li>
  <li><strong>Meça a temperatura real do bulbo do sensor:</strong> use um termômetro digital confiável encostado no mesmo ambiente (ou em copo de água com temperatura conhecida para teste de precisão) e anote a temperatura exata em °C.</li>
  <li><strong>Selecione a escala de Ohms (kΩ) no multímetro</strong> e meça a resistência entre os dois pinos do conector do sensor.</li>
  <li><strong>Cruze com a Tabela Temperatura × Resistência do Manual do Fabricante:</strong> como o termistor é <strong>NTC (Negative Temperature Coefficient)</strong>, quanto <em>maior</em> a temperatura, <em>menor</em> a resistência em kΩ — e quanto <em>mais frio</em>, <em>maior</em> a resistência.
    <ul>
      <li>Leitura igual a <strong>infinito (OL)</strong> = sensor ou cabo <strong>aberto (rompido)</strong>.</li>
      <li>Leitura próxima a <strong>0 Ω</strong> = sensor ou cabo em <strong>curto-circuito</strong>.</li>
      <li>Leitura presente, mas muito desviada do valor da tabela para aquela temperatura (ex.: marcando resistência de 60 °C quando o tubo está a 25 °C) = <strong>sensor descalibrado ("mentiroso")</strong> — substitua imediatamente!</li>
    </ul>
  </li>
</ol>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Dinheiro Que Fica no Seu Bolso e na Sua Reputação</h4>
  <p>Trocar placa no chute te dá dor de cabeça, gera prejuízo quando o defeito volta no dia seguinte e destrói a confiança do cliente. Provar na ponta do multímetro — com a tabela do fabricante aberta do lado — que um sensor de R$ 80 estava enganando uma máquina de R$ 200 mil é o que faz o cliente salvar seu número nos favoritos e nunca mais discutir seu valor de hora técnica.</p>
</div>

<blockquote>
  “Galileu na bancada: isole o sensor, meça no multímetro, confira na tabela do fabricante e prove a causa raiz antes de comprar qualquer peça.”
</blockquote>

<h2>4. Fechando o Laudo de Elite: Como Provar o Diagnóstico Para o Cliente</h2>
<p>Um diagnóstico só está realmente concluído quando você consegue explicar causa, prova e solução em três linhas claras no laudo técnico:</p>
<ol>
  <li><strong>Código e Rota Física:</strong> registre o código exibido (ex.: P1, P4, P5 ou PL) e a família de investigação percorrida (pressão, temperatura ou potência).</li>
  <li><strong>Medição Real vs. Referência:</strong> anote lado a lado o valor medido no instrumento (pressão no manifold, °C no termopar, kΩ do termistor isolado ou tensão de entrada) e a faixa especificada no manual do fabricante.</li>
  <li><strong>Ação Corretiva e Validação em Regime:</strong> após sanar a causa raiz, acompanhe a máquina estabilizar sem códigos de erro e registre os parâmetros finais — fechando o ciclo como verdadeiro especialista em VRF.</li>
</ol>
`,
    tabelas_html: `
<h3>Tabela 1 — Matriz Rápida de Troubleshooting de Elite (TVR Ultra)</h3>
<table>
  <thead>
    <tr>
      <th>Família de Falha</th>
      <th>Exemplos Clássicos</th>
      <th>Primeiro Bloco de Verificação Física</th>
      <th>Erro Comum a Evitar</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Pressão</strong></td>
      <td><strong>P1</strong> (Alta pressão)</td>
      <td>Serpentina, ventiladores, recirculação de ar, válvulas abertas, pressão real no manifold</td>
      <td>Recolher ou tirar gás antes de limpar condensador e checar ventilação</td>
    </tr>
    <tr>
      <td><strong>Temperatura / Superaquecimento</strong></td>
      <td><strong>P4 / P5</strong></td>
      <td>Termopar externo real vs. teste isolado do termistor NTC com multímetro e tabela</td>
      <td>Condenar PCB sem medir o termistor fora da placa</td>
    </tr>
    <tr>
      <td><strong>Eletrônica / Potência</strong></td>
      <td><strong>PL</strong> (Inverter / DC Bus)</td>
      <td>Tensão trifásica de entrada, bornes de força, resfriamento do dissipador IPM, bobinas do compressor</td>
      <td>Trocar módulo Inverter novo sem validar alimentação e compressor</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Leitura do Teste de Termistor NTC no Multímetro (Fora da PCB)</h3>
<table>
  <thead>
    <tr>
      <th>Leitura no Multímetro (Escala kΩ)</th>
      <th>Diagnóstico Técnico</th>
      <th>Ação Recomendada</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Dentro da curva da tabela do manual</strong> (para a temp. real medida)</td>
      <td>Sensor íntegro</td>
      <td>Avance para inspeção do chicote/conector ou da causa física real</td>
    </tr>
    <tr>
      <td><strong>OL / Infinito</strong></td>
      <td>Circuito aberto (cabo partido ou bulbo rompido)</td>
      <td>Inspecione continuidade do chicote e substitua o sensor</td>
    </tr>
    <tr>
      <td><strong>~0 Ω</strong></td>
      <td>Curto-circuito no cabo ou no elemento NTC</td>
      <td>Verifique esmagamento de fio na carenagem e substitua o sensor</td>
    </tr>
    <tr>
      <td><strong>Desvio acentuado da tabela</strong> (ex.: temperatura fantasma)</td>
      <td>Termistor descalibrado (deriva térmica / umidade)</td>
      <td>Substitua por sensor original de mesma curva NTC (kΩ a 25 °C)</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ NUNCA MEÇA RESISTÊNCIA COM O SENSOR CONECTADO NA PLACA!</h3>
  <p>Medir Ohms com o conector espetado na PCB lê a resistência equivalente do circuito interno da placa junto com o termistor, gerando um valor falso que te leva a condenar peça boa (ou aprovar peça ruim). Sempre desenergize a máquina e <strong>desplugue o sensor da PCB</strong> antes de colocar as pontas do multímetro.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — O Teste Dinâmico do "Dedo Quente"</h3>
  <p>Com o termistor desconectado e conectado às garras do multímetro em kΩ, aqueça o bulbo levemente segurando-o entre os dedos: em um NTC saudável, a resistência deve <strong>cair de forma suave, contínua e sem saltos malucos</strong>. Se pular de 10 kΩ para OL ou oscilar bruscamente ao mexer no rabicho, você acabou de pegar uma falha intermitente no flagra!</p>
</div>
`,
  },
};

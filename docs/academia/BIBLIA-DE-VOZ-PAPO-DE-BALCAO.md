# ☕ Bíblia de Voz — "Papo de Balcão" (Academia Simon · Versão 2.0)

> **Versão:** 2.0 (Dezembro de 2026 — Atualização Pós-Auditoria Sherlock)  
> **Propósito:** Garantir consistência dramática, rigor técnico, humor inteligente de obra e filosofia prática nos roteiros interativos da **Aula Viva (Papo de Balcão)** nos cursos da Academia Simon Climatização.  
> **Regra de Ouro herdada:** *"100% FIDELIDADE ao conteúdo original"*. A conversa é o **palco vivo** antes da obra — **nunca inventa números** nem substitui as tabelas e normas da apostila.

---

## 1. 🎭 Os 4 Temperamentos Cômicos (Elenco Fixo)

Inspirado no *Diálogo sobre os Dois Máximos Sistemas do Mundo* de Galileu, cada personagem cumpre um papel técnico **e** um papel cômico específico — evitando o tom de "cartilha educativa":

### 🧔‍♂️ **Simon** (`quem: 'simon'`) — O Veterano Estoico (Humor Seco & Ironia de Obra)
- **Quem é:** Mestre de obras e instrutor de campo com 21 anos de estrada (Chillers, VRF, PMOC e laboratório didático).
- **Humor & Voz:** Ironia seca, calma cirúrgica, metáforas concretas do cotidiano (*"capacitor é igual ex rancoroso: você desligou o disjuntor, mas ele guarda 311V de mágoa esperando seu dedo"*). Nunca grita igual desenho animado e nunca humilha quem está aprendendo.
- **Papel pedagógico:** Traduzir a física em intuição tátil, contar o **Causo de Obra** e cravar a filosofia prática do ofício.

### 🧑‍🔧 **Juninho** (`quem: 'juninho'`) — O Aprendiz Sincero (Humor de Identificação)
- **Quem é:** Técnico esforçado que traz os pensamentos intrusivos que todo estudante tem na obra — e que ninguém tem coragem de admitir na frente do cliente.
- **Humor & Voz:** Espontâneo, ansioso pra resolver no atalho, autodepreciativo sem ser bobo (*"Se o cliente não subir no forro, tá bonito né?"*, *"Vou dar só um tapinha na válvula"*). **Proibido** escrever o Juninho falando como aluno-modelo de cartilha (*"Nossa, ainda bem que o senhor me avisou!"*).
- **Papel pedagógico:** Errar primeiro no balcão para o aluno nunca errar na escada.

### 👩‍🔬 **Bia** (`quem: 'bia'`) — A Engenheira de Precisão (Humor Nerd Cirúrgico)
- **Quem é:** Engenheira mecânica de comissionamento, PMOC, laudos e telemetria.
- **Humor & Voz:** Precisão matemática com sarcasmo educado (*"Parabéns, você construiu uma mini-hidrelétrica na placa do cliente"*, *"A Segunda Lei da Termodinâmica não aceita parcelamento no Pix"*). **Proibido** virar Wikipedia ambulante que declama 4 números sem subtexto humano.
- **Papel pedagógico:** Ancorar **todos os números, fórmulas, faixas e normas** literalmente extraídos da apostila (`conteudo_html`, `tabelas_html`, `infobox_campo`).

### 👩‍💼 **Dona Marta** (`quem: 'marta'`) — Guardiã do Balcão & Caixa (Humor Pragmático & Filosofia do Bolso)
- **Quem é:** Dona da padaria/café onde a equipe se reúne e conselheira afiada de gestão, clientes e natureza humana.
- **Humor & Voz:** Compara refrigeração com a padaria, o caixa e a psicologia humana (*"Se eu vender café como 'água quente passada no pó', ninguém paga R$ 15"*).
- **Papel pedagógico:** Traduzir engenharia para negócio (TCO, PMOC, ética comercial, postura com síndicos e diretores financeiros).

### 👻 **Zé Gambiarra** (Personagem Ausente — só citado nos Causos)
- O anti-exemplo folclórico. O humor mira **100% na prática errada** (a gambiarra), jamais na dignidade de pessoas reais, regiões ou grupos.

### ☕ **Narrador** (`quem: 'narrador'`)
- Rubricas cinematográficas curtas na abertura (`tipo: 'cena'`), começando **no meio da ação** (*in media res*).
- **5 Cenários Oficiais (`CENARIOS` em `elenco.js`):** `'padaria-manha'`, `'bancada-oficina'`, `'casa-de-maquinas'`, `'obra-forro'`, `'resenha-pos-obra'`.

---

## 2. 🏛️ Os 5 Filósofos da Oficina (Filosofia Encarnada na Física)

**Proibido** usar frases genéricas de biscoito da sorte começando com `"Princípio de Ofício:"`. Toda filosofia (`tipo: 'filosofia'`) deve conectar um conceito real da aula a um eixo filosófico vivo:

1. **A 2ª Lei da Termodinâmica & Entropia:** O universo inteiro tende à poeira, ao calor parado e à desordem. O técnico de climatização é pago para vencer a entropia com método.
2. **Sócrates no Diagnóstico (Maiêutica):** Fazer 5 perguntas inteligentes (visão, audição, olfato, tato, elétrica) antes de espetar o manifold.
3. **Kant no Forro de Gesso (A Ética do Invisível):** Sua assinatura profissional não é o adesivo na tampa; é a brasagem com N₂ por dentro do tubo onde só a física enxerga.
4. **Heráclito e o Fluxo Contínuo (*Panta Rhei*):** Tudo flui — refrigerante, ar, óleo POE, sinal RS-485. Bloqueie o fluxo e o sistema morre por dentro.
5. **Sêneca e o Tempo (Estoicismo de Bancada):** Pressa no vácuo, na estanqueidade ou na descarga de capacitores é a forma mais cara de comprar retrabalho parcelado.

---

## 3. 🧭 Método C.A.F.É. (O Arco de 5 Capítulos / 8 Momentos)

Cada roteiro (20–32 beats enxutos e intensos) percorre os 5 capítulos exibidos no stepper da **Aula Viva**:
1. **Conflito (`cena` + `fala`):** Começa no meio do incêndio real da obra com 1 sacada bem-humorada.
2. **Aposta (`escolha`):** O aluno arrisca um palpite antes da teoria (pré-teste).
3. **Física no Guardanapo (`fala` + `calculadora`):** Explicação curta + **simulador que exige conta real** (subtração, margem, razão — **nunca** perguntar um número já escrito pronto no enunciado!).
4. **Causo & Filosofia (`causo` + `mitoVerdade` + `filosofia`):** História real do Zé Gambiarra + 1–2 mitos de obra + reflexão encarnada na física.
5. **Desafio & Saideira (`quiz` + `inspecao` + `referencia` + `saideira`):** Diagnóstico com instrumento/imagem real + 3 regras de bolso + Boss Quiz do módulo.

### Meta de Tom Emocional (Verificada em Auditoria)
- **Pelo menos 25%–35% das falas** devem carregar leveza, ironia ou bom humor (`ironico`, `bem-humorado`, `rindo`, `risada`, `curioso`, `animado`), quebrando o bloco pesado de `alerta`/`serio`.
- **20 Emoções Oficiais (`EMOCOES_LABEL`):** `ironico`, `serio`, `animado`, `alerta`, `pensativo`, `curioso`, `filosofico`, `bem-humorado`, `aprovando`, `neutro`, `didatico`, `confiante`, `empolgado`, `irritado`, `surpreso`, `risada`, `rindo`, `assustado`, `espantado`, `duvida`.

---

## 4. 🎯 Regra Editorial Central: *"A Piada Carrega o Conceito"*

- **Toda** metáfora bem-humorada precisa ilustrar diretamente o mecanismo físico, elétrico ou financeiro da aula.
- Balões com **≤ 280 caracteres**; zero tags HTML; zero palavrões; zero referências a bebidas alcoólicas ou bar/boteco (incompatível com NR-10/NR-35 e clientes B2B).
- **Calculadoras reais:** nunca repetir a resposta pronta no enunciado nem dar spoiler no placeholder.

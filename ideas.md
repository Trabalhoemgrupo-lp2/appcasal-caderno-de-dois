# Direção de design — appCasal Web

## Três abordagens consideradas

| Tema | Breve introdução | Probabilidade |
|---|---|---:|
| **Caderno de Dois** | Um espaço íntimo com a sensibilidade de um diário compartilhado: papel quente, recortes de bilhetes e uma cronologia viva do casal. A interface deve parecer pessoal, serena e feita para voltar todos os dias. | 0.07 |
| **Jardim de Bolso** | Uma direção orgânica, leve e solar, em que fotos e lembranças florescem em pequenos agrupamentos. O tom seria mais lúdico e ilustrativo, com gestos suaves e formas botânicas discretas. | 0.03 |
| **Sala de Estar Digital** | Uma experiência editorial contemporânea, com superfícies sóbrias, fotografias grandes e estrutura de revista. O foco seria uma sensação de refúgio adulto e silencioso. | 0.09 |

## Direção escolhida: Caderno de Dois

### Movimento de design

**Editorial intimista contemporâneo**, inspirado em diários de viagem, papéis de carta e álbuns pessoais, reinterpretados com clareza digital. A interface não imita um caderno literalmente; ela usa suas qualidades afetivas — ritmo, camadas e pequenas imperfeições — para dar humanidade ao produto.

### Princípios centrais

1. **Privacidade percebida:** cada superfície deve comunicar que aquele espaço pertence apenas ao casal.
2. **Memória em movimento:** conteúdo recente recebe presença, enquanto registros antigos continuam acessíveis como uma linha do tempo.
3. **Calor sem excesso:** a paleta e os materiais evocam proximidade sem recorrer a clichês visuais românticos.
4. **Clareza antes de ornamento:** a textura e os gestos visuais reforçam a hierarquia, nunca competem com leitura ou ação.

### Filosofia de cores

O plano de fundo será um **marfim rosado**, como papel bem cuidado, para reduzir o brilho do branco puro. A cor de assinatura será o **hibisco queimado** (`#C95767`): viva o suficiente para indicar afeto e ação, mas mais editorial que um rosa doce. Tons de ameixa profunda estabelecem contraste, enquanto verde-sálvia e dourado-claro aparecem só como acentos de contexto, por exemplo em plano concluído e data especial.

### Paradigma de layout

Em telas grandes, a aplicação usa uma composição assimétrica de **três ritmos**: uma barra lateral fina e fixa para identidade e navegação; uma coluna principal de narrativa para feed e chat; e uma coluna de contexto, com a próxima data, presença do casal e um cartão-resumo. Em telas pequenas, a barra lateral vira uma barra inferior e a coluna contextual se transforma em blocos intercalados no fluxo, evitando esconder informação importante.

### Elementos de assinatura

1. **Linha de vínculo:** um traço fino de hibisco que conecta os dois avatares e reaparece como divisor temporal entre entradas.
2. **Bilhete recortado:** cartões de recados usam um canto sutilmente deslocado, como papel dobrado, apenas em conteúdos pessoais e destaques.
3. **Marcadores de memória:** pequenos discos de cor com data curta para ancorar posts, mensagens e planos sem recorrer a ícones decorativos em excesso.

### Filosofia de interação

As ações devem parecer simples e próximas: escrever um recado abre um campo que cresce naturalmente; enviar uma mensagem tem retorno imediato; salvar um plano confirma com um pequeno selo visual. Interações recorrentes permanecem rápidas, enquanto momentos importantes — como concluir um plano — recebem uma animação breve e tátil.

### Animação

Entradas de cards usam opacidade e deslocamento vertical de 10px, em cascata de 45ms e duração de 220ms. O painel de composição de post deve expandir com uma transição curta, sem deslocar bruscamente a página. Os elementos respeitam `prefers-reduced-motion`; nesse caso, o movimento é removido e a hierarquia permanece visualmente clara.

### Sistema tipográfico

**DM Serif Display** conduz títulos, datas especiais e pequenos trechos editoriais; **Manrope** sustenta interface, mensagens e formulários. Títulos usam espaçamento mais fechado e peso moderado; texto de interface usa tamanhos compactos porém confortáveis, com alto contraste e linhas curtas nos cartões de conversa.

### Essência da marca

> **appCasal é o espaço privado para dois transformarem conversas, planos e pequenos momentos em uma memória compartilhada.**

Personalidade: **íntima, cuidadosa e contemporânea**.

### Voz da marca

A escrita deve ser próxima e específica, sem frases genéricas de aplicativo. Chamadas incentivam continuidade e não urgência artificial.

- “Deixa um pedaço do seu dia aqui.”
- “O próximo capítulo de vocês começa com uma mensagem.”

### Wordmark e logo

O símbolo será formado por **dois arcos orgânicos entrelaçados**, sugerindo um elo e um coração abstrato, sem texto no próprio ícone. O nome “appCasal” aparece em DM Serif Display com um detalhe de ponto hibisco no “a”, criando uma assinatura tipográfica própria quando o espaço permitir.

### Cor de assinatura

**Hibisco queimado — `#C95767`**. Esta cor deve aparecer em ações principais, no elo entre avatares e em microdetalhes que sinalizam vínculo.

## Style Decisions

- No desktop, a experiência deve sempre explicitar três ritmos visíveis: trilho fino de identidade e navegação, coluna narrativa de memórias e coluna contextual do relacionamento.
- O símbolo de arcos entrelaçados e o wordmark em DM Serif Display são a identidade primária; corações literais permanecem apenas como detalhe secundário.
- Hibisco queimado é reservado para sinais de vínculo, ações principais, conectores de avatar, marcadores de data e acentos editoriais; ameixa sustenta profundidade e privacidade.
- A linguagem de papel deve reaparecer por meio de bilhetes recortados, linhas de vínculo e marcadores de memória, não por ornamentação aleatória.
- Mesmo em prévia, o desktop mantém o trilho de identidade e navegação como ritmo permanente; login é a única exceção deliberadamente editorial.
- O wordmark completo do appCasal aparece sempre que houver largura para sustentá-lo; títulos de seção apenas acompanham a marca.
- A sequência narrativa privilegia marcadores de data e memórias antes de controles de preenchimento, para que o caderno pareça se abrir em vez de pedir uma tarefa.
- Painéis de avisos e rituais devem se comportar como bilhetes privados sobrepostos ao caderno, usando a linha de vínculo hibisco como conector recorrente entre pessoas, datas e capítulos.
- Atalhos persistentes preservam o wordmark e os três ritmos do desktop: eles servem como pequenos selos de acesso, não como uma nova barra de navegação.
- O trilho de identidade do desktop é estrutural, enquanto o cabeçalho funciona apenas como a capa editorial do capítulo aberto.
- Bilhetes pessoais usam camadas de papel, cantos recortados e marcas discretas de dobra; cartões genéricos ficam restritos a informações utilitárias.
- A linha de vínculo hibisco conecta pessoas, capítulos, datas e memórias; ela é uma gramática da marca, não um enfeite isolado.
- Em cada capítulo aberto, um marcador de data e uma linha de vínculo devem introduzir a memória antes dos campos de ação.
- Bilhetes de memória ganham camadas discretas de papel e dobra recortada; mapas, calendários e demais ferramentas permanecem mais silenciosos para preservar a hierarquia editorial.
- O trilho esquerdo recebe textura de página pautada e uma linha hibisco vertical para tornar a arquitetura de três ritmos reconhecível no primeiro olhar.
- O símbolo de dois arcos entrelaçados deve ter presença material própria, com papel claro, contraste ameixa e hibisco, evitando depender de um ícone genérico.
- A abertura do caderno deve criar uma pausa romântica antes das ações: uma frase íntima, o selo de vínculo e os dois avatares tornam a página uma dedicatória, não um painel funcional.
- Corações aparecem apenas como selo discreto e resposta de carinho; o romantismo nasce de palavras específicas, papel em camadas e da linha que une os dois perfis.
- Memórias publicadas recebem tratamento de bilhete pessoal, enquanto ferramentas e formulários permanecem serenos para manter o afeto como centro visual.
- Na prévia desktop, o trilho esquerdo é obrigatório e permanente: página pautada, wordmark, navegação e linha vertical em hibisco formam o primeiro sinal de que o espaço é um caderno compartilhado.
- Os arcos entrelaçados, a linha conectiva e os discos de pessoas ou data comunicam vínculo; o coração literal fica limitado a confirmações e gestos secundários.
- O conteúdo íntimo deve parecer um bilhete quente sobreposto, enquanto formulários, calendário, mapa e controles permanecem planos e discretos para preservar a leitura editorial.
- Nos capítulos de integração, o wordmark appCasal, os arcos entrelaçados e a linha hibisco continuam sendo a identidade dominante; marcas externas entram apenas como referência contextual.
- O verde do Spotify fica restrito a um pequeno ponto de reconhecimento. Ações, convites e sinais de vínculo permanecem em hibisco queimado e ameixa.

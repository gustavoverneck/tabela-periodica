# Tabela Periódica Interativa

Site estático para o GitHub Pages, sem dependências externas. Publicado em
**https://gustavoverneck.github.io/tabela-periodica/**.

## O que tem

- **Dois temas**: Laboratório noturno (escuro) e Pôster científico (claro, bom para projetor e impressão).
- **Modos em abas**: Categorias · Tendências · Temperatura · Formas estáveis · Origem (fonte cósmica de cada elemento, nas categorias de J. A. Johnson, *Science* 2019; classificação qualitativa).
- **Prévia** do elemento no espaço vazio da tabela ao passar o mouse; **ficha em abas** (Estrutura · Elétrons · Propriedades · Isótopos · Sobre), aberta como painel lateral no computador e como folha deslizante no celular.
- **Celular**: barra inferior com busca, visualização, quiz e tema; controle de tamanho da tabela.

- **118 elementos** com massa, grupo, período, estado físico, eletronegatividade, pontos de fusão e ebulição, densidade, raio atômico, energia de ionização, afinidade eletrônica e ano e autor da descoberta.
- **Distribuição eletrônica** no diagrama de Linus Pauling, por camadas e em notação de gás nobre, com as exceções reais (Cr, Cu, Pd, Au…). Há também uma **animação** do preenchimento pelas diagonais do diagrama.
- **Modelo de camadas** animado e **diagrama de orbitais** (regra de Hund).
- **Modelo 3D** da forma mais estável de cada elemento (H₂, O₂, S₈, P₄, grafite, redes CCC, CFC e HC…), com **alótropos** lado a lado: grafite × diamante × C₆₀, O₂ × O₃, fósforo branco × vermelho × negro, ferro α × γ, entre outros.
- **Espectro de emissão** visível dos elementos mais usados em aula e testes de chama.
- **Fotos** de cada elemento na aba Sobre, carregadas na hora do Wikimedia Commons pela API da Wikipédia, com autor e licença de cada imagem (precisa de internet).
- **Isótopos** naturais com abundância e radioisótopos importantes com meia-vida.
- **Botão "Formas estáveis"**: mostra a tabela inteira com a forma em que cada elemento existe a 25 °C.
- **Mapas de tendências**: colore a tabela por raio atômico, eletronegatividade, energia de ionização, densidade, fusão, ebulição ou ano de descoberta.
- **Estado físico × temperatura**: um controle deslizante de −273 °C a 6000 °C.
- **Quiz** com níveis e tipos de pergunta.
- **Elemento do dia** no espaço vazio da tabela e **íons comuns** (com configuração eletrônica) na ficha de cada elemento.
- **Ferramentas** (botão no topo ou `#ferramentas/nome`): comparar elementos · gráficos de tendências × Z · teste de chama · átomo de hidrogênio (níveis e transições) · energia de ligação nuclear por núcleon · séries radioativas e simulação de meia-vida · montar moléculas (geometria e polaridade) · calculadora de massa molar · balanceamento de equações · estequiometria (com reagente limitante e rendimento) · tipos de ligação · entalpia de reação (Lei de Hess e energias de ligação, com diagrama de energia) · efeito fotoelétrico · modelo de Bohr animado · questões originais no estilo do Enem · desafio de 60 segundos · atividade para imprimir · QR code para a turma.
- **Modo projetor**, com letras grandes e alto contraste.
- **Link direto** para cada elemento: `.../#Fe`, `.../#Au`, ou `.../#quiz` para abrir o quiz.
- **PWA**: pode ser instalado no celular e funciona offline depois da primeira visita.
- **Prévia do link** (Open Graph) ao compartilhar no WhatsApp e em redes sociais.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | estrutura da página |
| `style.css` | aparência |
| `app.js` | lógica e dados descritivos (constante `RAW`, uma linha por elemento) |
| `data.js` | propriedades físicas, isótopos e linhas espectrais |
| `data2.js` | estados de oxidação e energia de ligação nuclear (massas do NIST) |
| `tools.js` | ferramentas |
| `vendor/qrcode.js` | gerador de QR code (Kazuhiko Arase, licença MIT) |
| `sw.js`, `manifest.webmanifest`, `icons/` | funcionamento offline e instalação |
| `og.png` | imagem de prévia do link |

Ao alterar arquivos, aumente a versão `CACHE` em `sw.js` (ex.: `tabela-v3`) para que celulares com o app instalado recebam a atualização.

## Créditos dos dados

- Propriedades físicas: [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON) (CC BY-SA 3.0).
- Anos de descoberta: pacote npm [periodic-table](https://www.npmjs.com/package/periodic-table) (ISC).
- Abundâncias isotópicas: pacote npm [all-isotopes](https://www.npmjs.com/package/all-isotopes) (MIT, valores do NIST).
- Linhas espectrais: seleção a partir do NIST Atomic Spectra Database.

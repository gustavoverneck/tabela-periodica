# Tabela Periódica Interativa

Uma tabela periódica para usar em sala de aula, no computador, no projetor ou no celular. É gratuita, não pede cadastro e funciona até sem internet depois da primeira visita.

👉 **Acesse: https://gustavoverneck.github.io/tabela-periodica/**

## Para que serve

Toque em qualquer elemento para ver tudo sobre ele: como os elétrons se distribuem, as propriedades, os isótopos, de onde ele veio no universo, fotos reais e a forma em que é encontrado na natureza (por exemplo, o hidrogênio aparece como H₂).

A ideia é ajudar o professor a explicar e o aluno a explorar por conta própria.

## O que dá para fazer

**Explorar a tabela**
- Ver a tabela por famílias, por tendências (raio, eletronegatividade, energia de ionização…), pelo estado físico em qualquer temperatura ou pela origem de cada elemento no universo.
- Trocar para a visão **Formas estáveis**, que mostra como cada elemento existe a 25 °C.
- Ver os elementos em 3D e comparar formas diferentes do mesmo elemento, como grafite e diamante.

**Entender o átomo**
- Distribuição eletrônica no diagrama de Linus Pauling, com animação.
- Modelo de Bohr animado, níveis de energia do hidrogênio e espectros de emissão.
- Teste de chama e efeito fotoelétrico.

**Resolver exercícios**
- Calculadora de massa molar, balanceamento de equações e estequiometria.
- Tipos de ligação, montagem de moléculas e entalpia de reação.
- Radioatividade e meia-vida.

**Para a sala de aula**
- **Experimentos** organizados por conteúdo, com nível de dificuldade e de perigo, materiais, passo a passo, explicação e cuidados de segurança. Cada roteiro pode ser impresso.
- Questões no estilo do Enem, com comentários.
- Quiz e desafio de 60 segundos.
- Atividade de completar a tabela, pronta para imprimir.
- QR code para os alunos abrirem o site no celular.
- Modo projetor, com letras grandes e mais contraste.

## Dicas

- **No celular:** abra o site e escolha "Adicionar à tela inicial" para usar como aplicativo, inclusive sem internet. As fotos dos elementos são a única parte que precisa de conexão.
- **Link direto para um elemento:** acrescente o símbolo no fim do endereço, como `…/tabela-periodica/#Fe` para o ferro.
- **Tema claro:** funciona melhor no projetor e na impressão.

## De onde vêm os dados

- Propriedades físicas: [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON) (CC BY-SA 3.0).
- Anos de descoberta: pacote [periodic-table](https://www.npmjs.com/package/periodic-table) (ISC).
- Abundância dos isótopos: pacote [all-isotopes](https://www.npmjs.com/package/all-isotopes) (MIT, valores do NIST).
- Linhas espectrais: NIST Atomic Spectra Database.
- Origem dos elementos: categorias de J. A. Johnson (*Science*, 2019).
- Fotos: Wikimedia Commons, com autor e licença indicados em cada imagem.
- Gerador de QR code: Kazuhiko Arase (MIT).

Encontrou um erro ou tem uma sugestão? Abra uma *issue* aqui no GitHub.

---

<details>
<summary>Para quem quiser mexer no código</summary>

O site é feito só com HTML, CSS e JavaScript, sem instalação nem compilação: basta editar os arquivos e publicar no GitHub Pages.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | estrutura da página |
| `style.css` | aparência |
| `app.js` | tabela, ficha dos elementos e textos descritivos |
| `data.js`, `data2.js` | propriedades, isótopos, espectros e estados de oxidação |
| `tools.js` | ferramentas |
| `exp.js` | roteiros de experimentos |
| `sw.js`, `manifest.webmanifest`, `icons/` | instalação e uso sem internet |

Depois de alterar qualquer arquivo, aumente o número de `CACHE` em `sw.js` e o `?v=` dos scripts no `index.html` para que todos recebam a versão nova.

</details>

# Tabela Periódica Interativa

Site estático (um único `index.html`, sem dependências) com:

- os 118 elementos, com nome, massa, grupo, período, estado físico e eletronegatividade;
- distribuição eletrônica no diagrama de Linus Pauling, em ordem geométrica e em notação de gás nobre, com as exceções reais (Cr, Cu, Pd, Au…);
- modelo de camadas animado e diagrama de orbitais (regra de Hund);
- modelo 3D giratório da forma mais estável de cada elemento (H₂, O₂, S₈, P₄, grafite, redes metálicas CCC/CFC/HC…);
- botão **Formas estáveis**, que mostra a tabela inteira com a forma em que cada elemento existe a 25 °C, colorida pelo estado físico.

## Publicar no GitHub Pages

1. Crie um repositório público (ex.: `tabela-periodica`).
2. Envie o `index.html` (e este README) para a branch `main`.
3. Abra **Settings → Pages** e, em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Depois de cerca de 1 minuto o site fica disponível em `https://SEU-USUARIO.github.io/tabela-periodica/`.

## Editar os dados

Os dados ficam na constante `RAW` dentro do `<script>`, uma linha por elemento:

```
Z|símbolo|nome|massa|eletronegatividade|categoria|estrutura|natureza|descrição
```

Os códigos de estrutura (`di`, `bcc`, `fcc`, `hcp`, `s8`, `p4`…) estão descritos no objeto `STRUCT`.

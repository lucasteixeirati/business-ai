# Business AI

Repositório com materiais em HTML para apresentação e workshop sobre IA aplicada a negócios.

## Conteúdo principal

- `index.html`: página inicial para navegação no GitHub Pages
- `apresentacao_ia.html`: apresentação executiva
- `workshop_ia.html`: workshop de IA

## Como visualizar localmente

Abra diretamente no navegador:

- `index.html`
- `apresentacao_ia.html`
- `workshop_ia.html`

## Publicação no GitHub Pages

Com o repositório publicado no GitHub, habilite o Pages em:

`Settings` > `Pages` > `Build and deployment`

Use estas opções:

- `Source`: `Deploy from a branch`
- `Branch`: `main`
- `Folder`: `/(root)`

## URLs esperadas

Após a publicação, os endereços devem ficar assim:

- Página inicial: `https://lucasteixeirati.github.io/business-ai/`
- Apresentação: `https://lucasteixeirati.github.io/business-ai/apresentacao_ia.html`
- Workshop: `https://lucasteixeirati.github.io/business-ai/workshop_ia.html`

## Fluxo de atualização

Sempre que alterar os arquivos, publique assim:

```bash
git add .
git commit -m "Atualiza apresentacoes e paginas do projeto"
git push
```

## Estrutura resumida

```text
business-ai/
|-- index.html
|-- apresentacao_ia.html
|-- workshop_ia.html
|-- css/
|-- js/
|-- img/
|-- backup/
`-- *.md
```
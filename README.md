# Vault Hunters Guia

Guia em pt-PT para uma progressão otimizada em Vault Hunters Third Edition - Remastered.

O objetivo é ter uma página rápida de consultar durante uma sessão em família: roteiro por fases, decisões rápidas, checklists e links oficiais.

## Previsualizacao local

Como o site é estático, podes abrir `index.html` diretamente no browser.

Para validar a estrutura:

```bash
node tests/validate-site.mjs
```

## Publicacao no GitHub Pages

1. Cria ou liga um repositório GitHub.
2. Faz push da branch principal.
3. Em `Settings -> Pages`, publica a partir da branch principal e da pasta raiz.

Com GitHub CLI autenticado, o fluxo esperado é:

```bash
gh repo create Vault-Hunters-Guia --public --source=. --remote=origin --push
```

Se o repositório já existir:

```bash
git remote add origin <url-do-repo>
git push -u origin codex/vault-hunters-guia
```

## Fontes principais

- https://vaulthunters.gg/
- https://www.curseforge.com/minecraft/modpacks/vault-hunters-third-edition-remastered

## Nota

Este é um guia não oficial. Vault Hunters e Minecraft pertencem aos respetivos autores.

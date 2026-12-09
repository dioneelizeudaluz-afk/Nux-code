# NUX CODE

Workspace profissional mobile-first para gerir repositorios GitHub.

## Como executar localmente

```bash
npm install
npm run dev
```

Abre http://localhost:5173 no navegador.

## Como usar

1. Cria um Personal Access Token no GitHub (Settings > Developer settings > Personal access tokens).
   Scope necessario: repo.
2. Cola o token na tela inicial e clica Conectar GitHub.
3. O token fica apenas em memoria. Ao fechar a aba, a sessao termina.

## Funcionalidades

- Dashboard com estatisticas e repositorios recentes
- Listagem de repositorios com pesquisa e filtro publico/privado
- Navegacao de pastas e ficheiros, criacao de pastas e ficheiros
- Editor de codigo com syntax highlighting, line numbers, tab auto-indent, search/replace
- Upload de imagens (JPG, PNG, WEBP, GIF, SVG) e videos (MP4, WEBM)
- Commits reais via GitHub API
- Historico de commits com detalhe de ficheiros alterados
- Preview HTML em iframe sandboxed com modo mobile/desktop/fullscreen
- Settings com dados da conta e disconnect

## Deploy no Vercel

O projeto inclui `vercel-build.mjs` que chama `process.exit(0)` apos o build, evitando o hang do Vite no Vercel.

1. Faz push para GitHub
2. Importa o repositorio no Vercel
3. Framework: Vite (autodetectado)
4. Build command: `npm run build`
5. Output directory: `dist`

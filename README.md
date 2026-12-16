# Miniguia pedagógico: jogos tradicionais Potiguara

Site do miniguia que acompanha o documentário *Ancestralidade e Movimento: a força dos Jogos Tradicionais Indígenas nas Escolas Potiguara* (PNAB/Secult-PB, Edital nº 013/2025).

> Protótipo: os textos ainda precisam ser validados pelas lideranças Potiguara e pela equipe do projeto.

## Publicar no GitHub Pages

1. Crie um repositório público (ex.: `miniguia-jogos-potiguara`) e envie estes arquivos.
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/miniguia-jogos-potiguara/`.

## Editar o conteúdo

Tudo está em `index.html`. No `<script>` no final do arquivo ficam as listas editáveis: `jogos` (fichas), `perfil` (espaços e tempo de cada jogo usados no "Monte sua aula"), `seq`, `areas` e `glos`. Basta editar os textos entre aspas.

## PDF acessível

O botão **Salvar em PDF** abre a impressão do navegador com uma folha de estilo própria (sem menu, cada seção numa página). Escolha "Salvar como PDF".

## Imprimir uma ficha ou um roteiro

Cada ficha de jogo tem o botão **Imprimir esta ficha** (sai numa página, com o rodapé do projeto). No **Monte sua aula** há **Imprimir roteiro** e **Enviar esta aula**: no celular abre o compartilhamento (WhatsApp etc.); no computador copia o roteiro com um link que já abre a aula com as mesmas escolhas, no formato `?turma=ini&espaco=quadra&tempo=50#montar`.

## Funcionar sem internet

O site guarda uma cópia no aparelho depois do primeiro acesso (service worker em `sw.js`) e pode ser instalado no celular como app (`manifest.webmanifest`). A fonte Archivo fica em `fonts/` (licença OFL).

**Ao adicionar um arquivo novo que precise funcionar offline** (imagem, logo etc.), inclua-o na lista `ARQUIVOS` de `sw.js` e aumente `VERSAO` (ex.: `miniguia-v2`). O texto do `index.html` se atualiza sozinho quando há internet.

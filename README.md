# Miniguia pedagógico: jogos tradicionais Potiguara

Site do miniguia que acompanha o documentário *Ancestralidade e Movimento: a força dos Jogos Tradicionais Indígenas nas Escolas Potiguara* (PNAB/Secult-PB, Edital nº 013/2025).

## Publicação

O site está em **https://jogostradicionaispotiguara.github.io/** (repositório `jogostradicionaispotiguara/jogostradicionaispotiguara.github.io`).

A cada envio para a branch `main`, o GitHub Actions gera o PDF e publica o site (`.github/workflows/pages.yml`). Em **Settings → Pages**, *Source* deve estar em **GitHub Actions**.

## Editar o conteúdo

Tudo está em `index.html`. No `<script>` no final do arquivo ficam as listas editáveis: `jogos` (fichas), `perfil` (espaços e tempo de cada jogo usados no "Monte sua aula"), `seq`, `areas` e `glos`. Basta editar os textos entre aspas.

## PDF acessível

O botão **Baixar o guia em PDF** entrega o arquivo `miniguia.pdf`, gerado a partir do próprio site por `scripts/gerar-pdf.mjs` (Playwright + pdf-lib). O PDF sai:

- marcado (*tagged*), com títulos, parágrafos, listas e textos alternativos para leitores de tela;
- com marcadores (sumário lateral) a partir dos títulos;
- com idioma pt-BR, título exibido na janela e metadados XMP com a declaração PDF/UA-1.

Para gerar no seu computador: `npm install` e depois `npm run pdf` (usa o Google Chrome instalado se o Chromium do Playwright não estiver). O arquivo não vai para o git: o GitHub Actions gera um novo a cada publicação.

O layout do PDF vem das regras `@media print` do `index.html`.

## Imprimir uma ficha ou um roteiro

Cada ficha de jogo tem o botão **Imprimir esta ficha** (sai numa página, com o rodapé do projeto). No **Monte sua aula** há **Imprimir roteiro** e **Enviar esta aula**: no celular abre o compartilhamento (WhatsApp etc.); no computador copia o roteiro com um link que já abre a aula com as mesmas escolhas, no formato `?turma=ini&espaco=quadra&tempo=50#montar`.

## Na quadra

- **Modo telão**: cronômetro e placar em tela cheia, com números grandes para projetar ou deixar o celular à vista da turma. A tela não apaga enquanto o telão está aberto (em navegadores que permitem).
- **Largada 3, 2, 1**: contagem com bipes (pode desligar o som) e o cronômetro começa sozinho no "Já!".
- **Tabela de medidas da turma**: para o arremesso de lança (vale a maior marca) e o arco e flecha (vale a menor distância até o centro). Calcula a melhor marca de cada estudante, a média da turma e monta um gráfico; dá para imprimir ou copiar para uma planilha. As fichas desses dois jogos têm o link "Anotar as marcas da turma".

Placar e tabela ficam guardados só no aparelho (localStorage `mg-placar` e `mg-medidas`).

## Desafio da lança

Jogo no próprio site (seção `#jogo-lanca`): o estudante ajusta ângulo e força e faz três arremessos por rodada, valendo o mais longe, como nos JIP. O vento muda a cada rodada. É uma simulação simples (gravidade e resistência do ar), sem desenho de pessoas, pensada como ponte para a prática na quadra e para a Matemática/Física. Funciona com teclado e anuncia cada marca para leitores de tela. O voo da lança é animado mesmo com "reduzir movimento" ligado, porque é o próprio jogo e só acontece quando a pessoa arremessa. O recorde fica só no aparelho (localStorage `mg-lanca`). Não aparece no PDF.

## Funcionar sem internet

O site guarda uma cópia no aparelho depois do primeiro acesso (service worker em `sw.js`) e pode ser instalado no celular como app (`manifest.webmanifest`). A fonte Archivo fica em `fonts/` (licença OFL).

**Ao adicionar um arquivo novo que precise funcionar offline** (imagem, logo etc.), inclua-o na lista `ARQUIVOS` de `sw.js` e aumente `VERSAO` (ex.: `miniguia-v2`). O texto do `index.html` se atualiza sozinho quando há internet.

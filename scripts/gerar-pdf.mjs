// Gera miniguia.pdf a partir do index.html, como PDF acessível:
// marcado (tagged, com estrutura de títulos, listas e parágrafos para leitores de tela),
// com marcadores (sumário lateral), idioma pt-BR e título exibido na janela.
//
// Uso: npm run pdf      (gera ./miniguia.pdf)
// No GitHub Actions o PDF é gerado a cada publicação (ver .github/workflows/pages.yml).

import { chromium } from 'playwright';
import { PDFDocument, PDFName } from 'pdf-lib';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const saida = path.join(raiz, 'miniguia.pdf');

const TITULO = 'Miniguia dos jogos tradicionais Potiguara';
const AUTORIA = 'Projeto Ancestralidade e Movimento';
const ASSUNTO = 'Material de apoio pedagógico para professores que acompanha o documentário Ancestralidade e Movimento: a força dos jogos tradicionais indígenas nas escolas Potiguara.';
const PALAVRAS = ['Potiguara', 'jogos tradicionais indígenas', 'Jogos Indígenas da Paraíba', 'educação escolar indígena', 'Lei 11.645/2008'];

const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function metadadosXmp(data) {
  // Datas no fuso local com deslocamento, no mesmo formato que o dicionário Info usa.
  const off = -data.getTimezoneOffset(), p = n => String(Math.trunc(Math.abs(n))).padStart(2, '0');
  const local = new Date(data.getTime() + off * 60000).toISOString().slice(0, 19);
  const iso = `${local}${off >= 0 ? '+' : '-'}${p(off / 60)}:${p(off % 60)}`;
  return `<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:pdf="http://ns.adobe.com/pdf/1.3/"
    xmlns:xmp="http://ns.adobe.com/xap/1.0/"
    xmlns:pdfuaid="http://www.aiim.org/pdfua/ns/id/">
   <dc:format>application/pdf</dc:format>
   <dc:title><rdf:Alt><rdf:li xml:lang="x-default">${xml(TITULO)}</rdf:li></rdf:Alt></dc:title>
   <dc:creator><rdf:Seq><rdf:li>${xml(AUTORIA)}</rdf:li></rdf:Seq></dc:creator>
   <dc:description><rdf:Alt><rdf:li xml:lang="x-default">${xml(ASSUNTO)}</rdf:li></rdf:Alt></dc:description>
   <dc:language><rdf:Bag><rdf:li>pt-BR</rdf:li></rdf:Bag></dc:language>
   <pdf:Keywords>${xml(PALAVRAS.join('; '))}</pdf:Keywords>
   <pdf:Producer>Chromium + pdf-lib</pdf:Producer>
   <xmp:CreatorTool>Miniguia Potiguara (gerado a partir do site)</xmp:CreatorTool>
   <xmp:CreateDate>${iso}</xmp:CreateDate>
   <xmp:ModifyDate>${iso}</xmp:ModifyDate>
   <xmp:MetadataDate>${iso}</xmp:MetadataDate>
   <pdfuaid:part>1</pdfuaid:part>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>`;
}

// Usa o Chromium do Playwright; se não estiver instalado, tenta o Google Chrome da máquina.
async function abrirNavegador() {
  try { return await chromium.launch(); }
  catch (e) {
    console.log('Chromium do Playwright não encontrado; usando o Google Chrome instalado.');
    return chromium.launch({ channel: 'chrome' });
  }
}

const navegador = await abrirNavegador();
try {
  const pagina = await navegador.newPage();
  await pagina.goto(pathToFileURL(path.join(raiz, 'index.html')).href, { waitUntil: 'load' });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.emulateMedia({ media: 'print' });

  const bruto = await pagina.pdf({
    format: 'A4',
    printBackground: true,
    tagged: true,     // estrutura para leitores de tela
    outline: true,    // marcadores a partir dos títulos h1–h3
    margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
  });

  // Metadados que o Chromium não grava sozinho.
  const doc = await PDFDocument.load(bruto, { updateMetadata: false });
  doc.setTitle(TITULO, { showInWindowTitleBar: true });
  doc.setLanguage('pt-BR');
  doc.setAuthor(AUTORIA);
  doc.setSubject(ASSUNTO);
  doc.setKeywords([PALAVRAS.join('; ')]);
  doc.setCreator('Miniguia Potiguara (gerado a partir do site)');
  doc.setProducer('Chromium + pdf-lib');
  const agora = new Date();
  doc.setCreationDate(agora);
  doc.setModificationDate(agora);
  // Metadados XMP com a declaração PDF/UA-1, exigida pela norma de PDF acessível.
  const xmp = metadadosXmp(agora);
  const fluxo = doc.context.stream(xmp, { Type: 'Metadata', Subtype: 'XML', Length: Buffer.byteLength(xmp) });
  doc.catalog.set(PDFName.of('Metadata'), doc.context.register(fluxo));
  // Abre o PDF já mostrando os marcadores.
  doc.catalog.set(PDFName.of('PageMode'), PDFName.of('UseOutlines'));

  await writeFile(saida, await doc.save());
  const kb = Math.round((await readFile(saida)).length / 1024);
  console.log(`PDF gerado: ${path.relative(raiz, saida)} (${kb} KB)`);
} finally {
  await navegador.close();
}

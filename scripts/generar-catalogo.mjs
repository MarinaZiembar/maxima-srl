// Genera public/catalogo-maxima.pdf (A4) desde content/contenido.json y content/desarrollos.json.
// Uso: npm run catalogo      (requiere Playwright: npx playwright install chromium, la primera vez)
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const RAIZ = resolve(import.meta.dirname, "..");
const { productos } = JSON.parse(readFileSync(`${RAIZ}/content/contenido.json`, "utf8"));
const desarrollos = JSON.parse(readFileSync(`${RAIZ}/content/desarrollos.json`, "utf8"));
const logo = readFileSync(`${RAIZ}/public/logo.svg`, "utf8");
const TMP = `${RAIZ}/scripts/.catalogo-img`;
mkdirSync(TMP, { recursive: true });
const usadas = new Set();
const img = (a) => { usadas.add(a); return pathToFileURL(`${TMP}/${a.replace(/\.\w+$/, ".jpg")}`).href; };
const esc = (t = "") => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const lineas = (t = "") => t.split("\n").map((l) => l.trim()).filter(Boolean);
const parrafos = (t = "") => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const anio = new Date().getFullYear();
const logoColor = (color) => logo.replace(/currentColor/g, color).replace(/id="mx-g"/, `id="g-${color.slice(1)}"`).replace(/url\(#mx-g\)/g, `url(#g-${color.slice(1)})`);

function fichas(texto) {
  const ls = lineas(texto);
  if (!ls.some((l) => /^\[.+\]$/.test(l))) return null;
  const out = [];
  for (const l of ls) {
    const m = l.match(/^\[(.+)\]$/);
    if (m) out.push({ nombre: m[1], filas: [], notas: [] });
    else if (out.length) {
      const i = l.indexOf(":");
      i > 0 ? out.at(-1).filas.push([l.slice(0, i), l.slice(i + 1).trim()]) : out.at(-1).notas.push(l);
    }
  }
  return out;
}

const tabla = (filas) => `<table>${filas.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table>`;

function bloqueTexto(t) {
  return parrafos(t)
    .map((p) => {
      const ls = lineas(p);
      const items = ls.filter((l) => l.startsWith("- "));
      if (!items.length) return `<p>${esc(p)}</p>`;
      const intro = ls.filter((l) => !l.startsWith("- "));
      return `${intro.map((l) => `<p class="sub">${esc(l)}</p>`).join("")}<ul>${items.map((l) => `<li>${esc(l.slice(2))}</li>`).join("")}</ul>`;
    })
    .join("");
}

function especificaciones(p) {
  const f = fichas(p.caracteristicas);
  if (!f) {
    const ls = lineas(p.caracteristicas);
    return ls.length ? `<ul>${ls.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : `<p>Consultanos por las especificaciones técnicas de este equipo.</p>`;
  }
  const llenos = f.filter((m) => m.filas.length);
  const vacios = f.filter((m) => !m.filas.length);
  // Modelos consecutivos con los mismos renglones → una tabla comparativa
  const grupos = [];
  for (const m of llenos) {
    const clave = m.filas.map((r) => r[0]).join("|");
    const g = grupos.at(-1);
    if (g && g.clave === clave && g.modelos.length < 4) g.modelos.push(m);
    else grupos.push({ clave, modelos: [m] });
  }
  const html = grupos.map(({ modelos }) => {
    if (modelos.length === 1) {
      const m = modelos[0];
      return `<div class="modelo">${f.length > 1 ? `<h4>Modelo ${esc(m.nombre)}</h4>` : `<h4>Modelo ${esc(m.nombre)}</h4>`}${tabla(m.filas)}${m.notas.map((n) => `<p class="nota">${esc(n)}</p>`).join("")}</div>`;
    }
    const filas = modelos[0].filas.map((r, i) => `<tr><td>${esc(r[0])}</td>${modelos.map((m) => `<td>${esc(m.filas[i]?.[1] ?? "")}</td>`).join("")}</tr>`).join("");
    return `<div class="modelo"><table class="comparar"><tr><th>Modelos</th>${modelos.map((m) => `<th>${esc(m.nombre)}</th>`).join("")}</tr>${filas}</table></div>`;
  });
  // Modelos sin ficha: cada uno con su propio bloque
  for (const m of vacios) html.push(`<div class="modelo"><h4>Modelo ${esc(m.nombre)}</h4><p class="consultar">Consultanos por la ficha técnica completa de este modelo: info@maximasrl.com.ar · Tel: 4459-5533.</p></div>`);
  return `<div class="modelos">${html.join("")}</div>`;
}

const paginaProducto = (p, i) => {
  const extras = [...new Set(p.galeria.filter((g) => g !== p.imagen))].slice(0, 3);
  return `<section class="producto">
  <header class="cab"><span class="num">${String(i + 1).padStart(2, "0")}</span><span class="raya"></span><span>Productos</span><span class="logo-mini">${logoColor("#0b0b0b")}</span></header>
  <h2>${esc(p.nombre)}</h2>
  <div class="top">
    <div class="foto"><img src="${img(p.imagen)}"></div>
    <div class="desc">${parrafos(p.descripcion).map((t) => `<p>${esc(t)}</p>`).join("")}
      ${extras.length ? `<div class="thumbs">${extras.map((g) => `<img src="${img(g)}">`).join("")}</div>` : ""}
    </div>
  </div>
  <div class="cols">
    <div><h3>Características <em>técnicas</em></h3>${especificaciones(p)}</div>
    ${p.como_funciona ? `<div class="func"><h3>Cómo <em>funciona</em></h3>${bloqueTexto(p.como_funciona)}</div>` : ""}
  </div>
</section>`;
};

const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&display=swap">
<style>
@page{size:A4;margin:14mm 16mm 14mm}
@page portada{margin:0}
*{box-sizing:border-box}
body{margin:0;font:9.5pt/1.45 Almarai,"Inter",Arial,sans-serif;color:#575250;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,h4{font-weight:700;color:#0b0b0b;margin:0;text-transform:uppercase;letter-spacing:-.01em;line-height:1}
em{font-style:normal;color:#f25a24}
section{break-before:page;position:relative}
section:first-child{break-before:auto}
/* portada */
.portada{page:portada;width:210mm;height:297mm;background:#0b0b0b;color:#fff;display:flex;flex-direction:column;overflow:hidden}
.portada .arriba{padding:18mm 16mm 0}
.portada .logo svg{width:78mm;height:auto}
.portada .foto-p{flex:1;margin:12mm 0 0 16mm;clip-path:polygon(0 0,calc(100% - 30mm) 0,100% 30mm,100% 100%,30mm 100%,0 calc(100% - 30mm));background:url('${img("forradora-de-tres-cabezales-1.webp")}') center/cover}
.portada h1{color:#fff;font-size:44pt;margin-top:22mm;line-height:.95}
.portada h1 span{color:#f25a24;display:block}
.portada .bajada{margin-top:6mm;font-size:12pt;color:rgba(255,255,255,.7);max-width:120mm}
.portada .pie{display:flex;justify-content:space-between;padding:10mm 16mm 14mm;font-size:9pt;color:rgba(255,255,255,.65)}
.portada .pie b{color:#fff}
.portada .linea{position:absolute;inset:0;pointer-events:none}
.etq{display:flex;gap:8px;align-items:center;font-size:8pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8f8a87}
.etq .raya,.cab .raya{display:inline-block;width:10mm;height:1px;background:#f25a24}
/* producto */
.cab{display:flex;align-items:center;gap:8px;font-size:8pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8f8a87;border-bottom:1px solid #dcd9d7;padding-bottom:4mm}
.cab .num{color:#f25a24}
.cab .logo-mini{margin-left:auto}.cab .logo-mini svg{height:5mm;width:auto}
.producto h2{font-size:24pt;margin:6mm 0 5mm}
.top{display:grid;grid-template-columns:1.15fr 1fr;gap:8mm}
.foto{height:70mm;clip-path:polygon(0 0,calc(100% - 12mm) 0,100% 12mm,100% 100%,12mm 100%,0 calc(100% - 12mm));background:#eee}
.foto img{width:100%;height:100%;object-fit:cover}
.desc p{margin:0 0 2.5mm;font-size:9.5pt}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin-top:4mm}
.thumbs img{width:100%;height:20mm;object-fit:cover}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:8mm}
h3{font-size:12pt;margin-bottom:3mm;padding-top:3mm;border-top:2px solid #f25a24}
h4{font-size:8.5pt;margin:0 0 1.5mm;color:#f25a24;letter-spacing:.06em}
table{width:100%;border-collapse:collapse;font-size:8pt}
td{padding:.9mm 0;border-bottom:1px solid #ece9e7;vertical-align:top}
td+td{text-align:right;font-weight:700;color:#0b0b0b;padding-left:3mm}
.comparar td+td{width:22mm}
.comparar th{font-size:7.5pt;text-align:right;color:#f25a24;padding:0 0 1.5mm 3mm;text-transform:uppercase;letter-spacing:.06em}
.comparar th:first-child{text-align:left;color:#8f8a87}
.modelo{margin-bottom:4mm}
.modelo:has(.comparar){break-inside:avoid}
.largo .modelo{break-inside:avoid}
.nota,.consultar{font-size:7.5pt;margin:1.5mm 0 0}
.consultar{color:#0b0b0b}
.func{font-size:7.9pt;line-height:1.4}.func p{margin:0 0 2mm}.func .sub{font-weight:700;color:#0b0b0b;margin-top:3mm}
ul{margin:0 0 2mm;padding:0;list-style:none}
li{padding-left:4mm;position:relative;margin-bottom:1mm}
li:before{content:"";position:absolute;left:0;top:.62em;width:2.4mm;height:1px;background:#f25a24}
/* cuando varios modelos ocupan mucho, las columnas pasan a una sola */
.producto.largo .cols{grid-template-columns:1fr}
.producto.largo .modelos{columns:2;column-gap:6mm}
.producto.largo .modelo:has(.comparar){column-span:all}
.producto.largo .func ul{columns:2;column-gap:6mm}
/* desarrollos */
.desarrollos h2{font-size:24pt;margin:6mm 0 2mm}
.desarrollos .intro{max-width:150mm;margin:0 0 6mm}
.rubros{columns:3;column-gap:6mm;font-size:7pt;line-height:1.3}
.rubro{break-inside:avoid-column;margin-bottom:4mm}
.rubro h4{font-size:8.5pt;margin-bottom:2mm}
.rubro li{margin-bottom:.8mm}
.contacto{margin-top:6mm;display:flex;justify-content:space-between;align-items:center;background:#f25a24;color:#fff;padding:6mm 8mm;clip-path:polygon(0 0,100% 0,100% calc(100% - 6mm),calc(100% - 6mm) 100%,0 100%)}
.contacto b{color:#0b0b0b;font-size:11pt}
.contacto div{font-size:8.5pt;line-height:1.5}
</style></head><body>

<section class="portada">
  <svg class="linea" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="60" y1="0" x2="100" y2="40" stroke="#f25a24" stroke-width=".25"/><line x1="0" y1="78" x2="28" y2="100" stroke="#f25a24" stroke-width=".25"/></svg>
  <div class="arriba">
    <div class="logo">${logoColor("#ffffff")}</div>
    <h1>Catálogo de <span>productos</span></h1>
    <p class="bajada">Diseño y construcción de máquinas industriales especiales. Empresa familiar constituida en el año 1.992.</p>
  </div>
  <div class="foto-p"></div>
  <div class="pie"><span><b>maximasrl.com.ar</b> · info@maximasrl.com.ar · Tel: 4459-5533</span><span>Edición ${anio}</span></div>
</section>

${productos.map(paginaProducto).join("\n")}

<section class="desarrollos">
  <header class="cab"><span class="num">/</span><span class="raya"></span><span>Desarrollos a medida</span><span class="logo-mini">${logoColor("#0b0b0b")}</span></header>
  <h2>Otros <em>desarrollos</em></h2>
  <p class="intro">Desarrollamos, construimos e instalamos máquinas a medida para resolver problemas productivos que no encuentran solución en el mercado de maquinarias estándar.</p>
  <div class="rubros">${desarrollos.map((g) => `<div class="rubro"><h4>${esc(g.rubro)}</h4><ul>${g.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul></div>`).join("")}</div>
  <div class="contacto"><b>¿Necesitás una cotización?</b><div>Felipe Pastre 2090 · Villa Tesei, Hurlingham · Pcia. de Buenos Aires<br>info@maximasrl.com.ar · Tel: 4459-5533 · maximasrl.com.ar</div></div>
</section>
</body></html>`;

// Copias livianas (JPEG 1100 px) para que el PDF pese poco
for (const a of usadas) {
  await sharp(`${RAIZ}/public/img/productos/${a}`).resize({ width: 1100, height: 1100, fit: "inside", withoutEnlargement: true }).flatten({ background: "#fff" }).jpeg({ quality: 72, mozjpeg: true }).toFile(`${TMP}/${a.replace(/\.\w+$/, ".jpg")}`);
}
writeFileSync(`${RAIZ}/scripts/.catalogo.html`, html);
const navegador = await chromium.launch();
const pagina = await navegador.newPage();
await pagina.goto(pathToFileURL(`${RAIZ}/scripts/.catalogo.html`).href, { waitUntil: "networkidle" }).catch(() => {});
// Productos con varios modelos: especificaciones y funcionamiento uno debajo del otro
await pagina.evaluate(() => document.querySelectorAll(".producto").forEach((s) => { if (s.querySelectorAll(".modelo").length > 1 || s.querySelector(".comparar")) s.classList.add("largo"); }));
await pagina.pdf({ path: `${RAIZ}/public/catalogo-maxima.pdf`, format: "A4", printBackground: true, preferCSSPageSize: true });
await navegador.close();
console.log("✅ public/catalogo-maxima.pdf");

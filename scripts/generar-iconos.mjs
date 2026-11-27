// Genera favicon.ico, icon.svg, apple-icon.png y la imagen Open Graph a partir del logo.
// Uso: node scripts/generar-iconos.mjs   (requiere sharp, incluido en devDependencies)
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const logo = readFileSync("public/logo.svg", "utf8");
const defs = logo.match(/<defs>.*?<\/defs>/s)[0];
const engranaje = logo.match(/<g fill="url\(#mx-g\)">.*?<\/g>/s)[0];
const textoLogo = logo.match(/<g fill="currentColor">.*?<\/g>/s)[0];

// 1) Ícono SVG (engranaje sobre fondo negro, esquinas rectas como el sitio)
const icono = (fondo = true) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -16 154 154">${defs}${
    fondo ? '<rect x="-12" y="-16" width="154" height="154" fill="#0b0b0b"/>' : ""
  }${engranaje}</svg>`;
writeFileSync("public/icon.svg", icono());

// 2) favicon.ico con PNG de 16, 32 y 48 px embebidos
const tamanos = [16, 32, 48];
const pngs = await Promise.all(tamanos.map((s) => sharp(Buffer.from(icono()), { density: 300 }).resize(s, s).png().toBuffer()));
const cabecera = Buffer.alloc(6 + 16 * pngs.length);
cabecera.writeUInt16LE(0, 0);
cabecera.writeUInt16LE(1, 2);
cabecera.writeUInt16LE(pngs.length, 4);
let offset = cabecera.length;
pngs.forEach((png, i) => {
  const b = 6 + i * 16;
  cabecera.writeUInt8(tamanos[i] % 256, b);
  cabecera.writeUInt8(tamanos[i] % 256, b + 1);
  cabecera.writeUInt16LE(1, b + 4);
  cabecera.writeUInt16LE(32, b + 6);
  cabecera.writeUInt32LE(png.length, b + 8);
  cabecera.writeUInt32LE(offset, b + 12);
  offset += png.length;
});
writeFileSync("public/favicon.ico", Buffer.concat([cabecera, ...pngs]));

// 3) Apple touch icon
await sharp(Buffer.from(icono()), { density: 600 }).resize(180, 180).png().toFile("public/apple-icon.png");

// 4) Imagen Open Graph 1200×630
const W = 1200, H = 630;
const foto = await sharp("public/img/hero.webp").resize(560, H, { fit: "cover", position: "centre" }).grayscale().modulate({ brightness: 0.9 }).toBuffer();
const lineas = Array.from({ length: 20 }, (_, i) => `<line x1="${i * 64}" y1="0" x2="${i * 64}" y2="${H}"/><line x1="0" y1="${i * 64}" x2="${W}" y2="${i * 64}"/>`).join("");
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs}
  <rect width="${W}" height="${H}" fill="#0b0b0b"/>
  <g stroke="#ffffff" stroke-opacity=".05">${lineas}</g>
  <g transform="translate(64 64) scale(0.42)" color="#ffffff">${engranaje}${textoLogo}</g>
  <text x="64" y="190" font-family="Inter Display, Inter" font-size="15" letter-spacing="2.4" fill="#f25a24">/ DESDE 1992 · VILLA TESEI, HURLINGHAM</text>
  <g font-family="Inter Display, Inter" font-weight="800" font-size="58" letter-spacing="-1.4">
    <text x="60" y="282" fill="#ffffff">DISEÑO Y</text>
    <text x="60" y="341" fill="#ffffff">CONSTRUCCIÓN DE</text>
    <text x="60" y="400" fill="#ffffff">MÁQUINAS</text>
    <text x="60" y="459" fill="#f25a24">ESPECIALES</text>
  </g>
  <text x="64" y="566" font-family="Inter" font-size="22" fill="#ffffff" fill-opacity=".65">maximasrl.com.ar</text>
</svg>`;
const recorte = `<svg width="560" height="${H}"><polygon points="0,0 504,0 560,56 560,${H} 0,${H}" fill="#fff"/></svg>`;
const fotoRecortada = await sharp(foto).composite([{ input: Buffer.from(recorte), blend: "dest-in" }]).png().toBuffer();
const acento = `<svg width="${W}" height="${H}"><line x1="640" y1="560" x2="1200" y2="120" stroke="#f25a24" stroke-width="2"/><rect x="1080" y="510" width="120" height="120" fill="#f25a24"/></svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: fotoRecortada, left: 640, top: 0 }, { input: Buffer.from(acento), left: 0, top: 0 }])
  .png({ compressionLevel: 9 })
  .toFile("app/opengraph-image.png");
writeFileSync("app/opengraph-image.alt.txt", "Máxima srl — Diseño y construcción de máquinas industriales especiales");
console.log("Íconos e imagen Open Graph generados.");

// Importa las fotos originales del sitio WordPress y las optimiza a WebP.
//
//   1) Recomendado: descargá la carpeta wp-content/uploads desde el Administrador
//      de archivos del cPanel y pasala como parámetro:
//        node scripts/importar-imagenes.mjs ~/Descargas/uploads
//   2) Sin parámetro intenta bajarlas del sitio actual (puede fallar si el hosting
//      muestra la pantalla de verificación anti-bots).
//
// También sirve para optimizar fotos nuevas que mande el cliente:
//        node scripts/importar-imagenes.mjs --nuevas ~/Descargas/fotos-cliente
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const DESTINO = "public/img/productos";
const ORIGEN_WEB = "https://maximasrl.com.ar/wp-content/uploads";
const CARPETAS = ["2022/07", "2022/06", "2022/08"];
mkdirSync(DESTINO, { recursive: true });

const slug = (t) =>
  t.normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
const nombreWeb = (archivo) => `${slug(basename(archivo, extname(archivo)))}.webp`;

async function optimizar(buffer, salida, ancho = 1600) {
  await sharp(buffer).rotate().resize({ width: ancho, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(DESTINO, salida));
}

async function obtener(archivo, carpetaLocal) {
  for (const c of CARPETAS) {
    if (carpetaLocal) {
      const ruta = join(carpetaLocal, c, archivo);
      if (existsSync(ruta)) return readFileSync(ruta);
    } else {
      const r = await fetch(`${ORIGEN_WEB}/${c}/${archivo}`, { headers: { "User-Agent": "Mozilla/5.0 (importador Maxima)" } });
      const tipo = r.headers.get("content-type") ?? "";
      if (r.ok && tipo.startsWith("image/")) return Buffer.from(await r.arrayBuffer());
    }
  }
  return null;
}

const [, , a1, a2] = process.argv;

if (a1 === "--nuevas") {
  // Fotos nuevas del cliente: cualquier jpg/png/webp de la carpeta
  const archivos = readdirSync(a2).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f));
  for (const f of archivos) {
    await optimizar(readFileSync(join(a2, f)), nombreWeb(f));
    console.log("✓", f, "→", nombreWeb(f));
  }
  process.exit(0);
}

const contenido = JSON.parse(readFileSync("content/contenido.json", "utf8"));
let ok = 0, fallas = 0;
for (const p of contenido.productos) {
  for (const [i, original] of p.galeria.entries()) {
    if (existsSync(join(DESTINO, nombreWeb(original)))) continue; // ya cargada (p. ej. fotos nuevas del cliente)
    const buf = await obtener(original, a1);
    if (!buf) {
      console.warn("✗ No encontré", original);
      fallas++;
      continue;
    }
    await optimizar(buf, nombreWeb(original));
    // La primera foto también reemplaza la imagen principal por una versión en alta
    if (i === 0) await optimizar(buf, p.imagen, 1200);
    ok++;
  }
}
console.log(`\n${ok} fotos importadas, ${fallas} faltantes.`);
writeFileSync(join(DESTINO, ".importado"), new Date().toISOString());

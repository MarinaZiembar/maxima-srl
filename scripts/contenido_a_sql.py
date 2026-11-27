#!/usr/bin/env python3
"""
Convierte contenido a SQL para importar en phpMyAdmin.

  Excel del cliente (modelo: database/modelo-contenido-maxima.xlsx):
      python3 scripts/contenido_a_sql.py ruta/al/archivo.xlsx
      -> database/actualizaciones/actualizacion-AAAAMMDD-HHMM.sql

  Contenido inicial (content/contenido.json):
      python3 scripts/contenido_a_sql.py content/contenido.json
      -> database/seed.sql  +  public/mock/*.json (datos para `npm run dev`)

Las filas se insertan o actualizan por "Código" (slug). Nada se borra: con
"Publicado = No" el producto o la noticia deja de mostrarse en el sitio.
Requiere: pip install openpyxl
"""
from __future__ import annotations

import json
import re
import sys
import unicodedata
from datetime import date, datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SLUG_OK = re.compile(r"^[a-z0-9-]{1,120}$")


# ---------------------------------------------------------------- utilidades
def slugify(texto: str) -> str:
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    t = re.sub(r"[^a-zA-Z0-9]+", "-", t).strip("-").lower()
    return t[:120]


def archivo_web(nombre: str) -> str:
    """'Foto Bobinadora 1.JPG' -> 'foto-bobinadora-1.webp' (todas las fotos se publican en WebP)."""
    nombre = nombre.strip()
    if not nombre:
        return ""
    base = nombre.rsplit(".", 1)[0] if "." in nombre else nombre
    return f"{slugify(base)}.webp"


def lista_archivos(valor: str) -> list[str]:
    return [a for a in (archivo_web(x) for x in re.split(r"[,;\n]+", valor or "")) if a]


def sql_str(v) -> str:
    if v is None:
        return "NULL"
    s = str(v)
    s = (
        s.replace("\\", "\\\\")
        .replace("'", "\\'")
        .replace("\x00", "\\0")
        .replace("\x1a", "\\Z")
        .replace("\r\n", "\n")
        .replace("\r", "\n")
    )
    return f"'{s}'"


def texto(v) -> str:
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).replace("\r\n", "\n").strip()


def si_no(v) -> int:
    t = slugify(texto(v))
    return 0 if t in ("no", "n", "0", "false", "baja", "oculto") else 1


def fecha_iso(v) -> str:
    if isinstance(v, (datetime, date)):
        return v.strftime("%Y-%m-%d")
    t = texto(v)
    if not t:
        return date.today().isoformat()
    for fmt in ("%d/%m/%Y", "%d-%m-%Y", "%Y-%m-%d", "%d/%m/%y"):
        try:
            return datetime.strptime(t, fmt).strftime("%Y-%m-%d")
        except ValueError:
            pass
    raise ValueError(f"fecha inválida «{t}» (usar dd/mm/aaaa)")


# ---------------------------------------------------------------- lectura
def normaliza_cabecera(v) -> str:
    return slugify(texto(v)).replace("-", "_")


def leer_hoja(ws, requeridas: set[str]) -> list[dict]:
    filas = list(ws.iter_rows(values_only=True))
    for i, fila in enumerate(filas):
        cab = [normaliza_cabecera(c) for c in fila]
        if requeridas.issubset(set(cab)):
            datos = []
            for n, f in enumerate(filas[i + 1 :], start=i + 2):
                if not any(texto(c) for c in f):
                    continue
                if any(slugify(texto(c)).startswith("ejemplo") for c in f[:2]):
                    continue  # fila de muestra del modelo
                d = {cab[j]: f[j] for j in range(min(len(cab), len(f))) if cab[j]}
                d["_fila"] = n
                datos.append(d)
            return datos
    raise ValueError(f"No encontré la fila de títulos en la hoja «{ws.title}»")


def desde_excel(ruta: Path):
    from openpyxl import load_workbook

    wb = load_workbook(ruta, data_only=True)
    productos, noticias, errores = [], [], []

    if "Productos" in wb.sheetnames:
        for d in leer_hoja(wb["Productos"], {"nombre", "descripcion"}):
            nombre, desc = texto(d.get("nombre")), texto(d.get("descripcion"))
            if not nombre or not desc:
                errores.append(f"Productos, fila {d['_fila']}: faltan Nombre o Descripción.")
                continue
            slug = slugify(texto(d.get("codigo"))) or slugify(nombre)
            galeria = lista_archivos(texto(d.get("galeria")))
            imagen = archivo_web(texto(d.get("imagen_principal"))) or (galeria[0] if galeria else "")
            orden_txt = texto(d.get("orden"))
            productos.append(
                dict(
                    slug=slug,
                    nombre=nombre[:160],
                    descripcion=desc,
                    caracteristicas=texto(d.get("caracteristicas_tecnicas")),
                    como_funciona=texto(d.get("como_funciona")),
                    imagen=imagen,
                    galeria=galeria,
                    orden=int(float(orden_txt)) if re.fullmatch(r"\d+(\.0+)?", orden_txt) else 100,
                    publicado=si_no(d.get("publicado")),
                )
            )

    if "Noticias" in wb.sheetnames:
        for d in leer_hoja(wb["Noticias"], {"titulo", "cuerpo"}):
            titulo, cuerpo = texto(d.get("titulo")), texto(d.get("cuerpo"))
            if not titulo or not cuerpo:
                errores.append(f"Noticias, fila {d['_fila']}: faltan Título o Cuerpo.")
                continue
            try:
                f = fecha_iso(d.get("fecha"))
            except ValueError as e:
                errores.append(f"Noticias, fila {d['_fila']}: {e}.")
                continue
            noticias.append(
                dict(
                    slug=slugify(texto(d.get("codigo"))) or slugify(titulo),
                    titulo=titulo[:200],
                    cuerpo=cuerpo,
                    fecha=f,
                    publicado=si_no(d.get("publicado")),
                )
            )
    return productos, noticias, errores


def desde_json(ruta: Path):
    data = json.loads(ruta.read_text(encoding="utf-8"))
    productos = []
    for p in data.get("productos", []):
        productos.append({**p, "galeria": lista_archivos(",".join(p.get("galeria", []))), "publicado": 1})
    noticias = [{**n, "publicado": 1} for n in data.get("noticias", [])]
    return productos, noticias, []


# ---------------------------------------------------------------- salida
def generar_sql(productos, noticias) -> str:
    l = [
        "-- Generado por scripts/contenido_a_sql.py el " + datetime.now().strftime("%d/%m/%Y %H:%M"),
        "-- Importar en phpMyAdmin (base de Máxima) → pestaña Importar.",
        "SET NAMES utf8mb4;",
        "START TRANSACTION;",
    ]
    for p in productos:
        l.append(
            "INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ("
            + ", ".join(
                [
                    sql_str(p["slug"]),
                    sql_str(p["nombre"]),
                    sql_str(p["descripcion"]),
                    sql_str(p.get("caracteristicas", "")),
                    sql_str(p.get("como_funciona", "")),
                    sql_str(p.get("imagen", "")),
                    sql_str(json.dumps(p.get("galeria", []), ensure_ascii=False)),
                    str(int(p.get("orden", 100))),
                    str(int(p.get("publicado", 1))),
                ]
            )
            + ") ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), "
            "como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);"
        )
    for n in noticias:
        l.append(
            "INSERT INTO noticias (slug, titulo, cuerpo, fecha, publicado) VALUES ("
            + ", ".join([sql_str(n["slug"]), sql_str(n["titulo"]), sql_str(n["cuerpo"]), sql_str(n["fecha"]), str(int(n.get("publicado", 1)))])
            + ") ON DUPLICATE KEY UPDATE titulo=VALUES(titulo), cuerpo=VALUES(cuerpo), fecha=VALUES(fecha), publicado=VALUES(publicado);"
        )
    l.append("COMMIT;")
    return "\n".join(l) + "\n"


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 1
    ruta = Path(sys.argv[1])
    es_json = ruta.suffix.lower() == ".json"
    productos, noticias, errores = desde_json(ruta) if es_json else desde_excel(ruta)

    for x in productos + noticias:
        if not SLUG_OK.match(x["slug"]):
            errores.append(f"Código inválido «{x['slug']}»")
    vistos: dict[str, str] = {}
    for x in productos:
        if x["slug"] in vistos:
            errores.append(f"Producto repetido: «{x['nombre']}» (código {x['slug']}).")
        vistos[x["slug"]] = x["nombre"]

    if errores:
        print("❌ Hay errores, no se generó el SQL:\n  - " + "\n  - ".join(errores))
        return 2

    sql = generar_sql(productos, noticias)
    if es_json:
        destino = RAIZ / "database" / "seed.sql"
        mock = RAIZ / "public" / "mock"
        mock.mkdir(parents=True, exist_ok=True)
        campos = ("slug", "nombre", "descripcion", "caracteristicas", "como_funciona", "imagen", "galeria", "orden")
        (mock / "productos.json").write_text(
            json.dumps([{k: p.get(k, "") for k in campos} for p in sorted(productos, key=lambda p: p["orden"])], ensure_ascii=False, indent=1),
            encoding="utf-8",
        )
        (mock / "noticias.json").write_text(
            json.dumps([{k: n[k] for k in ("slug", "titulo", "cuerpo", "fecha")} for n in sorted(noticias, key=lambda n: n["fecha"], reverse=True)], ensure_ascii=False, indent=1),
            encoding="utf-8",
        )
    else:
        destino = RAIZ / "database" / "actualizaciones" / f"actualizacion-{datetime.now():%Y%m%d-%H%M}.sql"
        # Mantener content/contenido.json al día: es la fuente del catálogo PDF (npm run catalogo)
        ruta_json = RAIZ / "content" / "contenido.json"
        base = json.loads(ruta_json.read_text(encoding="utf-8"))
        for clave, nuevos in (("productos", productos), ("noticias", noticias)):
            actuales = {x["slug"]: x for x in base.get(clave, [])}
            for n in nuevos:
                if not n.get("publicado", 1):
                    actuales.pop(n["slug"], None)
                    continue
                actuales[n["slug"]] = {**actuales.get(n["slug"], {}), **{k: v for k, v in n.items() if k != "publicado"}}
            base[clave] = sorted(actuales.values(), key=(lambda x: x.get("orden", 100)) if clave == "productos" else (lambda x: x["fecha"]), reverse=clave == "noticias")
        ruta_json.write_text(json.dumps(base, ensure_ascii=False, indent=2), encoding="utf-8")
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(sql, encoding="utf-8")

    imagenes = sorted({a for p in productos for a in [p.get("imagen", ""), *p.get("galeria", [])] if a})
    faltan = [a for a in imagenes if not (RAIZ / "public" / "img" / "productos" / a).exists()]
    print(f"✅ {len(productos)} productos y {len(noticias)} noticias → {destino.relative_to(RAIZ)}")
    if not es_json:
        print("ℹ️  content/contenido.json actualizado. Si cambiaron productos, regenerá el PDF con: npm run catalogo")
    if faltan:
        print(f"⚠️  Faltan {len(faltan)} fotos en public/img/productos/ (subilas antes de publicar):")
        for a in faltan:
            print("   ·", a)
    return 0


if __name__ == "__main__":
    sys.exit(main())

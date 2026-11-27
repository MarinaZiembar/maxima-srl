#!/usr/bin/env python3
"""Genera database/modelo-contenido-maxima.xlsx (el Excel que completa el cliente)."""
import json
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

RAIZ = Path(__file__).resolve().parent.parent
NARANJA, NEGRO, GRIS, AMARILLO = "FF7A3D", "0B0B0B", "F6F7F8", "FFF4CC"
F = lambda **k: Font(name="Arial", **k)
borde = Border(bottom=Side(style="thin", color="DCD9D7"), right=Side(style="thin", color="DCD9D7"))
wrap = Alignment(wrap_text=True, vertical="top")

wb = Workbook()

# ── Instrucciones
ws = wb.active
ws.title = "Instrucciones"
ws.sheet_view.showGridLines = False
ws.column_dimensions["A"].width = 3
ws.column_dimensions["B"].width = 110
filas = [
    ("Máxima srl — Carga de contenido para el sitio web", F(bold=True, size=16, color=NEGRO)),
    ("Completá una de las dos hojas (Productos o Noticias) y devolvé este archivo.", F(size=11, color="575250")),
    ("", None),
    ("CÓMO COMPLETAR", F(bold=True, size=11, color=NARANJA)),
    ("• Escribí solo en las celdas amarillas. Una fila = un producto o una noticia.", F(size=11)),
    ("• Las columnas marcadas con * son obligatorias.", F(size=11)),
    ("• La fila que dice EJEMPLO es solo de muestra: podés dejarla o borrarla, no se publica.", F(size=11)),
    ("• Para separar párrafos dentro de una celda: Alt + Enter (Windows) u Opción + Enter (Mac), dejando una línea en blanco.", F(size=11)),
    ("", None),
    ("PRODUCTOS", F(bold=True, size=11, color=NARANJA)),
    ("• Producto nuevo: dejá vacía la columna Código.", F(size=11)),
    ("• Modificar un producto existente: copiá su Código desde la hoja «Productos publicados» y completá todos los datos de nuevo.", F(size=11)),
    ("• Características técnicas: una característica por renglón (Alt + Enter).", F(size=11)),
    ("   Si el producto tiene modelos, escribí el nombre del modelo entre corchetes, por ejemplo [Ru-01], y debajo", F(size=11)),
    ("   una característica por renglón con el formato «Característica: valor». Repetí lo mismo para cada modelo.", F(size=11)),
    ("   En el sitio cada modelo es una pestaña. Un modelo sin renglones muestra «Contactanos para más detalles».", F(size=11)),
    ("• Fotos: escribí el nombre exacto de cada archivo (por ejemplo bobinadora-frente.jpg) y mandá las fotos junto con este Excel.", F(size=11)),
    ("   Galería: varios nombres separados por coma. Formatos: JPG o PNG, idealmente de 1600 px de ancho o más.", F(size=11)),
    ("• Para dejar de mostrar un producto: poné «No» en Publicado (no se borra, se oculta).", F(size=11)),
    ("", None),
    ("NOTICIAS", F(bold=True, size=11, color=NARANJA)),
    ("• Cada noticia tiene solo Título y Cuerpo. La fecha es opcional (si queda vacía se usa la del día de carga).", F(size=11)),
    ("• Una noticia con fecha futura se publica automáticamente ese día.", F(size=11)),
]
for i, (t, f) in enumerate(filas, start=2):
    c = ws.cell(row=i, column=2, value=t)
    if f:
        c.font = f
    c.alignment = Alignment(wrap_text=True, vertical="center")
ws.row_dimensions[2].height = 28


def hoja(nombre, columnas, ejemplo, notas):
    ws = wb.create_sheet(nombre)
    ws.sheet_view.showGridLines = False
    ws["A1"] = f"{nombre} — completar desde la fila 6"
    ws["A1"].font = F(bold=True, size=14, color=NEGRO)
    ws["A2"] = "Celdas amarillas = para completar  ·  * = obligatorio  ·  la fila EJEMPLO no se publica"
    ws["A2"].font = F(size=10, color="575250")
    for j, (titulo, ancho) in enumerate(columnas, start=1):
        letra = ws.cell(row=4, column=j).column_letter
        ws.column_dimensions[letra].width = ancho
        c = ws.cell(row=4, column=j, value=titulo)
        c.font = F(bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=NEGRO)
        c.alignment = Alignment(vertical="center", wrap_text=True)
        n = ws.cell(row=3, column=j, value=notas[j - 1])
        n.font = F(size=9, italic=True, color="8F8A87")
        n.alignment = Alignment(wrap_text=True, vertical="bottom")
        e = ws.cell(row=5, column=j, value=ejemplo[j - 1])
        e.font = F(size=10, italic=True, color="8F8A87")
        e.fill = PatternFill("solid", fgColor=GRIS)
        e.alignment = wrap
        e.border = borde
        for r in range(6, 106):
            c = ws.cell(row=r, column=j)
            c.fill = PatternFill("solid", fgColor=AMARILLO)
            c.font = F(size=10)
            c.alignment = wrap
            c.border = borde
    ws.row_dimensions[3].height = 36
    ws.row_dimensions[4].height = 30
    ws.row_dimensions[5].height = 90
    ws.freeze_panes = "B5"
    return ws


p = hoja(
    "Productos",
    [("Código", 26), ("Nombre *", 30), ("Descripción *", 55), ("Características técnicas", 50), ("Cómo funciona", 55), ("Imagen principal", 26), ("Galería", 34), ("Orden", 9), ("Publicado", 11)],
    ["ejemplo", "EJEMPLO — Bobinadora compacta", "Máquina diseñada para bobinas pequeñas.\n\nDe fácil programación y bajo mantenimiento.", "Velocidad: 40 a 140 rpm\nPotencia: 2 Hp\nAncho máximo: 600 mm", "Se cargan los datos por pantalla y el equipo bobina hasta la derivación indicada.", "bobinadora-compacta.jpg", "bobinadora-compacta-2.jpg, bobinadora-compacta-3.jpg", 7, "Sí"],
    ["Vacío = producto nuevo", "", "Párrafos separados por línea en blanco", "Una por renglón", "Opcional", "Nombre del archivo", "Separados por coma", "1 = primero", "Sí / No"],
)
n = hoja(
    "Noticias",
    [("Código", 26), ("Título *", 45), ("Cuerpo *", 80), ("Fecha", 14), ("Publicado", 11)],
    ["ejemplo", "EJEMPLO — Entregamos una forradora de tres cabezales", "Esta semana instalamos una forradora de tres cabezales en la planta de un cliente del rubro transformadores.\n\nEl equipo ya está en producción.", "15/12/2026", "Sí"],
    ["Vacío = noticia nueva", "", "Párrafos separados por línea en blanco", "dd/mm/aaaa", "Sí / No"],
)
for ws, col in ((p, "I"), (n, "E")):
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True, error="Elegí Sí o No", errorTitle="Publicado")
    ws.add_data_validation(dv)
    dv.add(f"{col}6:{col}105")
dv = DataValidation(type="whole", operator="between", formula1="1", formula2="999", allow_blank=True, error="Número entre 1 y 999")
p.add_data_validation(dv)
dv.add("H6:H105")
for r in range(6, 106):
    n.cell(row=r, column=4).number_format = "DD/MM/YYYY"

# ── Referencia: productos ya publicados
data = json.loads((RAIZ / "content" / "contenido.json").read_text(encoding="utf-8"))
ref = wb.create_sheet("Productos publicados")
ref.sheet_view.showGridLines = False
ref["A1"] = "Productos que ya están en el sitio (para modificarlos, copiá el Código en la hoja Productos)"
ref["A1"].font = F(bold=True, size=12)
for j, t in enumerate(("Código", "Nombre"), start=1):
    c = ref.cell(row=3, column=j, value=t)
    c.font = F(bold=True, color="FFFFFF")
    c.fill = PatternFill("solid", fgColor=NEGRO)
for i, x in enumerate(data["productos"], start=4):
    ref.cell(row=i, column=1, value=x["slug"]).font = F(size=10)
    ref.cell(row=i, column=2, value=x["nombre"]).font = F(size=10)
ref.column_dimensions["A"].width = 40
ref.column_dimensions["B"].width = 45
ref.protection.sheet = True

out = RAIZ / "database" / "modelo-contenido-maxima.xlsx"
wb.save(out)
print("✅", out.relative_to(RAIZ))

# Máxima srl — sitio web

Sitio institucional de [Máxima srl](https://maximasrl.com.ar): **Next.js (App Router) + React + TypeScript + Tailwind CSS 4**, exportado como **sitio estático** para un hosting cPanel. El catálogo y las novedades viven en **MySQL** y se leen a través de una **API PHP de solo lectura** del mismo dominio.

```
Navegador ──► HTML estático (out/)          ← npm run build
          └─► /api/*.php ──► MySQL (cPanel)  ← credenciales fuera de public_html
```

Todo lo que se usa es gratis: el hosting y la base de datos que ya existen, PHP del cPanel y, opcionalmente, Cloudflare Turnstile.

## Estructura

| Carpeta | Qué hay |
|---|---|
| `app/` | Páginas: inicio, sobre nosotros, productos (+ ficha), desarrollos, novedades (+ nota), contacto, 404, sitemap, robots, manifest e imagen Open Graph |
| `components/` | Header, footer, bloques, grilla y ficha de productos, noticias y formulario |
| `lib/` | Datos de la empresa (`site.ts`), cliente de la API (`api.ts`) y utilidades de texto |
| `content/` | Contenido inicial migrado del sitio WordPress y lista de desarrollos (estática) |
| `public/api/` | API PHP: `productos.php`, `noticias.php`, `form-token.php`, `contacto.php` |
| `public/.htaccess` | HTTPS, redirecciones 301 de las URLs viejas, cabeceras de seguridad (CSP, HSTS…) y caché |
| `database/` | `schema.sql`, `seed.sql`, modelo de Excel y ejemplo de configuración |
| `scripts/` | Excel → SQL, importador de fotos, generador de favicon/OG y del modelo de Excel |

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000 (sin PHP: usa los datos de public/mock/)
npm run lint       # chequeo de tipos
npm run build      # genera out/
```

Las fotos de las galerías de producto se importan una sola vez desde el WordPress:

```bash
# Descargá wp-content/uploads desde el Administrador de archivos del cPanel y:
npm run imagenes -- ~/Descargas/uploads
```

## Puesta en marcha en cPanel (una sola vez)

1. **Base de datos** — cPanel → *Bases de datos MySQL*:
   - Crear la base (ej. `usuario_maxima`).
   - Crear el usuario `usuario_lector` → privilegio **SELECT** solamente.
   - Crear el usuario `usuario_form` → privilegios **SELECT, INSERT, DELETE**.
2. **Tablas y contenido** — phpMyAdmin → elegir la base → *Importar* `database/schema.sql` y después `database/seed.sql`.
3. **Credenciales** — copiar `database/maxima-config.example.php` como `/home/USUARIO/maxima-config.php` (**fuera** de `public_html`), completarlo y darle permisos `600`.
4. **Correo** — crear la casilla `web@maximasrl.com.ar` (remitente del formulario).
5. **Publicar** — `npm run build` y subir **el contenido** de `out/` a `public_html` (FTP o Administrador de archivos). Antes, hacer un backup del WordPress y moverlo a otra carpeta.
6. **PHP** — cPanel → *Seleccionar versión de PHP* → 7.4 o superior (ideal 8.1+), con `pdo_mysql` y `mbstring`.

### Antispam del formulario

Sin configurar nada ya tiene 5 capas: verificación de origen, campo trampa, token firmado con tiempo mínimo de llenado, límite de 5 envíos por hora por IP (guardada como hash) y filtro de enlaces. Cada mensaje además queda guardado en la tabla `mensajes` por si el mail falla.

Para sumar **Cloudflare Turnstile** (gratis, no requiere tener el dominio en Cloudflare): crear un widget en dash.cloudflare.com → Turnstile, poner la *site key* en `.env.local` (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`) y la *secret key* en `maxima-config.php`, y volver a compilar.

## Actualizar productos o noticias con el Excel

1. El cliente completa `database/modelo-contenido-maxima.xlsx` (hojas *Productos* y *Noticias*) y manda las fotos.
2. Optimizar las fotos y generar el SQL:
   ```bash
   npm run imagenes -- --nuevas ~/Descargas/fotos-cliente
   npm run contenido -- ~/Descargas/contenido-cliente.xlsx
   ```
   El script valida obligatorios y fechas, avisa qué fotos faltan y genera `database/actualizaciones/actualizacion-AAAAMMDD-HHMM.sql`.
3. Subir las fotos nuevas a `public_html/img/productos/` e importar el `.sql` en phpMyAdmin.

**No hace falta volver a compilar el sitio**: la ficha de producto y la nota son una sola página que lee la base al abrirse (`/productos/detalle/?slug=…`). Las filas se insertan o actualizan por *Código*; con *Publicado = No* se ocultan, nunca se borran.

## Catálogo PDF

`public/catalogo-maxima.pdf` se arma con `npm run catalogo` (portada, una página por producto y el listado de desarrollos). Usa `content/contenido.json`, que el script del Excel mantiene actualizado. La primera vez: `npx playwright install chromium`. Después de cada actualización de productos, regenerarlo y subir el PDF a `public_html`.

## Regenerar íconos e imagen Open Graph

```bash
npm run iconos    # favicon.ico, icon.svg, apple-icon.png y app/opengraph-image.png
python3 scripts/generar_modelo_excel.py   # vuelve a armar el Excel modelo
```

## Seguridad, en resumen

- Credenciales fuera de `public_html`; usuario de lectura con solo `SELECT`.
- PDO con consultas preparadas reales y validación de parámetros (`slug` con lista blanca de caracteres).
- La API no envía cabeceras CORS: solo el propio sitio puede leerla desde un navegador.
- El contenido se muestra siempre como texto (React escapa todo; nunca se interpreta HTML de la base).
- `.htaccess` con CSP, HSTS, `X-Frame-Options`, bloqueo de archivos sensibles y de `/mock/`.

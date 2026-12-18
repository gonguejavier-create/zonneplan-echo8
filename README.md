# Electricidad NL para Echo Show 8 (GitHub Pages)

Una web en español para Silk. No necesitas Python, ordenador encendido ni servidor doméstico. GitHub ejecuta Node.js en sus propios servidores para obtener la previsión; no tienes que instalarlo.

## Publicar gratis (solo una vez)

1. Crea una cuenta en https://github.com si no tienes una.
2. Pulsa **+ → New repository** y ponle `zonneplan-echo8`. Selecciona **Public** y crea el repositorio (rama `main`).
3. Descomprime el ZIP y sube **todos sus contenidos** al directorio raíz del repositorio mediante **Add file → Upload files**. Se deben conservar las carpetas `.github/workflows/`, `scripts/`, `data/` y el archivo `index.html`. Confirma con **Commit changes**. Nota: desde algunos móviles, el selector de subida no admite carpetas; en ese caso hazlo desde un navegador con soporte de carpetas o crea los archivos siguiendo las rutas del ZIP.
4. En el repositorio entra en **Settings → Pages → Build and deployment → Source**, selecciona **GitHub Actions**.
5. En **Actions** abre `Actualizar precios y publicar Echo Show`, pulsa **Run workflow** y selecciona la rama `main`. Espera a que finalice con marca verde. Si el primer intento se lanzó antes de configurar Pages, vuelve a ejecutarlo. Si no aparecen los workflows, comprueba que GitHub Actions está habilitado en el repositorio.
6. Abre `https://TU_USUARIO.github.io/zonneplan-echo8/` sustituyendo `TU_USUARIO` por tu nombre de GitHub (incluye la barra final). También puedes encontrar la URL exacta en **Settings → Pages**.
7. En tu Echo Show 8 di **«Alexa, abre Silk»**, introduce la URL HTTPS y añádela a favoritos.

## Qué muestra

- Precio estimado del intervalo actual en céntimos de euro por kWh, con hora neerlandesa (Europe/Amsterdam).
- Intervalo más barato de las próximas seis horas, según los datos disponibles.
- Gráfico para las próximas doce horas.
- Actualización de la página cada cinco minutos. GitHub intenta descargar y publicar información cada quince minutos; los horarios de ejecución no están garantizados.
- Un aviso en vez de un precio antiguo si no hay datos recientes. Cuando la fuente esté caída, el navegador también puede intentar acceder directamente a la API, aunque algunos navegadores bloquearán esa conexión.

## Fuente y precisión

La API gratuita de [Dynamisch Tarief](https://www.dynamisch-tarief.nl/stroomprijs/api) sirve precios neerlandeses orientativos a partir de ENTSO-E. El campo `price` incluye impuestos, IVA y recargos medios estimados. **No son los precios personalizados de tu contrato Zonneplan**, y podrían diferir de la factura. No inicies sesión en Zonneplan ni publiques datos personales en el repositorio. La disponibilidad de la API externa no está garantizada.

## Mantenimiento

- GitHub Pages puede utilizarse gratis para un sitio estático en un repositorio público con un plan gratuito, sujeto a las condiciones de GitHub.
- GitHub Actions puede retrasar ejecuciones programadas. En repositorios públicos, las ejecuciones programadas pueden desactivarse tras 60 días de inactividad: comprueba **Actions** y vuelve a habilitar el workflow si sucede. La web marcará los datos como no recientes.
- GitHub aloja la página: no es un widget nativo de Alexa. Amazon puede cerrar Silk y volver a la pantalla de inicio.
- Si el repositorio no usa la rama `main`, adapta el nombre bajo `push.branches` en el workflow.

## Archivos

- `index.html`: interfaz completa para Echo Show 8.
- `.github/workflows/publicar.yml`: programación y publicación de GitHub Pages.
- `scripts/update-prices.mjs`: consulta de precios ejecutada en GitHub.
- `data/prices.json`: marcador sin precios ficticios; lo reemplaza GitHub al publicar.

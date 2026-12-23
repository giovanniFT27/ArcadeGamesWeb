# ArcadeGamesWeb — Sitio oficial de LittleRoom

Sitio web estático moderno, rápido y bilingüe (**Español / Inglés**), completamente separado del proyecto de Unity (`ArcadeSportsClub`), listo para desplegar en **Netlify** y cumplir con los requisitos de **Google Play Console**, **App Store Connect** y **Google AdMob**.

## Rutas incluidas

| Ruta limpia | Archivo | Propósito |
| --- | --- | --- |
| `/` | `index.html` | Landing page del estudio, **Arcade Sports Club** y catálogo escalable de juegos |
| `/privacy-policy` | `privacy-policy.html` | Política de Privacidad completa en inglés (ideal para revisores de Google Play / App Store) |
| `/politica-de-privacidad` | `politica-de-privacidad.html` | Política de Privacidad completa en español |
| `/terms` | `terms.html` | Términos y Condiciones en inglés |
| `/terminos-y-condiciones` | `terminos-y-condiciones.html` | Términos y Condiciones en español |
| `/support` (y `/soporte`) | `support.html` | **Support URL** oficial con FAQ (restaurar compras iOS/Android) y formulario Netlify Forms |
| `/app-ads.txt` | `app-ads.txt` | Archivo de verificación oficial de Google AdMob (`pub-9949743881125113`) |

## Cómo editar correo, enlaces de tiendas o agregar nuevos juegos

Abre únicamente [`assets/site-config.js`](assets/site-config.js):

1. **Correo de soporte:** edita `supportEmail` (por defecto `giovanni.fabian@outlook.com`).  
   *Importante:* las páginas legales HTML también tienen el correo escrito en HTML estático para que los bots de Google/Apple/AdMob lo lean sin JavaScript, así que al cambiarlo realiza buscar y reemplazar en los archivos `.html`.
2. **Enlaces oficiales de Google Play / App Store:** pega las URLs reales (`details?id=...` o `apps.apple.com/app/id...`) en `featuredGame` y en cada elemento de `games`. Mientras `appStoreUrl` o `playStoreUrl` esté vacío `""`, el botón muestra automáticamente *Próximamente*.
3. **Agregar un futuro juego:** duplica un objeto dentro del arreglo `games: [...]`, coloca su portada 16:9 en `assets/` y guarda. El filtro y la tarjeta se actualizan solos.

## Verificación local (sin dependencias)

```powershell
# Con Node (ya instalado) o Python:
python -m http.server 8080 --directory c:\Users\giova\Desktop\GAME1\ArcadeGamesWeb
```

Después abre `http://localhost:8080` en tu navegador. (Al usar `python -m http.server` las rutas limpias como `/privacy-policy` requieren extensión `.html` localmente; en **Netlify**, `netlify.toml` las sirve con **HTTP 200 sin `.html`** automáticamente.)

## Despliegue en GitHub + Netlify

1. Crea el repositorio **`ArcadeGamesWeb`** bajo tu cuenta `https://github.com/giovanniFT27`.
2. Dentro de esta carpeta ejecuta:
   ```powershell
   git init
   git add .
   git commit -m "Initial LittleRoom / ArcadeGamesWeb site"
   git branch -M main
   git remote add origin https://github.com/giovanniFT27/ArcadeGamesWeb.git
   git push -u origin main
   ```
3. En **Netlify** → *Add new site* → *Import an existing project* → selecciona `giovanniFT27/ArcadeGamesWeb`:
   - **Build command:** *(vacío)*
   - **Publish directory:** `.`
   - Netlify detectará automáticamente `netlify.toml`.
4. (Recomendado) Actualiza la URL del dominio final en `sitemap.xml` cuando conectes tu dominio propio o tu subdominio `.netlify.app`.

## Checklist de URLs para tus consolas

- **Google Play Console (Política de privacidad):** `https://TU-DOMINIO/politica-de-privacidad` (o `/privacy-policy`)
- **App Store Connect (Privacy Policy URL):** `https://TU-DOMINIO/privacy-policy`
- **App Store Connect (Support URL):** `https://TU-DOMINIO/support`
- **App Store Connect (Marketing URL):** `https://TU-DOMINIO/`
- **Google AdMob (app-ads.txt):** coloca `https://TU-DOMINIO/` como sitio web del desarrollador en Google Play / App Store; AdMob leerá `https://TU-DOMINIO/app-ads.txt` con la línea:
  ```text
  google.com, pub-9949743881125113, DIRECT, f08c47fec0942fa0
  ```

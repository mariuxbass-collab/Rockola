# Rockola

Selector de **Bandas** y **Géneros** con apertura directa en **YouTube Music** o **Spotify**, amplificador con perillas giratorias y vúmetro estéreo.

## Cómo publicar en GitHub Pages (sin pantalla en blanco)

El proyecto usa React + TypeScript + Vite, por lo que GitHub Pages no puede ejecutar `src/main.tsx` directamente sin compilar. Tienes dos opciones listas dentro de este repositorio:

### Opción 1 (Más rápida — sin configurar nada): Usar la carpeta `/docs`
1. Sube todo el contenido del `.zip` a tu repositorio en GitHub.
2. Ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. Selecciona la rama **`main`** y la carpeta **`/docs`**, y guarda.

### Opción 2: GitHub Actions automático
1. Sube todo el proyecto (incluyendo `.github/workflows/deploy.yml`) a GitHub.
2. Ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.

# Quervo — propuesta cinematográfica

Versión con portada cinematográfica, portfolio, servicios, preloader tipográfico y navegación de cristal ahumado.

Esta rama sirve directamente los archivos de `dist/`. La implementación anterior de Next.js se conserva en `app/` y `src/`; los cambios de esta propuesta se realizan en `dist/`.

## Vista local

Desde la raíz del repositorio:

```sh
python -m http.server 4173 --directory dist
```

Abrir http://localhost:4173. Recargar sin fragmento de URL para reproducir la intro. Se puede saltar con el botón o Escape; con movimiento reducido se muestra directamente la página.

## Desplegar en Vercel cuando corresponda

Rama: `codex/quervo-cinematic-vercel`.

`vercel.json` configura:

- Framework: Other.
- Root Directory: raíz del repositorio.
- Output Directory: `dist`.
- Install Command y Build Command: vacíos; la versión es estática y ya está construida.

Los despliegues automáticos están desactivados **solo para esta rama** para que subir la propuesta no publique una nueva versión. Cuando se quiera desplegar, usar **Deployments → Create Deployment** en Vercel e indicar esta rama o su commit. Si después se desea desplegar automáticamente cada cambio de esta rama, eliminar su entrada de `git.deploymentEnabled` o ponerla en `true`.

Antes de publicar con un dominio definitivo, actualizar en `dist/index.html` las URLs absolutas de `og:url`, `og:image` y `twitter:image`, que todavía apuntan a la vista privada de la propuesta.

Referencias oficiales: [configuración estática](https://vercel.com/docs/project-configuration/vercel-json), [control de despliegues por rama](https://vercel.com/docs/project-configuration/git-configuration), [despliegue desde una referencia Git](https://vercel.com/docs/git#creating-a-deployment-from-a-git-reference).

## Archivos principales

| Archivo | Contenido |
| --- | --- |
| `dist/index.html` | Marca, textos, proyectos, enlaces y metadatos |
| `dist/styles.css` | Diseño adaptable, navbar ahumado y preloader |
| `dist/script.js` | Enfoque al desplazarse y navegación activa |
| `dist/intro.js` | Querido Cuervo → Quervo → Q → revelado |
| `dist/work/` | Imágenes de proyectos |
| `dist/visuals/` | Imágenes de la dirección visual |
| `dist/og.png` | Imagen social existente |

La guía para integrar el material del cliente está en [docs/CLIENT_ASSETS.md](docs/CLIENT_ASSETS.md).

## Validación realizada

- Estilos compilados, incluyendo backdrop blur, móvil y transparencia reducida.
- JavaScript revisado sintácticamente.
- Secuencia del preloader y desbloqueo comprobados al terminar, saltar, pulsar Escape, activar movimiento reducido y simular un fallo.
- Enlaces internos y recursos locales verificados.

El despliegue en Vercel queda pendiente de la decisión del propietario.

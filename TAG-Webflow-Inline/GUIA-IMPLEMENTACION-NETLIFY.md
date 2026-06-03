# Guía de Implementación del Sitio TAG en Netlify

**Preparado para:** Equipo TAG  
**Proyecto:** TAG — The Architects Group  
**Fecha:** Mayo 2026  

---

## ¿Por qué Netlify?

Netlify es la opción más rápida y directa para publicar este sitio. Como el sitio de TAG es **HTML/CSS estático puro**, Netlify lo sirve exactamente como está — sin necesidad de reconstruir nada, sin configuración de servidor, sin código adicional.

**Ventajas:**
- Publicación en menos de 5 minutos
- Dominio personalizado gratuito (ej: `tag.netlify.app`)
- HTTPS automático y gratuito
- CDN global incluido
- Plan gratuito suficiente para este sitio

---

## MÉTODO A — Drag & Drop (más rápido, sin cuenta necesaria)

Este método publica el sitio en segundos, ideal para una demo rápida.

### Paso 1: Ir a Netlify Drop

1. Abre el navegador y ve a: **[netlify.com/drop](https://app.netlify.com/drop)**
2. Verás una pantalla con un área grande que dice "Drag and drop your site folder here".

### Paso 2: Subir la carpeta

1. Abre el explorador de archivos en tu computadora.
2. Localiza la carpeta **`TAG-Netlify-Package`** (la que contiene todos los archivos `.html`).
3. **Arrastra la carpeta completa** al área de drop de Netlify.
4. Netlify subirá todos los archivos automáticamente.

### Paso 3: ¡Listo!

En menos de 30 segundos, Netlify te dará una URL pública como:
`https://amazing-name-123456.netlify.app`

> **Nota:** Con el método Drag & Drop sin cuenta, el sitio expira después de 24 horas. Para hacerlo permanente, crea una cuenta gratuita (ver Método B).

---

## MÉTODO B — Con cuenta Netlify (recomendado para producción)

Este método es el adecuado para el sitio definitivo de TAG.

### Paso 1: Crear cuenta en Netlify

1. Ve a **[netlify.com](https://netlify.com)** y haz clic en **"Sign up"**.
2. Puedes registrarte con GitHub, GitLab, Bitbucket o email.
3. Completa el registro (es gratuito).

### Paso 2: Crear un nuevo sitio

**Opción A — Drag & Drop con cuenta:**
1. En el dashboard de Netlify, ve a la sección **"Sites"**.
2. Baja hasta el final de la página donde dice **"Want to deploy a new site without connecting to Git?"**.
3. Arrastra la carpeta **`TAG-Netlify-Package`** al área indicada.

**Opción B — Subir via interfaz:**
1. Haz clic en **"Add new site"** → **"Deploy manually"**.
2. Arrastra o selecciona la carpeta **`TAG-Netlify-Package`**.
3. Haz clic en **"Deploy site"**.

### Paso 3: Configurar el dominio

**Subdominio gratuito de Netlify:**
1. En la configuración del sitio, ve a **"Site settings"** → **"General"** → **"Site details"**.
2. Haz clic en **"Change site name"**.
3. Escribe: `tagaps` (resultará en `tagaps.netlify.app`).

**Dominio personalizado (ej: tagaps.com):**
1. Ve a **"Domain settings"** → **"Add custom domain"**.
2. Escribe el dominio de TAG.
3. Sigue las instrucciones para actualizar los DNS con tu proveedor de dominio.
4. Netlify configura el certificado HTTPS automáticamente.

---

## Estructura del paquete

Este paquete contiene **29 archivos HTML** listos para publicar:

| Tipo | Cantidad | Archivos |
|---|---|---|
| Páginas principales | 11 | index, about, fractional-services, systems-architecture, talent-capability, workflow-automation, our-work, our-thinking, tag-in-action, contact, insights |
| Artículos | 9 | article-systems-architecture, article-talent-capability, article-triforce-leadership, article-trust-lens-framework, article-statistics-decoded, article-tag-in-action-01 al 04 |
| Case Studies | 9 | case-study-01 al 09 |

---

## Cómo funcionan los enlaces

Todos los enlaces internos del sitio usan rutas relativas con extensión `.html` (ej: `href="about.html"`). Netlify sirve los archivos exactamente con esos nombres, por lo que **todos los enlaces funcionan sin ningún cambio**.

---

## Imágenes y assets

Todas las imágenes están alojadas en el CDN de TAG (CloudFront). **No hay ninguna imagen que subir** — se cargan automáticamente desde el CDN en cualquier entorno.

---

## Formulario de contacto

La página `contact.html` tiene un formulario HTML. Para que funcione en Netlify:

### Opción A — Netlify Forms (recomendado, gratis hasta 100 envíos/mes)

Agrega el atributo `data-netlify="true"` al tag `<form>` en `contact.html`:

```html
<!-- Antes -->
<form method="POST" action="#">

<!-- Después -->
<form method="POST" data-netlify="true" name="contact">
```

Netlify detecta automáticamente el formulario y envía las respuestas al email registrado. Los envíos aparecen en **Netlify Dashboard → Forms**.

### Opción B — Formspree (sin límite en plan gratuito básico)

1. Crea una cuenta en [formspree.io](https://formspree.io).
2. Crea un nuevo formulario y copia el endpoint (ej: `https://formspree.io/f/xabc1234`).
3. Cambia el `action` del formulario en `contact.html`:

```html
<form method="POST" action="https://formspree.io/f/xabc1234">
```

---

## Actualizaciones futuras

Para actualizar el sitio en el futuro:

**Con Drag & Drop:** Simplemente arrastra la carpeta actualizada al mismo sitio en Netlify. Detecta automáticamente que es una actualización y reemplaza los archivos.

**Con GitHub (recomendado para actualizaciones frecuentes):**
1. Sube la carpeta a un repositorio de GitHub.
2. Conecta el repositorio en Netlify (**"Add new site"** → **"Import an existing project"**).
3. Cada vez que hagas push a GitHub, Netlify publica automáticamente la nueva versión.

---

## Resumen rápido

```
1. Ir a netlify.com/drop
2. Arrastrar la carpeta TAG-Netlify-Package
3. Copiar la URL que genera Netlify
4. ¡Sitio publicado!
```

---

*Guía preparada por Manus AI para el equipo de TAG — The Architects Group*

# 🎨 PACOZOM BRAND GUIDE - REFERENCIA RÁPIDA

## 🎯 IDENTIDAD VISUAL PACOZOM

### Paleta de Colores (OBLIGATORIA)

| Color | Hex Code | RGB | Uso | Contraste | 
|-------|----------|-----|-----|-----------|
| **Oro Premium** | #CC9F0A | 204, 159, 10 | CTAs, Highlights, Botones | ✅ WCAG AA |
| **Azul Oscuro** | #0D048A | 13, 4, 138 | Headers, Base, Títulos | ✅ WCAG AA |
| **Blanco** | #FFFFFF | 255, 255, 255 | Texto claro, Contraste | ✅ WCAG AA |
| **Gris Oscuro** | #1A1A2E | 26, 26, 46 | Alternos, Fondos | ✅ WCAG AA |
| **Gris Azulado** | #172f3e | 23, 47, 62 | Fondo base | ✅ WCAG AA |

### Uso en CSS

```css
:root {
  --color-oro: #CC9F0A;
  --color-azul: #0D048A;
  --color-blanco: #FFFFFF;
  --color-gris-1: #1A1A2E;
  --color-gris-2: #172f3e;
}
```

---

## 📐 BREAKPOINTS RESPONSIVE

```css
/* Mobile First */
/* Móvil: < 480px */

/* Tablet: 481px - 1024px */
@media screen and (min-width: 481px) and (max-width: 1024px) { }

/* Desktop: > 1024px */
@media screen and (min-width: 1025px) { }
```

---

## 🔤 TIPOGRAFÍA

### Font Stack Recomendado
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, 
             "Helvetica Neue", Arial, sans-serif;
```

### Jerarquía de Headings
- `<h1>` - Único por página (SEO)
- `<h2>` - Secciones principales
- `<h3>` - Subsecciones
- `<h4>` - Detalles
- NO saltar niveles de heading

---

## ✨ COMPONENTES FRECUENTES

### 1. Botón CTA Principal
```html
<button class="btn-primary">
  <span class="btn-icon">✅</span>
  Llamada a Acción
  <span class="btn-emoji">🚀</span>
</button>
```

```css
.btn-primary {
  background: var(--color-oro);
  color: var(--color-azul);
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(204, 159, 10, 0.3);
}
```

### 2. Tarjeta/Card
```html
<article class="card">
  <h3 class="card-title">Título</h3>
  <p class="card-desc">Descripción</p>
  <button class="card-cta">Leer más →</button>
</article>
```

```css
.card {
  background: var(--color-gris-2);
  border-left: 4px solid var(--color-oro);
  padding: 20px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
  transform: translateY(-4px);
}
```

### 3. Sección Hero
```html
<section class="hero">
  <h1>Título Principal</h1>
  <p class="tagline">Subtítulo con promesa</p>
  <button class="btn-primary">CTA Aquí</button>
</section>
```

```css
.hero {
  background: linear-gradient(135deg, var(--color-azul) 0%, var(--color-gris-2) 100%);
  color: var(--color-blanco);
  padding: 60px 20px;
  text-align: center;
  border-bottom: 4px solid var(--color-oro);
}

.hero h1 {
  font-size: clamp(28px, 8vw, 48px);
  margin: 0 0 12px;
}
```

---

## 📱 ACCESIBILIDAD (WCAG 2.1 AA)

### Checklist Mínimo
- ✅ Contraste 4.5:1 (texto normal)
- ✅ Contraste 3:1 (texto grande)
- ✅ Labels en inputs
- ✅ Alt text en imágenes
- ✅ Focus visible (outline)
- ✅ Navegación por Tab
- ✅ Tecla Escape cierra modales

### Código Base
```html
<!-- Input accesible -->
<label for="email">Email:</label>
<input id="email" type="email" aria-label="Email" required>

<!-- Imagen accesible -->
<img src="image.jpg" alt="Descripción clara y corta">

<!-- Botón accesible -->
<button aria-label="Enviar formulario" type="submit">✓ Enviar</button>

<!-- Status mensaje -->
<div aria-live="polite" aria-atomic="true">Guardado ✓</div>
```

---

## 🚀 PERFORMANCE TARGETS

| Métrica | Target | Herramienta |
|---------|--------|-------------|
| LCP (Largest Contentful Paint) | < 2.5s | PageSpeed Insights |
| FID (First Input Delay) | < 100ms | PageSpeed Insights |
| CLS (Cumulative Layout Shift) | < 0.1 | PageSpeed Insights |
| TTL (Time To Localhost) | < 3s | Network tab F12 |

### Tips de Optimización
```javascript
// Lazy load imágenes
<img src="image.jpg" loading="lazy" alt="...">

// Defer scripts no críticos
<script src="non-critical.js" defer></script>

// Debounce búsquedas
debounce(func, 300)
```

---

## 🔍 SEO TÉCNICO MÍNIMO

### Meta Tags Obligatorios
```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Descripción ~160 caracteres">
<meta name="theme-color" content="#0D048A">
<meta property="og:title" content="Título">
<meta property="og:description" content="Descripción">
<meta property="og:image" content="image.jpg">
```

### Estructura de Heading
```html
<h1>Un único H1 por página</h1>
<h2>Sección 1</h2>
<h3>Subsección 1.1</h3>
<h2>Sección 2</h2>
<h3>Subsección 2.1</h3>
```

### Schema Markup
```html
<!-- Para artículos -->
<article itemscope itemtype="https://schema.org/BlogPosting">
  <h2 itemprop="headline">Título</h2>
  <p itemprop="description">Descripción</p>
  <time itemprop="datePublished" datetime="2026-04-19">19 Abril 2026</time>
</article>
```

---

## 💻 COMANDOS VS CODE ÚTILES

### Atajos mínimos
```
Ctrl+Shift+P    → Command Palette
Ctrl+/          → Comentar/Descommentar
Alt+Shift+F     → Formatear código
Ctrl+D          → Multi-select siguiente
Ctrl+H          → Buscar y reemplazar
F5              → Debugger
```

### Extensiones recomendadas
- Live Server
- Prettier
- ESLint
- Thunder Client
- CSS Peek
- Copilot

---

## 🎯 PROMPT PERFECTO PARA COPILOT

Cuando pidas cambios, usa este formato:

```
Actúa como experto senior en web development con 20+ años.

CONTEXTO:
- Marca: Pacozom (Marketing Digital)
- Colores: Oro #CC9F0A, Azul #0D048A, Blanco #FFFFFF
- Objetivo: [Tu objetivo específico]

REQUISITOS:
1. Diseño responsive (mobile, tablet, desktop)
2. Colores de marca integrados
3. Accesibilidad WCAG 2.1 AA
4. Código limpio y semántico
5. Performance optimizado

ENTREGA:
- Código completo y funcional
- Explicación clara
- Mejoras sugeridas

[Tu solicitud específica]
```

---

## 📊 ESTRUCTURA DE CARPETAS

```
proyecto/
├── index.html
├── blog.html
├── servicios.html
├── css/
│   ├── style.css          (Base)
│   ├── blog.css           (Específico blog)
│   ├── blog-search.css    (Buscador)
│   └── [otros].css
├── js/
│   ├── script.js          (General)
│   ├── blog.js            (Blog)
│   ├── blog-search.js     (Buscador)
│   └── [otros].js
├── images/
│   └── [archivos]
├── assets/
│   └── [recursos]
└── README.md
```

---

## 🎁 SNIPPETS COPYPASTE

### Navbar Responsive
```html
<header class="site-header">
  <button class="menu-toggle">☰</button>
  <nav class="main-menu">
    <button class="menu-close">✕</button>
    <ul class="menu-list">
      <li><a href="index.html">Home</a></li>
      <li><a href="blog.html">Blog</a></li>
      <li><a href="servicios.html">Servicios</a></li>
    </ul>
  </nav>
</header>
```

### Form con Validación
```html
<form id="contact-form" novalidate>
  <div class="form-group">
    <label for="name">Nombre *</label>
    <input id="name" type="text" required aria-label="Tu nombre">
    <span class="error-msg"></span>
  </div>
  
  <button type="submit" class="btn-primary">Enviar</button>
</form>

<script>
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  // Validar y enviar
});
</script>
```

### Modal Accesible
```html
<div id="modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <div class="modal-backdrop"></div>
  <div class="modal-content">
    <h2 id="modal-title">Título Modal</h2>
    <p>Contenido aquí</p>
    <button class="modal-close" aria-label="Cerrar">✕</button>
  </div>
</div>
```

---

## 🌐 LINKS ÚTILES

- [MDN Web Docs](https://developer.mozilla.org)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [CSS Tricks](https://css-tricks.com)
- [Can I Use](https://caniuse.com)
- [Google PageSpeed Insights](https://pagespeed.web.dev)

---

## 📞 RESUMEN RÁPIDO

**Si quieres que Copilot te ayude:**
1. Copia el prompt de `.prompt.md`
2. Pegalo en VS Code settings → Copilot → Custom Instructions
3. Pide cambios usando el formato de "Prompt Perfecto"
4. Obtén código de nivel senior

**Colores siempre:**
- Oro: #CC9F0A (CTAs, destaque)
- Azul: #0D048A (Headers, base)
- Blanco: #FFFFFF (Contraste)

**Nunca olvides:**
- Responsive (mobile first)
- Accesible (WCAG 2.1 AA)
- Semántico (HTML correcto)
- Performance (Core Web Vitals)

---

**Hecho con ❤️ por el equipo de Pacozom**
*Expertos en Marketing Digital que Vende*

---

*Última actualización: 19 de abril de 2026*
*v1.0.0 - Pacozom Brand Guide*

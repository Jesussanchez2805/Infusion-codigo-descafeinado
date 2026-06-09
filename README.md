# Infusión – Código Descafeinado ☕💻

**"El combustible de tu próxima gran línea de código."**

---

## 📝 Descripción del Proyecto

**Infusión – Código Descafeinado** es una plataforma web moderna y de alto rendimiento que actúa como el sistema operativo de un espacio *phygital* único: una cafetería de especialidad y tienda tecnológica diseñada exclusivamente para desarrolladores, diseñadores UX/UI, estudiantes y nómadas digitales. 

El proyecto implementa una interfaz completamente optimizada en **Dark Mode** para mitigar la fatiga visual, un sistema de gamificación en tiempo real denominado *The Compile Challenge* (donde los usuarios resuelven bugs lógicos para ganar recompensas físicas), un catálogo dinámico y fluido con filtros, y un panel interactivo del estado del servidor en vivo para verificar el aforo y la disponibilidad de infraestructura técnica premium.

---

## 📂 Estructura del Proyecto

El desarrollo sigue una arquitectura modular, limpia y desacoplada, organizada de la siguiente manera:

```bash
infusion/
├── index.html          # Estructura semántica HTML5 y SEO optimizado.
├── css/
│   ├── variables.css   # Design tokens (colores, tipografías, espaciado)
│   ├── reset.css       # Normalize + base accesible
│   ├── layout.css      # Estructura de todas las secciones (Mobile First)
│   ├── components.css  # Botones, cards, editor, formulario
│   ├── animations.css  # Reveal scroll, efectos neón, transiciones
│   └── responsive.css  # Breakpoints sm / md / lg / xl
└── js/
    ├── utils.js        # Helpers ($, $$, throttle, debounce, animateCount…)
    ├── navbar.js       # Hamburguesa + header scrolled + Escape key
    ├── animations.js   # IntersectionObserver + contadores + scroll suave
    ├── catalog.js      # Filtro de productos con animaciones
    ├── challenge.js    # Compile Challenge + tokens + localStorage
    ├── form.js         # Validación en tiempo real + submit simulado
    └── main.js         # Orquestador — inicializa todo al DOMContentLoaded

Este proyecto ha sido conceptualizado, estructurado y refinado utilizando metodologías con modelos de lenguaje de gran tamaño (LLM). A continuación se anexan los enlaces de las conversaciones y registros de las interacciones:

-https://gemini.google.com/share/090f08ddd487
-https://claude.ai/share/03557e67-6f69-449f-94dc-15c19e9cde68


# CodeAudit Pro — Artículo técnico

Este repositorio contiene **únicamente el artículo web**, separado de la aplicación CodeAudit Pro. Las páginas explican sus fundamentos, arquitectura, métodos de análisis, uso y evaluación documentada.

## Contenido

- `index.html`: portada, introducción y panorama de la propuesta.
- `fundamentos/`: marco teórico de procedencia mediante IA, errores, seguridad, calidad y análisis estático.
- `arquitectura/`: componentes, proceso interno, modalidades y correcciones supervisadas.
- `guia/`: acceso a la aplicación, clonación y ejecución local, consola, prompts, API y Ollama.
- `evaluacion/`: resultados reportados en el proyecto, alcances, falsas alarmas y conclusiones.
- `referencias/`: documentación oficial y bibliografía externa.
- `assets/`: diseño, navegación y diagramas SVG editables.

## Acceso a la solución

- [Usar CodeAudit Pro](https://rubencm21.github.io/CodeAudit-Pro/)
- [Repositorio de la aplicación](https://github.com/RubenCM21/CodeAudit-Pro)

## Cómo publicar este blog en un repositorio independiente

Sube **el contenido de esta carpeta a la raíz** del repositorio del artículo, con `index.html` en el nivel principal. Activa GitHub Pages desde la rama `main` y la carpeta `/ (root)`. No hay paso de compilación ni dependencias de Node.js.

Para visualizar una copia local puedes ejecutar:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/`. Esto **solo muestra el artículo**: el análisis de código se realiza en el repositorio independiente de la aplicación.

Autor: **Ruben Alcides Condori Mamani**. Escuela Profesional de Ingeniería de Sistemas, Facultad de Ingeniería Industrial y de Sistemas, Universidad Nacional de Ingeniería. Curso SI806U.

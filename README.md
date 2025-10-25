# � Juego: Accidentes Geográficos de América

**Juego interactivo para aprender y practicar los accidentes geográficos de América**, desarrollado con **React**, **Vite** y **Tailwind CSS**.
Ideal para estudiantes, docentes o cualquier persona que quiera mejorar su conocimiento de la geografía americana de forma amena.

---

## 🎯 Objetivo del juego

El mapa resalta un accidente geográfico en azul (montañas, ríos, lagos, cordilleras, etc.). Tu misión es **escribir correctamente su nombre**.

* ✅ **8 puntos** si aciertas al primer intento.
* ➖ Cada error resta **2 puntos** (mínimo 0).
* ❌ Con **4 errores** se revela el nombre y el accidente geográfico queda en rojo.
* 🔎 **Enter en blanco** hace zoom al accidente geográfico activo (×2, luego ×3 y a la tercera se reinicia). No cuenta como intento.

---

## �️ Accidentes geográficos incluidos

* Cordilleras y montañas
* Ríos principales
* Lagos y lagunas
* Golfos y bahías
* Penínsulas
* Volcanes destacados

---

## 🧩 Características

* Interfaz ligera y responsive.
* Animaciones suaves (Framer Motion).
* Acepta **alias y acentos** comunes (p. ej., "Cordillera de los Andes / Andes").
* Puntuación en tiempo real y resumen de aciertos/errores.
* Zoom contextual sobre el accidente geográfico activo.
* Cobertura completa del continente americano.

---

## 🛠️ Tecnologías

* React + Vite
* Tailwind CSS
* react-simple-maps + D3 Geo
* TopoJSON Client
* Framer Motion

---

## 🚀 Instalación

1. Clona este repo o descarga el ZIP.
2. Instala dependencias:

```bash
npm install
```

3. Arranca el entorno de desarrollo:

```bash
npm run dev
```

4. Abre la URL que imprime Vite (normalmente `http://localhost:5173`).

---

## 🏗️ Build de producción

```bash
npm run build
npm run preview
```

Los archivos optimizados quedan en `dist/`.

---

## ⚙️ Configuración y notas

* **Estilos**: el proyecto incluye Tailwind ya configurado (`tailwind.config.js`, `postcss.config.js`, `src/index.css`).
* **Mapa/zoom**: por defecto se desactiva el zoom con rueda del ratón para evitar un warning del navegador.

  * Si quieres volver a activarlo, elimina la prop `filterZoomEvent` del componente `ZoomableGroup`.
* **Datos geográficos**: el juego incluye los principales accidentes geográficos de Norte, Centro y Sudamérica.

---

## 📦 Datos geográficos

* TopoJSON de América: datos geográficos de accidentes geográficos del continente americano.
* Se incluyen accidentes geográficos desde Alaska hasta la Patagonia.
* Los nombres están normalizados para facilitar la búsqueda y reconocimiento.

---

## 👥 Créditos

* Mapa: comunidad open-source (TopoJSON).
* Librerías: ver sección **Tecnologías**.

---

## 📚 Licencia (MIT)

Este proyecto es **de uso libre** para fines educativos, personales o comerciales bajo la licencia MIT.

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

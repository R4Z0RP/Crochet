# Mi Cuaderno de Crochet 🧶

Guía interactiva, visual y cariñosa para aprender crochet y tejer amigurumis fáciles desde cero sin olvidar un solo punto.

## ¿Qué incluye la página?

- **Kit de inicio y emparejador interactivo**: materiales esenciales, postura del ganchillo (tipo lápiz / tipo cuchillo) y recomendador de grosor de hilo + tamaño de aguja en milímetros.
- **Diccionario visual de 10 puntos básicos**: nudo corredizo, cadeneta, anillo mágico, punto enano, punto bajo, aumento, disminución invisible, medio punto alto, punto alto y punto alto doble — cada uno con símbolo internacional, paso a paso interactivo, equivalencia ES/US/UK, truco anti-olvido y casilla *"Ya lo domino"*.
- **Escalera visual de alturas y cadenas de subida** para tejidos planos.
- **Decodificador interactivo de patrones**: escribe una línea como `(2 pb, 1 aum) x 6` o `(2 sc, 1 inc) x 6` y la traduce a español sencillo con secuencia visual de puntos.
- **Calculadora interactiva del círculo mágico (V1–V10)** con la regla de `+6 puntos por vuelta`.
- **Chuleta buscable de abreviaturas** (Español, Latinoamérica, Inglés US e Inglés UK).
- **Técnicas clave y rescate S.O.S.** (FLO/BLO, derecho vs revés, espiral, cambio de color limpio, cierre invisible y diagnóstico de errores comunes).
- **Taller interactivo con 6 amigurumis fáciles paso a paso**:
  1. Manzanita Esfera Kawaii *(Nivel 1)*
  2. Abejita Gordita "Miel" *(Nivel 1)*
  3. Ballenita Bebé "Nube" *(Nivel 2)*
  4. Corazón Esponjoso de Regalo *(Nivel 2)*
  5. Pulpito de Tentáculos Rizados sin costura *(Nivel 2)*
  6. Mini Cactus en Macetita *(Nivel 3)*
- **Contador flotante de vueltas y puntos** sincronizable con cualquier vuelta de los patrones y guardado automáticamente en el navegador (`localStorage`), junto con un **cuaderno personal de notas** y **dedicatoria personalizable**.

---

## Cómo publicarla gratis desde GitHub Pages

Este repositorio ya está 100% preparado con rutas relativas, `.nojekyll` y un flujo automático en `.github/workflows/pages.yml`.

1. Asegúrate de que estos archivos estén en la rama **`main`** (fusionando el Pull Request si aún está abierto).
2. En GitHub, ve a **Settings** → **Pages** (en el menú lateral izquierdo).
3. En **Build and deployment → Source**, elige cualquiera de las dos opciones:
   - **GitHub Actions** *(recomendado — se publicará automáticamente con cada cambio en `main`)*, **o**
   - **Deploy from a branch** → rama `main` y carpeta `/ (root)` → **Save**.
4. Espera ~1 minuto y la página quedará publicada en:
   `https://r4z0rp.github.io/Crochet/`

## Estructura del proyecto

```text
.
├── index.html                    # Página principal y estructura interactiva
├── css/styles.css                # Sistema de diseño editorial y responsivo
├── js/data.js                    # Puntos, diagramas SVG, abreviaturas y 6 amigurumis
├── js/app.js                     # Lógica interactiva, decodificador, contador y progreso
├── assets/images/                # Fotografías de estudio del hero y los 6 amigurumis
├── .nojekyll                     # Desactiva Jekyll para carga instantánea en Pages
└── .github/workflows/pages.yml   # Despliegue automático a GitHub Pages
```
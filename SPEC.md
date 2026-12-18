# Especificación Técnica — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña en la que las personas pueden escribir y enviar una carta a Santa Claus desde su ciudad, recibir de inmediato una postal de respuesta personalizada desde el Polo Norte y consultar las cartas enviadas recientemente. Está diseñada y empaquetada para ejecutarse en producción sobre **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework**: Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`)
- **Lenguaje**: TypeScript (`^5`)
- **UI y Estilos**: React `19.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Entorno de ejecución**: Node.js (`node:22-alpine` en contenedor de producción)
- **IA / LLM**: SDK oficial `@google/genai` conectado a **Google Cloud Vertex AI** mediante ADC / cuenta de servicio (modelo por defecto `gemini-4-hydrogen`), con respaldo local en `src/lib/santa.ts`.
- **Contenedor y Despliegue**: Docker multi-etapa configurado para Google Cloud Run (`0.0.0.0:8080`)
- **Linting**: ESLint (`^10`) con `eslint-config-next`

---

## 3. Funcionalidades

### Formulario de envío (`src/app/page.tsx`)
- Tres campos obligatorios: **"Tu nombre"**, **"Tu ciudad"** y **"Tu carta para Santa"** (con límite de **500 caracteres** y contador en tiempo real `0/500`).
- **Chips de sugerencias rápidas** que permiten insertar frases navideñas predefinidas en el cuerpo de la carta con un clic.
- Validación tanto en cliente como en servidor (`POST /api/carta`) para evitar campos vacíos o cartas mayores a 500 caracteres.
- Estado de carga visual al enviar: *"Los elfos están entregando tu carta..."*.

### Postal de Santa (`src/app/page.tsx`, `src/lib/santa.ts`)
- Al enviarse una carta correctamente, la pestaña **"Postal de Santa"** despliega la respuesta en formato de postal navideña con borde estilo correo aéreo, sello del Polo Norte, nombre y ciudad del destinatario, extracto de la carta original y firma de Santa.
- También incluye selector de **Modo Claro / Modo Oscuro** en la cabecera (con **Modo Oscuro por defecto** y persistencia en `localStorage`):
  - **Modo Oscuro**: muestra una guirnalda superior de luces navideñas de colores con parpadeo suave.
  - **Modo Claro**: muestra un adorno superior de escarcha invernal y esferas navideñas colgantes.
  - **Nieve sutil en ambos modos**: animación ligera en el fondo acelerada por GPU (`translate3d`), con menor densidad en móvil, opacidad sutil para no afectar la legibilidad y respeto a `prefers-reduced-motion`.

### Cartas recientes (`src/app/page.tsx`, `src/app/api/carta/route.ts`)
- La pestaña **"Cartas recientes"** consulta `GET /api/carta` y muestra el listado de cartas enviadas recientemente (remitente, ciudad, fecha y extracto), permitiendo abrir la postal de cualquiera de ellas con el botón **"Ver postal"**.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore              # Exclusiones para la imagen Docker
├── .gcloudignore              # Exclusiones para despliegues en Google Cloud
├── .gitignore                 # Exclusiones de Git (incluye .env*)
├── Dockerfile                 # Build multi-etapa para Cloud Run (puerto 8080)
├── SPEC.md                    # Documentación y especificación del proyecto
├── next.config.ts             # Configuración Next.js (output: "standalone")
├── package.json               # Dependencias y scripts
├── public/
│   └── .gitkeep               # Carpeta de estáticos requerida en el Dockerfile
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts   # Endpoints GET y POST /api/carta
    │   ├── globals.css        # Estilos globales, Tailwind v4 y animación de luces
    │   ├── layout.tsx         # Layout raíz en español (lang="es")
    │   └── page.tsx           # Interfaz principal en dos paneles + modo claro/oscuro
    └── lib/
        └── santa.ts           # Plantillas de respuesta y almacén en memoria
```

---

## 5. Cómo correr en local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno y credenciales ADC** (opcional; si no se configuran o falla la llamada, se usan las plantillas locales como respaldo):
   ```bash
   gcloud auth application-default login
   export GOOGLE_CLOUD_PROJECT="tu-proyecto-gcp"
   export GOOGLE_CLOUD_LOCATION="us-central1"
   export GEMINI_MODEL="gemini-4-hydrogen"
   ```

3. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

3. **Probar build de producción y modo standalone**:
   ```bash
   npm run lint
   npm run build
   HOSTNAME=0.0.0.0 PORT=8080 node .next/standalone/server.js
   ```
   Abrir [http://localhost:8080](http://localhost:8080).

*(Nota: si el paso anterior correspondía al paso 4 al incluir ADC, ambos comandos aplican igual).*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa que escucha en `0.0.0.0:8080`, `.dockerignore` y `.gcloudignore`.

### Opción A: Despliegue directo desde el código fuente

Asegúrate de que la cuenta de servicio de Cloud Run tenga el rol **Vertex AI User** (`roles/aiplatform.user`):

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars "GOOGLE_CLOUD_PROJECT=TU_PROYECTO_ID,GOOGLE_CLOUD_LOCATION=us-central1,GEMINI_MODEL=gemini-4-hydrogen"
```

### Opción B: Construir imagen con Docker y desplegar

```bash
docker build -t gcr.io/TU_PROYECTO_ID/correspondencia-santa:latest .
docker push gcr.io/TU_PROYECTO_ID/correspondencia-santa:latest

gcloud run deploy correspondencia-santa \
  --image gcr.io/TU_PROYECTO_ID/correspondencia-santa:latest \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

---

## 7. Decisiones tomadas

- **Integración con Gemini en Vertex AI vía `@google/genai`**: `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` utiliza el SDK oficial `@google/genai` con `vertexai: true` y autenticación mediante Application Default Credentials (ADC / cuenta de servicio, sin API keys), leyendo proyecto, ubicación y modelo (`gemini-4-hydrogen` por defecto) desde variables de entorno. Incluye `systemInstruction` para que Santa responda gruñón, ingenioso y gracioso, en el mismo idioma de la carta y en máximo 3 párrafos.
- **Respaldo automático con plantillas locales**: Si no hay configuración/credenciales de Vertex AI o la llamada al modelo falla, `generarRespuesta` recurre automáticamente a `PLANTILLAS_SANTA` para no interrumpir la experiencia.
- **Almacenamiento en memoria del servidor**: Las cartas se guardan en un arreglo en memoria anclado a `globalThis.__cartasSanta` (con un tope de 50 registros recientes). Esto evita configurar una base de datos en esta primera versión, aunque los datos se reinician cuando el contenedor escala a cero o se redespliega.
- **Next.js `output: "standalone"`**: Reduce drásticamente el tamaño de la imagen final en Docker al incluir solo las dependencias necesarias para ejecutar `server.js`.
- **Fuentes del sistema en CSS**: Se usan pilas tipográficas del sistema en `src/app/globals.css` en lugar de descargar fuentes externas durante el build, asegurando compilaciones reproducibles y sin dependencias de red en entornos aislados o CI/CD.

---

## 8. Pendientes

- **Persistencia permanente de cartas**: Sustituir el almacén en memoria por una base de datos persistente (como Cloud Firestore, Cloud SQL / PostgreSQL o Redis) para conservar el historial entre reinicios e instancias múltiples de Cloud Run.
- **Pruebas automatizadas**: Añadir pruebas unitarias para `generarRespuesta` y pruebas de integración para `POST` / `GET /api/carta`, además de verificación de UI en navegador.

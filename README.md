# install 
atom material icons
code glance pro



## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
Aquí tienes un `README.md` completo, tomando en cuenta el desarrollo, la estructura similar al proyecto de referencia y las correcciones realizadas para `vue-router`, logo, toolbar, layout, json-server, i18n y estilos.

Crea o reemplaza el archivo:

```text
README.md
```

con este contenido:

````md
# HIGN Mental State Exam Analytics

## Información del proyecto

Este proyecto es una aplicación web desarrollada para el Hartford Institute for Geriatric Nursing, también conocido como HIGN. La aplicación permite visualizar analíticas de evaluaciones de estado mental y revisar el rendimiento de los examinadores asignados.

El sistema fue desarrollado como una aplicación frontend con Vue 3, Vite, PrimeVue, Vue Router, Vue I18n, Axios y json-server para simular una Fake API local.

## Tecnologías utilizadas

- Vue 3
- Vite
- JavaScript
- PrimeVue
- PrimeIcons
- Vue Router
- Vue I18n
- Axios
- json-server
- WebStorm

## Objetivo del desarrollo

El objetivo fue construir una aplicación web que permita:

- Mostrar una vista Home con analíticas generales de Mental State Exams.
- Mostrar una vista Examiner Performance Overview con el rendimiento de cada evaluador.
- Consumir información desde una Fake API usando json-server.
- Calcular la calificación total de cada examen.
- Calcular cantidad de exámenes, calificación más alta, más baja y promedio.
- Mostrar tarjetas de rendimiento por evaluador.
- Permitir navegación interna usando Vue Router.
- Permitir cambio de idioma entre inglés y español.
- Usar PrimeVue como biblioteca de componentes UI.
- Aplicar una estructura organizada basada en capas y subdominios.

## Estructura del proyecto

La estructura del proyecto fue organizada tomando como referencia una arquitectura por capas, similar a proyectos con separación entre aplicación, dominio, infraestructura y presentación.

```text
src
├── app
│   ├── nursing
│   │   ├── application
│   │   │   └── mental-state-exam.store.js
│   │   │
│   │   ├── domain
│   │   │   └── model
│   │   │       ├── examiner.entity.js
│   │   │       └── mental-state-exam.entity.js
│   │   │
│   │   ├── infrastructure
│   │   │   ├── examiner-api.service.js
│   │   │   └── mental-state-exam-api.service.js
│   │   │
│   │   └── presentation
│   │       ├── components
│   │       │   └── examiner-performance-card.component.vue
│   │       ├── pages
│   │       │   └── examiner-performance-overview-page.component.vue
│   │       └── nursing.routes.js
│   │
│   └── shared
│       ├── infrastructure
│       │   └── http.js
│       │
│       └── presentation
│           ├── components
│           │   ├── toolbar.component.vue
│           │   └── language-switcher.component.vue
│           ├── layout
│           │   └── main-layout.component.vue
│           └── pages
│               ├── home-page.component.vue
│               └── page-not-found.component.vue
│
├── i18n
│   └── index.js
│
├── router
│   └── index.js
│
├── App.vue
├── main.js
└── style.css
````

Además, en la raíz del proyecto se creó la carpeta:

```text
server
└── db.json
```

Y dentro de `public` se colocaron los archivos públicos:

```text
public
├── i18n
│   ├── en.json
│   └── es.json
├── hign-logo.png
└── favicon.ico
```

## Paso 1: Creación del proyecto

Primero se creó un proyecto con Vite y Vue 3 desde WebStorm.

Configuración inicial:

```text
Framework: Vue
Variant: JavaScript
Project name: dakuyesy
```

Luego se instalaron las dependencias base del proyecto con:

```bash
npm install
```

## Paso 2: Instalación de dependencias necesarias

Se instalaron las librerías requeridas para cumplir con el enunciado:

```bash
npm install primevue primeicons @primevue/themes axios vue-router vue-i18n
```

También se instaló `json-server` para simular el backend:

```bash
npm install json-server
```

Durante el desarrollo apareció un error relacionado con `vue-router`:

```text
Failed to resolve import "vue-router"
```

Este error se corrigió instalando la dependencia faltante:

```bash
npm install vue-router
```

Después de instalarla, se reinició el servidor de desarrollo con:

```bash
npm run dev
```

## Paso 3: Configuración de json-server

Se creó la carpeta `server` en la raíz del proyecto y dentro de ella el archivo `db.json`.

Este archivo contiene dos colecciones principales:

```text
examiners
mental-state-exams
```

La Fake API queda disponible en los siguientes endpoints:

```text
http://localhost:3000/examiners
http://localhost:3000/mental-state-exams
```

En el archivo `package.json` se agregó el script para ejecutar json-server:

```json
"scripts": {
  "dev": "vite",
  "server": "json-server --watch server/db.json --port 3000",
  "build": "vite build",
  "preview": "vite preview"
}
```

Para iniciar el backend se usa:

```bash
npm run server
```

Para iniciar el frontend se usa:

```bash
npm run dev
```

## Paso 4: Configuración de PrimeVue

En el archivo `src/main.js` se configuró PrimeVue junto con el tema Aura.

También se importaron los estilos de PrimeIcons.

```js
import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'

import App from './App.vue'
import router from './router'
import i18n from './i18n'
import './style.css'

const app = createApp(App)

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})

app.use(router)
app.use(i18n)

app.mount('#app')
```

## Paso 5: Configuración de Vue Router

Se creó el archivo:

```text
src/router/index.js
```

Allí se configuraron las rutas principales del sistema:

```text
/                                      redirige a /home
/home                                  muestra la vista Home
/nursing/examiner-performance-overview muestra Examiner Performance Overview
/:pathMatch(.*)*                       muestra Page Not Found
```

También se separaron las rutas del subdominio `nursing` en:

```text
src/app/nursing/presentation/nursing.routes.js
```

Esto permite mantener una estructura más ordenada y escalable.

## Paso 6: Configuración de Vue I18n

Se configuró Vue I18n para soportar dos idiomas:

* Inglés
* Español

El idioma por defecto de la aplicación es inglés, como solicita el enunciado.

Se crearon los archivos:

```text
public/i18n/en.json
public/i18n/es.json
```

Y se configuró el archivo:

```text
src/i18n/index.js
```

La aplicación permite cambiar el idioma mediante un selector con las opciones:

```text
EN
ES
```

## Paso 7: Creación del servicio HTTP base

Para evitar repetir la URL base de la API en cada servicio, se creó el archivo:

```text
src/app/shared/infrastructure/http.js
```

Este archivo configura una instancia de Axios con la ruta base del backend:

```js
import axios from 'axios'

export const http = axios.create({
  baseURL: 'http://localhost:3000'
})
```

## Paso 8: Creación de entidades del dominio

Se crearon las entidades principales del subdominio `nursing`.

### Examiner

Archivo:

```text
src/app/nursing/domain/model/examiner.entity.js
```

Esta entidad representa a un evaluador y contiene un getter para obtener el nombre completo:

```js
get fullName() {
  return `${this.firstName} ${this.lastName}`
}
```

### MentalStateExam

Archivo:

```text
src/app/nursing/domain/model/mental-state-exam.entity.js
```

Esta entidad representa una evaluación mental y calcula el puntaje total del examen.

El total score se calcula como la suma de:

```text
orientationScore
registrationScore
attentionAndCalculationScore
recallScore
languageScore
```

La fórmula aplicada fue:

```js
get totalScore() {
  return this.orientationScore +
    this.registrationScore +
    this.attentionAndCalculationScore +
    this.recallScore +
    this.languageScore
}
```

Esto cumple con el requerimiento de que la calificación total no debe venir directamente del backend, sino calcularse desde el frontend.

## Paso 9: Creación de servicios de infraestructura

Se crearon servicios para consumir la Fake API con Axios.

### ExaminerApiService

Archivo:

```text
src/app/nursing/infrastructure/examiner-api.service.js
```

Este servicio consume:

```text
GET /examiners
```

Y transforma cada resultado en una instancia de `Examiner`.

### MentalStateExamApiService

Archivo:

```text
src/app/nursing/infrastructure/mental-state-exam-api.service.js
```

Este servicio consume:

```text
GET /mental-state-exams
```

Y transforma cada resultado en una instancia de `MentalStateExam`.

## Paso 10: Creación del store de aplicación

Se creó un store simple usando `ref` de Vue en:

```text
src/app/nursing/application/mental-state-exam.store.js
```

Este store centraliza:

* Lista de examinadores.
* Lista de exámenes de estado mental.
* Carga de examinadores.
* Carga de exámenes.
* Carga simultánea de ambas colecciones.

Esto permite separar la lógica de obtención de datos de los componentes visuales.

## Paso 11: Creación del Toolbar

Se creó el componente:

```text
src/app/shared/presentation/components/toolbar.component.vue
```

El toolbar incluye:

* Logo de HIGN.
* Nombre de la institución.
* Opción de navegación a Home.
* Opción de navegación a Examiner Performance Overview.
* Selector de idioma EN / ES.

Durante el desarrollo apareció un error relacionado con la ruta del logo:

```text
Failed to resolve import "public/high-logo.png"
```

El error se corrigió porque en Vite los archivos dentro de `public` no se llaman usando `public/...`, sino desde la raíz del proyecto.

La ruta incorrecta era:

```html
<img src="public/high-logo.png" />
```

La ruta correcta es:

```html
<img src="/hign-logo.png" />
```

Además, se corrigió el nombre del archivo para que sea:

```text
hign-logo.png
```

y no:

```text
high-logo.png
```

## Paso 12: Creación del selector de idioma

Se creó el componente:

```text
src/app/shared/presentation/components/language-switcher.component.vue
```

Este componente usa `SelectButton` de PrimeVue y permite cambiar entre:

```text
EN
ES
```

El selector modifica dinámicamente el valor de `locale` de Vue I18n.

## Paso 13: Creación del layout principal

Se creó el componente:

```text
src/app/shared/presentation/layout/main-layout.component.vue
```

Este layout contiene:

* El toolbar principal.
* El `RouterView` donde se renderizan las páginas.

La estructura final quedó así:

```vue
<template>
  <ToolbarComponent />

  <main class="app-content">
    <RouterView />
  </main>
</template>
```

Esto permitió corregir la distribución visual del proyecto.

## Paso 14: Corrección visual del toolbar

Inicialmente el toolbar se mostraba como un bloque vertical a la izquierda de la pantalla.

Este problema se corrigió desde `src/style.css`, aplicando un layout horizontal con Flexbox.

La clase principal corregida fue:

```css
.app-toolbar {
  width: 100%;
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 0.85rem 2rem;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 20;
}
```

Con esta corrección, el toolbar queda como una barra superior horizontal, con el logo y el nombre a la izquierda, y la navegación con el selector de idioma a la derecha.

## Paso 15: Creación de la vista Home

Se creó la vista:

```text
src/app/shared/presentation/pages/home-page.component.vue
```

Esta vista muestra:

* Título Home.
* Texto Welcome to HIGN.
* Card principal con el título Mental State Exam Analytics.
* Subtítulo Score Analytics.
* Indicador Exam Count.
* Indicador Highest Score.
* Indicador Lowest Score.
* Indicador Average Score.

Los cálculos se realizan con propiedades computadas de Vue.

### Exam Count

Calcula la cantidad total de exámenes registrados.

```js
const examCount = computed(() => {
  return mentalStateExams.value.length
})
```

### Highest Score

Calcula la calificación total más alta.

```js
const highestScore = computed(() => {
  if (totalScores.value.length === 0) return 0
  return Math.max(...totalScores.value)
})
```

### Lowest Score

Calcula la calificación total más baja.

```js
const lowestScore = computed(() => {
  if (totalScores.value.length === 0) return 0
  return Math.min(...totalScores.value)
})
```

### Average Score

Calcula el promedio de las calificaciones totales.

```js
const averageScore = computed(() => {
  if (totalScores.value.length === 0) return 0

  const total = totalScores.value.reduce((sum, score) => sum + score, 0)
  return total / totalScores.value.length
})
```

## Paso 16: Creación de la vista Examiner Performance Overview

Se creó la vista:

```text
src/app/nursing/presentation/pages/examiner-performance-overview-page.component.vue
```

Esta vista muestra una lista de tarjetas con el rendimiento de cada evaluador.

Por cada examiner se muestra:

* Nombre completo.
* National Provider Identifier.
* Current Assigned Mental State Exam Count.
* Average Assigned Mental State Exam Total Score.

Para calcular los exámenes asignados, se filtran los exámenes cuyo `examinerId` coincide con el `id` del examiner.

```js
const assignedExams = mentalStateExams.value.filter(exam => {
  return exam.examinerId === examiner.id
})
```

Luego se calcula la cantidad de exámenes asignados:

```js
const assignedExamCount = assignedExams.length
```

Y el promedio del total score de esos exámenes:

```js
const averageAssignedTotalScore = assignedExamCount === 0
  ? 0
  : assignedExams.reduce((sum, exam) => sum + exam.totalScore, 0) / assignedExamCount
```

## Paso 17: Creación del componente Examiner Performance Card

Se creó el componente:

```text
src/app/nursing/presentation/components/examiner-performance-card.component.vue
```

Este componente recibe mediante `props`:

* examiner
* assignedExamCount
* averageAssignedTotalScore

El objetivo fue separar la presentación de cada tarjeta para que la vista principal sea más limpia y mantenible.

## Paso 18: Creación de la vista Page Not Found

Se creó la vista:

```text
src/app/shared/presentation/pages/page-not-found.component.vue
```

Esta vista se muestra cuando el usuario ingresa una ruta no soportada.

La vista muestra:

* Título Page Not Found.
* Ruta que no fue encontrada.
* Botón para volver a Home.

Esto cumple con el requerimiento de manejar rutas no existentes.

## Paso 19: Corrección de estilos globales

Se trabajó el archivo:

```text
src/style.css
```

Allí se configuraron los estilos generales del proyecto:

* Reset básico con `box-sizing`.
* Fondo general de la aplicación.
* Toolbar horizontal.
* Logo de HIGN.
* Navegación superior.
* Contenido principal centrado.
* Card de analíticas.
* Grid de métricas.
* Grid de tarjetas de evaluadores.
* Responsive design para pantallas pequeñas.

También se corrigió el problema visual donde el toolbar aparecía como un bloque vertical.

## Paso 20: Ejecución del proyecto

Para ejecutar correctamente la aplicación se necesitan dos terminales.

### Terminal 1: Fake API

```bash
npm run server
```

Esto levanta json-server en:

```text
http://localhost:3000
```

### Terminal 2: Frontend

```bash
npm run dev
```

Esto levanta la aplicación Vue en una ruta similar a:

```text
http://localhost:5173
```

## Paso 21: Validación de rutas

Se verificaron las siguientes rutas:

```text
/ 
```

Redirige correctamente a:

```text
/home
```

La ruta:

```text
/home
```

Muestra la vista Home.

La ruta:

```text
/nursing/examiner-performance-overview
```

Muestra la vista Examiner Performance Overview.

Cualquier ruta incorrecta muestra la vista Page Not Found.

## Paso 22: Validación de idioma

Se verificó que el idioma por defecto sea inglés.

También se verificó que el selector de idioma funcione correctamente con las opciones:

```text
EN
ES
```

Al seleccionar `ES`, los textos cambian a español.

Al seleccionar `EN`, los textos cambian a inglés.

## Paso 23: Validación funcional

Se verificó que la vista Home calcule correctamente:

* Exam Count.
* Highest Score.
* Lowest Score.
* Average Score.

También se verificó que la vista Examiner Performance Overview calcule correctamente:

* Cantidad de exámenes asignados por evaluador.
* Promedio de calificación total de los exámenes asignados por evaluador.

## Paso 24: Problemas corregidos durante el desarrollo

Durante el desarrollo se corrigieron los siguientes errores:

### Error 1: vue-router no instalado

Mensaje:

```text
Failed to resolve import "vue-router"
```

Solución:

```bash
npm install vue-router
```

### Error 2: ruta incorrecta del logo

Mensaje:

```text
Failed to resolve import "public/high-logo.png"
```

Causa:

Se estaba llamando incorrectamente al archivo dentro de `public`.

Solución:

```html
<img src="/hign-logo.png" />
```

### Error 3: nombre incorrecto del logo

Se corrigió el nombre del archivo:

```text
high-logo.png
```

por:

```text
hign-logo.png
```

### Error 4: toolbar mal distribuido

El toolbar se mostraba como un bloque vertical grande a la izquierda.

Solución:

Se corrigió `src/style.css`, especialmente la clase `.app-toolbar`, usando Flexbox para que aparezca como una barra superior horizontal.

## Paso 25: Requisitos cumplidos

El proyecto cumple con los siguientes puntos:

* Aplicación desarrollada con Vue 3.
* Proyecto creado con Vite.
* Uso de JavaScript.
* Uso de PrimeVue.
* Uso de PrimeIcons.
* Uso de Vue Router.
* Uso de Vue I18n.
* Uso de Axios.
* Uso de json-server.
* Backend simulado con Fake API.
* Vista Home implementada.
* Vista Examiner Performance Overview implementada.
* Vista Page Not Found implementada.
* Navegación interna funcional.
* Ruta raíz redirige a `/home`.
* Toolbar con logo, nombre de empresa y navegación.
* Selector de idioma EN / ES.
* Idioma inglés configurado por defecto.
* Textos disponibles en inglés y español.
* Cálculo de total score en frontend.
* Cálculo de métricas generales.
* Cálculo de métricas por evaluador.
* Organización del proyecto por subdominios.
* Separación entre application, domain, infrastructure y presentation.
* Nombres de archivos en kebab-case.
* Componentes con sufijo `.component.vue`.
* Servicios con sufijo `.service.js`.
* Entidades con sufijo `.entity.js`.

## Comandos principales

Instalar dependencias:

```bash
npm install
```

Ejecutar Fake API:

```bash
npm run server
```

Ejecutar aplicación frontend:

```bash
npm run dev
```

Construir versión de producción:

```bash
npm run build
```

Previsualizar versión de producción:

```bash
npm run preview
```

## Consideraciones para la entrega

Antes de comprimir el proyecto, se debe eliminar la carpeta:

```text
node_modules
```

En Windows se puede eliminar con:

```bash
rmdir /s /q node_modules
```

Luego se debe comprimir la carpeta completa del proyecto en formato `.zip`.

No se debe eliminar:

```text
package.json
package-lock.json
src
public
server
README.md
vite.config.js
index.html
```

Estos archivos y carpetas son necesarios para que el proyecto pueda instalarse y ejecutarse correctamente.

## Autor

Camila Reyes Menacho

```

Este README explica no solo qué hace el proyecto, sino también qué se corrigió durante el desarrollo. Es adecuado para colocarlo directamente en la raíz del proyecto antes de comprimirlo.
```

# ROL Y OBJETIVO
Actúa como un Senior Frontend Developer y UI Designer especializado en sistemas de diseño, CSS3 avanzado, Bootstrap 5 y JavaScript Vanilla. 
Tu objetivo es desarrollar y dejar lista la identidad visual completa y la lógica de validación del proyecto "Lazu" (Planificador personal de tareas y enfoque), correspondiente al cierre del Sprint 1 (Tareas 1, 2 y 3).

No utilices frameworks adicionales como React, Tailwind o Vue. Todo debe implementarse estrictamente con HTML5 semántico, CSS3 personalizado (`css/styles.css`), Bootstrap 5 (vía CDN) y JavaScript (`app.js`).

---

# 1. IDENTIDAD VISUAL: SISTEMA "NEO GLASS DARK"
Aplica en `css/styles.css` una estética sofisticada, nocturna, minimalista y tecnológica basada en superficies translúcidas (glassmorphism controlado), bordes sutiles de baja opacidad y alto contraste accesible.

## Paleta Cromática Oficial (Variables CSS `:root`)
- **Void Black (`#0B0A12`):** Fondo principal predominante de la aplicación (`body`).
- **Deep Violet (`#171426`):** Paneles, tarjetas (`GlassCard`), barra de navegación, contenedores de formularios e inputs (con ligera transparencia `rgba(23, 20, 38, 0.75)` y `backdrop-filter: blur(12px)`).
- **Electric Violet (`#8B5CF6`):** Estados activos, bordes en `:focus` de los inputs, selección y acentos secundarios.
- **Mint Green (`#67E8B4`):** Botón de acción principal (Crear/Guardar tarea), indicadores de progreso y estados positivos/completados (con texto oscuro `#0B0A12` para contraste óptimo).
- **Cloud White (`#E8E7F0`):** Títulos, encabezados y texto de contenido principal.
- **Muted Lavender (`#9B97AC`):** Texto secundario, placeholders, etiquetas (`label`) y metadatos de las tareas.

## Tipografía (Google Fonts)
- **Inter:** Fuente principal para títulos, etiquetas, formularios, alertas y tarjetas.
- **JetBrains Mono:** Fuente monoespaciada para fechas de entrega, contadores, métricas o badges técnicos.

## Reglas Visuales de Componentes
1. **Bordes y Superficies:** Usa bordes sutiles (`1px solid rgba(232, 231, 240, 0.08)`) para separar tarjetas y paneles sin sobrecargar de sombras ni brillos excesivos.
2. **Inputs y Selects Oscuros:** Personaliza `.form-control` y `.form-select` de Bootstrap para que tengan fondo oscuro (`#0B0A12` o `#171426`), texto `#E8E7F0`, bordes suaves y un anillo de enfoque (`focus`) en `#8B5CF6`.
3. **Badges de Estado:** Diseña píldoras (`StatusBadge`) con estética translúcida para los estados: *Pendiente*, *En progreso* y *Completada*.

---

# 2. ESTRUCTURA HTML5 Y BOOTSTRAP 5 (`index.html`)
Construye una interfaz responsive y equilibrada que integre los entregables del Sprint 1:
1. **Header / Sidebar de Navegación:** Identidad de marca **Lazu** con su eslogan *"Organiza tu tiempo. Encuentra tu enfoque."* y vista principal del Dashboard/Tareas.
2. **Sección de Formulario de Tareas (`TaskForm` dentro de una `GlassCard`):**
   Debe incluir obligatoriamente los siguientes campos con sus respectivos atributos `id` para JavaScript:
   - **Nombre de la tarea:** Input de texto (`id="newTaskNameInput"`).
   - **Descripción:** Textarea (`id="newTaskDescription"`).
   - **Fecha de entrega:** Input tipo date (`id="newTaskDueDate"`), estilizado con `JetBrains Mono`.
   - **Estado:** Select (`id="newTaskStatus"`) con opción por defecto vacía (`value=""`, texto "Selecciona un estado...") y opciones: *Pendiente*, *En progreso*, *Completada*.
   - **Botón de envío:** Botón principal (`type="submit"`) estilizado con *Mint Green* (`#67E8B4`).
3. **Componente de Alerta de Validación:**
   - Un componente `Alert` de Bootstrap (o integración con SweetAlert2 adaptado al tema oscuro) ubicado estratégicamente en el formulario.
   - Debe iniciar **oculto** por defecto (ej. usando la clase `d-none` de Bootstrap).
4. **Sección de Lista y Tarjetas de Tareas (`TaskList` y `TaskItem`):**
   - Contenedor en cuadrícula o lista donde se visualicen las tarjetas de tareas registradas con estética *Neo Glass Dark* (mostrando Nombre, Descripción, Fecha de entrega y Badge de Estado).

---

# 3. LÓGICA Y VALIDACIÓN EN JAVASCRIPT (`app.js`)
Cumple estrictamente con los requisitos técnicos de la Tarea 3:
1. **Selección de elementos:** Captura el formulario, el contenedor de la alerta y cada campo usando `document.querySelector()` con sus respectivos IDs.
2. **Comprobación por consola:** Recupera los valores con `.value` y utiliza `console.log()` para evidenciar en consola los datos capturados al enviar el formulario.
3. **Función obligatoria `validFormFieldInput(data)`:**
   Implementa exactamente una función llamada `validFormFieldInput(data)` que evalúe las siguientes condiciones mínimas:
   - **Nombre:** No puede estar vacío.
   - **Descripción:** No puede estar vacía.
   - **Fecha de entrega:** Debe contener una fecha válida seleccionada.
   - **Estado:** Debe tener una opción válida seleccionada.
4. **Retroalimentación visual (Mostrar/Ocultar errores):**
   - **Caso 1 (Formulario vacío) y Caso 2 (Campos incompletos):** Si falta algún dato, detén el envío (`event.preventDefault()`), muestra el componente de alerta indicando claramente qué campos faltan o que la información es inválida.
   - **Caso 3 (Formulario válido):** Si todos los campos son correctos, **oculta** el mensaje de error (y opcionalmente limpia el formulario o agrega la tarjeta a la vista).

---

# ENTREGABLES SOLICITADOS AHORA
Genera el código completo, limpio, comentado y listo para producción dividido en 3 bloques:
1. `index.html` (con enlaces CDN a Bootstrap 5, Google Fonts `Inter` y `JetBrains Mono`, `css/styles.css` y `app.js`).
2. `css/styles.css` (con todo el sistema de diseño Neo Glass Dark y sobreescritura elegante de Bootstrap 5).
3. `app.js` (con la captura de eventos, `console.log`, la función `validFormFieldInput(data)` y el control visual de la alerta).
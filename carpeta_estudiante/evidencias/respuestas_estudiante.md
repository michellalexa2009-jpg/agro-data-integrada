# Respuestas del estudiante

## 1. ¿Que funcion cumple cada libreria usada?

PapaParse: Librería para parsear y procesar archivos CSV, convirtiéndolos en arrays de objetos JavaScript para facilitar su manipulación y validación.

Chart.js: Librería para crear gráficos interactivos (barras, líneas, pie) que permiten visualizar datos de forma clara y facilitar el análisis de información.

SweetAlert2: Librería para mostrar alertas y diálogos personalizados con mejor interfaz que los alerts nativos de JavaScript, mejorando la experiencia del usuario.

Font Awesome: Librería de iconos vectoriales que proporciona miles de iconos profesionales para enriquecer la interfaz visual de la aplicación.

jsPDF: Librería para generar archivos PDF desde JavaScript, permitiendo crear reportes descargables con formato profesional.

## 2. ¿Que diferencia hay entre CSV y JSON?

Respuesta: CSV (Comma-Separated Values) es un formato de texto plano donde los datos se organizan en filas y columnas separadas por comas, siendo compacto pero sin estructura jerárquica. JSON (JavaScript Object Notation) es un formato estructurado basado en objetos y arrays que permite representar datos complejos con anidamiento, siendo más flexible pero con mayor tamaño de archivo. CSV es ideal para datos tabulares simples, mientras que JSON es mejor para estructuras complejas y datos jerárquicos.

## 3. ¿Que significa integridad de informacion?

Respuesta: Integridad de información es la garantía de que los datos son precisos, completos, consistentes y confiables a lo largo de su ciclo de vida. Implica que los datos no han sido alterados, perdidos o corrompidos de forma no autorizada, y que se mantienen las relaciones lógicas entre diferentes conjuntos de datos. Es fundamental para la toma de decisiones correctas basadas en información verificada.

## 4. Menciona tres errores encontrados en los datos

1. Cantidades negativas (ej: café con -5 kilos, vacunas con -3 unidades) - datos inválidos que no representan realidad
2. Campos faltantes (ej: cantidad vacía en yuca, responsable vacío en huevos, producto sin nombre) - datos incompletos
3. Tipos de datos incorrectos (ej: "abc" como cantidad, "cinco" como número en JSON) - inconsistencia de tipos

## 5. ¿Que validacion agregaste en JavaScript y por que?

Respuesta: Se agregaron validaciones en validators.js para detectar: cantidades negativas, valores en cero, unidades incoherentes con el producto, registros duplicados, tipos de datos incorrectos y estados no válidos. Estas validaciones son importantes porque previenen que datos erróneos se procesen, aseguran la consistencia de la información, evitan análisis basados en datos defectuosos, y facilitan identificar problemas en la entrada de datos antes de que causen daños mayores.

## 6. ¿Por que no es recomendable guardar datos sin revisarlos?

Respuesta: Guardar datos sin revisarlos es arriesgado porque permite que errores, inconsistencias e información defectuosa se propaguen a través de todo el sistema. Esto puede resultar en decisiones incorrectas basadas en datos falsos, pérdida de confiabilidad del sistema, dificultad para detectar problemas más adelante, y mayor costo de corrección. Es mejor validar antes de guardar que corregir errores después de que se hayan replicado.

## 7. ¿Como ayuda la organizacion de carpetas a mantener un proyecto?

Respuesta: Una estructura de carpetas ordenada mejora la mantenibilidad del proyecto al separar diferentes tipos de archivos por su función (datos en /data, estilos en /css, scripts en /js, documentación en /evidencias). Esto facilita localizar archivos rápidamente, evita conflictos de nombres, permite que múltiples desarrolladores trabajen sin confusiones, simplifica la escalabilidad del proyecto, y mejora la legibilidad del código. Una estructura clara es especialmente importante en proyectos que crecen en complejidad.


Como una conclusión general personal, verificar la integridad general de nuestro proyecto evita que tengamos problemas grandes después.
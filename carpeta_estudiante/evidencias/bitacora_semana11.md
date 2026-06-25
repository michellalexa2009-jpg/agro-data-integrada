# Bitacora Semana 11 - Manejo de archivos y datos simples

## Nombre del estudiante

Escribe tu nombre aqui.

## 1. Preparacion del entorno

| Accion | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abri la carpeta en VS Code |  |  |
| Ejecute `node -v` y `npm -v` |  |  |
| Ejecute `npm install` |  |  |
| Ejecute `npm run setup:libs` |  |  |
| Ejecute `npm run start` |  |  |

## 2. Revision de librerias

| Libreria | ¿Cargo correctamente? | Evidencia o error encontrado |
|---|---|---|
| PapaParse | Si  | Estado de librerias  |
| Chart.js | Si  | Estado de librerias |
| SweetAlert2 | Si  | Estado de librerias  |
| Font Awesome | Si  | Estado de librerias |
| jsPDF | Si  | Estado de librerias |

## 3. Revision del archivo CSV

Archivo revisado: `data/produccion_base.csv`

| Registro | Problema encontrado | Tipo de problema | Correccion propuesta |
|---|---|---|---|
| 3 (2026-05-13, cafe) | Cantidad negativa: -5 | Dato invalido (valor negativo) | Cambiar a valor positivo o eliminar registro |
| 4 (2026-05-14, yuca) | Campo cantidad vacio | Dato faltante | Agregar cantidad o eliminar registro |
| 5 (2026-05-15, leche) | Cantidad con valor "abc" | Tipo de dato incorrecto (texto en lugar de numero) | Cambiar a numero valido |
| 6 (2026-05-15, leche) | Unidad incorrecta: "kilos" en lugar de "litros" | Inconsistencia de datos | Cambiar unidad a "litros" para consistencia |
| 7-8 (2026-05-16, huevos) | Responsable vacio y registros duplicados | Dato faltante y duplicacion | Llenar responsable y eliminar duplicado |
| 9 (2026-05-17, maiz) | Cantidad sospechosamente alta: 99999 | Valor fuera de rango logico | Verificar y corregir valor real |

## 4. Revision del archivo JSON

Archivo revisado: `data/inventario_base.json`

| Item | Problema encontrado | Tipo de problema | Correccion propuesta |
|---|---|---|---|
| ID 2 (Vacunas) | Cantidad negativa: -3 | Dato invalido (valor negativo) | Cambiar a valor positivo o ajustar estado |
| ID 4 (sin nombre) | Campo "producto" vacio | Dato faltante | Agregar nombre del producto |
| ID 4 (sin nombre) | Cantidad como texto: "cinco" | Tipo de dato incorrecto (string en lugar de numero) | Cambiar a numero: 5 |

## 5. Modificaciones realizadas en codigo

| Archivo | TODO o seccion modificada | Cambio realizado | Resultado obtenido |
|---|---|---|---|
| js/validators.js | TODO-ESTUDIANTE-01 | Implementó detección de cantidades negativas en producción | Agrega issue 'Cantidad negativa' |
| js/validators.js | TODO-ESTUDIANTE-02 | Implementó detección de cantidades en cero | Agrega warning 'Produccion en cero' |
| js/validators.js | TODO-ESTUDIANTE-03 | Implementó validación de unidades coherentes por producto | Verifica unidades permitidas en allowedUnitsByProduct |
| js/validators.js | TODO-ESTUDIANTE-04 | Implementó detección de registros duplicados | Compara fecha, producto y responsable para evitar duplicados |
| js/validators.js | TODO-ESTUDIANTE-05 | Implementó validación de cantidad en inventario | Valida existencia, tipo numerico y rechaza negativos |
| js/validators.js | TODO-ESTUDIANTE-06 | Implementó validación de estados válidos | Verifica que estado esté en lista: disponible, bajo, agotado, revisar, pendiente |

## 6. Conclusiones

El manejo correcto de archivos y la integridad de datos son fundamentales en cualquier sistema de información, no necesariamente solo agrícolas. A través de esta práctica, se evidenció cómo errores simples en la captura de datos (valores negativos, campos vacíos, tipos de datos incorrectos) pueden comprometer la confiabilidad de todo un sistema, ya que pueden producir fácilmente errores lógicos. La validación de datos durante la importación y el procesamiento es esencial para prevenir decisiones basadas en información defectuosa. Implementar controles de integridad, como verificar rangos válidos, tipos de datos y consistencia entre archivos, garantiza que los registros sean precisos y útiles. El uso de validadores específicos en el código permite detectar y reportar problemas de forma automática, facilitando la corrección temprana de errores. Una base de datos íntegra es la base para análisis confiables y reportes acertados, lo que permite a los agricultores tomar decisiones informadas sobre sus operaciones.

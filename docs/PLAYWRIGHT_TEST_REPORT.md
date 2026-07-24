# Reporte de Ejecución de Pruebas E2E - Playwright

**Fecha de ejecución:** 2026-07-24  
**Entorno de pruebas:** Local (`http://localhost:5173`)  
**Herramienta:** Playwright v1.61.1  
**Servidor web:** Vite / SvelteKit (`bun run dev`)

---

## Resumen Ejecutivo

| Métrica | Resultado |
| :--- | :--- |
| **Total de pruebas** | 13 |
| **Pasadas** | 13 |
| **Falladas** | 0 |
| **Omitidas** | 0 |
| **Tiempo de ejecución** | ~29.4s |
| **Tasa de éxito** | 100% |

---

## Detalle de Resultados por Proyecto

### 1. Proyecto: Desktop (11 Pruebas)

| # | Caso de Prueba / Descripción | Estado |
| - | :--- | :-: |
| 1 | Navegación a `/cartas` y verificación de ocultamiento del indicador de carga | PASÓ |
| 2 | Verificación de grilla con al menos 1 carta visible (imagen, nombre e ID) | PASÓ |
| 3 | Búsqueda por texto libre ("Pikachu") y filtrado correcto de resultados | PASÓ |
| 4 | Búsqueda avanzada por filtro de tipo ("Agua") | PASÓ |
| 5 | Búsqueda avanzada por filtro de set ("swsh1") | PASÓ |
| 6 | Búsqueda avanzada por filtro de rareza ("Rare") | PASÓ |
| 7 | Ordenamiento por nombre (alternado ascendente y descendente) | PASÓ |
| 8 | Interacción de click en carta y apertura de modal con metadatos completos | PASÓ |
| 9 | Cierre de modal mediante el botón de cierre (X) | PASÓ |
| 10 | Cierre de modal mediante click en el backdrop/fondo | PASÓ |
| 11 | Funcionalidad de paginación/infinita ("Cargar más") sin cartas duplicadas | PASÓ |

---

### 2. Proyecto: Mobile (2 Pruebas)

| # | Caso de Prueba / Descripción | Estado |
| - | :--- | :-: |
| 12 | Renderizado de grilla en disposición vertical responsive con elementos legibles | PASÓ |
| 13 | Apertura de modal y correcta visualización de metadatos en dispositivos móviles | PASÓ |

---

## Conclusión

El suite de pruebas E2E automatizadas para la aplicación de visualización y filtrado de cartas TCG se ejecutó de manera exitosa. Todas las funcionalidades críticas del flujo de usuario (navegación, filtros avanzados, búsquedas, ordenamiento, modales de detalles y respuesta responsive en mobile) han sido verificadas correctamente.

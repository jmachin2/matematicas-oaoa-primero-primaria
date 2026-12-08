# Auditoría OAOA · Páginas 40–51 frente a página 22
Fecha de intervención: 8 de diciembre de 2026.

## Referencia y alcance
- Referencia principal: `pagina-22/index.html#step8`, especialmente las cinco modalidades de imprimibles, vista previa A4, regeneración y descarga PDF.
- Referencia de navegación: `pagina-39/index.html`, última ficha del bloque anterior.
- Fuente matemática: PDF original *LIBRO OAOA bien paginado 1ºPRIMARIA.pdf*, páginas impresas 40–51.
- Alcance de los cambios: únicamente páginas 40–51, sus recursos compartidos, editor de imprimibles y esta auditoría. Páginas 1–39 no modificadas.

## Comparativa y correcciones

| Dimensión | Página 22 | Situación anterior 40–51 | Corrección aplicada | Comprobación |
|---|---|---|---|---|
| Ocho pestañas | Secuencia de 8 actividades con paso 7 y 8 | Plantilla genérica y posteriormente adaptación parcial | Conservadas las 8 pestañas clásicas con actividades por página | Comprobación de estructura |
| Regletas | Arrastre/clic, comparación con total, guardar parejas | Botones simples y suma indiscriminada | Mesa táctil, regleta total, bandeja, arrastrar, comparar, guardar parejas y cambiar objetivo | Código y eventos revisados |
| Colores | Regleta 2 roja, 4 rosa | Existían inconsistencias históricas | 2 rojo, 4 rosa y longitud proporcional | Tablas de colores revisadas |
| Ayuda docente | Guía por objetivo y estrategia | En parte omitida | Botón recuperado con objetivo, secuencia, evaluación y apoyo | Comprobación de estructura |
| Sonido | Activa/desactiva | Diferencias | Control de sonido y actividad de cálculo mental de P44 | Revisado en código |
| Imprimibles | Ampliación, refuerzo, tarea, TEA, pictogramas | Solo impresión simplificada | Cinco modalidades con vista previa Canvas A4, versiones y descarga PDF | 12 × 5 pruebas de generación; todas ejecutadas |
| Nueva versión | Cambia ejercicios | Cambiaba poco o solo la cabecera | Rotación de cantidades y sacos, según la página y modalidad | 60 comparaciones de cuerpo: 60 cambios |
| Editor | Editor de A4 integrado por enlace | P40–51 conducían por error a P22 | Ampliado el editor existente a páginas 40–51 y validadas sus selecciones | Doce configuraciones |
| Libro original | Imagen de la página en el paso 7 (cuando el recurso existe) | Iframe general | Enlace a PDF original y navegación/anotación separadas; **no** se publica una copia nueva de las páginas escaneadas | Requiere comprobación visual |
| Botones | Carga y feedback | Fallos de `forEach` y de datos ausentes | Errores de inicialización y consulta múltiple corregidos | 12/12 inicializaciones simuladas y controles clave |
| P41, P43, P45 | Representaciones concretas | Diagramas y árboles demasiado genéricos | Diagramas incompletos, árbol sucesivo y sumas en árbol | Comparación con el PDF |
| Página 44 | Cálculo mental y dinero | Sacos no siempre iguales al libro | Cuatro sacos P41 y ocho sacos P44 ajustados al material | Comparación visual del material |

## Matriz matemática
- P40: ejercicio 74 (parejas de 8, 9 y 10) y 75 (ladrillos).
- P41: 76 (cuatro sacos con monedas y billetes) y 77 (cuatro diagramas).
- P42: 78 (seis sumas) y 79 (estuche con 10 lápices; se cogen 7).
- P43: 80 (igual o menor que 10) y 81 (descomposición sucesiva).
- P44: 82 (escucha de sumas) y 83 (ocho sacos).
- P45: 84 (ocho árboles de suma), 85–86 (orden ascendente y descendente).
- P46–49: nivel 1, nivel 2 y nivel 3 de descomposición hasta 10.
- P50–51: familias relacionadas de suma y resta.

## Evidencia técnica obtenida
- Los doce `pagina-NN/index.html` contienen los enlaces al CSS y a tres módulos JavaScript, en orden.
- Evaluación de JavaScript sin errores de sintaxis en los módulos nuevos.
- Simulación de carga y ejecución de controles clave: **12/12**.
- Generación de las cinco modalidades de hojas A4: **12/12 fichas y 60/60 modalidades**.
- La regeneración modifica el cuerpo del ejercicio: **60/60 comparaciones**.
- El editor genera configuración matemática para las doce páginas sin datos negativos o no enteros.
- Se ha añadido `auditoria-40-51/` como prueba de carga real para un navegador de la misma web.

## Limitaciones verificables y pendientes
1. El enlace de Google Drive al PDF original puede requerir escoger la página manualmente. El visor no se ha validado en todas las PDI; no debe afirmarse que abre automáticamente una página específica.
2. La ejecución en un entorno JavaScript simulado comprueba errores de código, pero no sustituye pruebas de pantalla táctil, visualización del PDF, reproducción de sonido o descarga real en Chrome.
3. No se han subido nuevas imágenes de páginas completas del libro al repositorio público. La vista del original sigue enlazada al material fuente, respetando la necesidad de confirmar su derecho de difusión.
4. La modalidad pictogramas utiliza símbolos funcionales propios, no un banco específico ARASAAC validado.
5. La auditoría web se debe ejecutar desde el navegador que utilizará el profesorado: `auditoria-40-51/`. La página presenta los resultados, pero no genera ninguna certificación automática de accesibilidad.

## Criterio de aceptación
Para dar el bloque por cerrado, comprobar en pantalla digital táctil:
- P40, P44, P50 y P51: paso 1, selección/arrastre, guardar pareja y responder.
- Paso 8: cinco tipos, ampliación/refuerzo/tarea/TEA/pictogramas, cambio real de contenido y descarga PDF legible de una página A4.
- Paso 7: navegar por el PDF con el modo **Navegar** y, alternativamente, activar el lápiz sin perder la capacidad de volver al visor.
- Navegación desde `fichas/` y retorno al menú.

## Actualización final · Visor individual y comprobación con Chrome real (8/12/2026)

- Se ha sustituido por completo el iframe de Drive del paso 7 en páginas 40–51. Cada página muestra `assets/paginas-originales/pagina-N.webp` y enlaza su `pagina-N.pdf`, ambos individuales y correspondientes al número N.
- Los 12 PDF individuales fueron extraídos del PDF original de 208 páginas; cada uno tiene exactamente **1 página A4**. Se publicaron también las 12 imágenes WebP originales (24 recursos comprobados).
- Se repararon la comprobación de la pestaña Problema, los controles para respuestas correctas e incorrectas, los botones de reinicio y la comprobación de clasificación de sumas de la página 43.
- Se ejecutó GitHub Actions en un navegador Chrome real con Selenium. Ejecución: https://github.com/jmachin2/matematicas-oaoa-primero-primaria/actions/runs/48179662489 . **Resultado: completada satisfactoriamente, 12/12 páginas.**
- La auditoría Chrome incluyó ocho pasos, selección y guardado de regletas, cálculo y clasificación, solución correcta de Problema, reinicio, carga de la imagen individual, enlace a su PDF específico y las cinco modalidades de imprimibles.
- El paso 7 ya no depende de la navegación dentro del PDF de 208 páginas de Drive. La página de auditoría `auditoria-40-51/` se actualizó para verificar la imagen y el PDF individuales.

**Límite:** las pruebas de Chrome se han ejecutado en el sitio servido localmente desde la versión vigente del repositorio. La prueba táctil física en la PDI del centro y la propagación de la caché de GitHub Pages no forman parte de estas comprobaciones automáticas.

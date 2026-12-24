# NutriLog

Diario personal de alimentación, peso y actividad que se instala en el móvil desde el navegador, funciona sin conexión y guarda los datos en el propio dispositivo. Sin cuentas, anuncios ni analítica.

**Abrir la aplicación: <https://teodiaz.github.io/nutrilog-web/>**

## Capturas

| Inicio                                                                                                   | Diario                                                                                            | Progreso                                                                                     |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| <img src="capturas/inicio.png" width="240" alt="Inicio: calorías disponibles, macros y comidas del día"> | <img src="capturas/diario.png" width="240" alt="Diario: alimentos del desayuno con sus calorías"> | <img src="capturas/progreso.png" width="240" alt="Progreso: gráfico de calorías de 30 días"> |

| Plan semanal                                                                                  | Receta                                                                               | Tema oscuro                                                                 |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| <img src="capturas/plan.png" width="240" alt="Plan semanal: comidas planificadas del jueves"> | <img src="capturas/receta.png" width="240" alt="Receta: ingredientes y elaboración"> | <img src="capturas/oscuro.png" width="240" alt="Inicio con el tema oscuro"> |

Los datos que aparecen son inventados.

## Qué hace

- **Registrar comidas**: buscador de productos, escáner de códigos de barras, texto libre («200 g de pollo y una manzana»), comidas habituales y calorías rápidas.
- **Leer etiquetas**: reconoce la tabla nutricional de una foto en el propio móvil. Siempre se revisa antes de guardar.
- **Seguir los objetivos**: calorías, proteínas, hidratos, grasas y fibra, con desglose por comida.
- **Cocinar y planificar**: recetas con cálculo por ración, modo cocina, plan semanal y lista de la compra.
- **Ver la evolución**: peso, medidas, fotos, agua, actividad, hábitos, calendario y estadísticas.
- **Controlar los datos**: copia completa con contraseña opcional, exportación a CSV y borrado total.

## Instalarla

- **iPhone**: abre la dirección en Safari y pulsa **Compartir → Añadir a pantalla de inicio**.
- **Android**: ábrela en Chrome y pulsa **menú ⋮ → Instalar aplicación**.
- **Ordenador**: en Chrome o Edge, icono de instalar en la barra de direcciones.

Ábrela desde el icono antes de configurarla: en iPhone, lo registrado en Safari no pasa a la aplicación instalada.

## Cómo funciona

1. La primera visita descarga la aplicación y 448 alimentos genéricos. Desde entonces abre sin internet.
2. Todo lo que registras se guarda en la base de datos del navegador (IndexedDB) de ese dispositivo.
3. Solo se conecta para buscar productos nuevos en Open Food Facts, cargar sus fotos, descargar el lector de etiquetas la primera vez y comprobar si hay una versión nueva.
4. Cuando hay una versión nueva, aparece un aviso. Al pulsar **Actualizar** los registros se conservan.

## Privacidad

- No hay servidor que reciba tu diario, tu peso ni tus fotos. Quien abra la dirección ve una aplicación vacía.
- Open Food Facts recibe el texto o el código que buscas y tu dirección IP. GitHub, que aloja la página, también ve la IP.

## Copias de seguridad

**Los datos solo están en tu dispositivo.** Si lo pierdes o borras la aplicación, solo se recuperan con una copia: **Perfil → Copias y exportación → Descargar copia**. Conviene hacerla cada semana y guardarla fuera del móvil.

No hay sincronización entre dispositivos. Para pasar los datos a otro, restaura allí la copia.

## Limitaciones

- No lee Apple Health, Health Connect ni Garmin: los pasos se apuntan a mano.
- Open Food Facts es colaborativo: pueden faltar productos o haber datos erróneos.
- No sustituye a un profesional sanitario.

## Sobre este repositorio

Contiene solo la versión compilada y se sobrescribe por completo en cada publicación, así que los cambios hechos aquí se pierden. Es un proyecto personal, sin soporte.

## Fuentes

- [Open Food Facts](https://world.openfoodfacts.org): datos con licencia ODbL e imágenes CC BY-SA.
- [USDA FoodData Central](https://fdc.nal.usda.gov): dominio público.

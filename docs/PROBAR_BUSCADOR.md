# Weather App · Cómo comprobar el buscador

## Arranque local

1. Desde la raíz, ejecuta `npm ci`.
2. Copia [`.env.example`](../.env.example) a `.env`. Asigna tu clave de OpenWeatherMap a `VITE_APP_ID`.
3. Corre `npm run dev` y abre la URL de Vite. Si cambias `.env` con Vite abierto, reinícialo.

## Casos de prueba

| Acción | Resultado esperado |
| --- | --- |
| Abre la aplicación. | Aparece el indicador de carga y después el clima de Londres. |
| Escribe `  Madrid  ` y presiona Enter. | El buscador consulta Madrid con el nombre limpio. El botón de búsqueda produce el mismo resultado. |
| Busca Londres y enseguida busca Madrid con la conexión ralentizada en la pestaña **Network** de las herramientas del navegador. | La primera consulta se cancela y la pantalla termina mostrando Madrid. |
| Envía espacios en blanco. | Aparece «Enter a city name.» y el formulario no inicia una consulta nueva. |
| Escribe un nombre de ciudad inexistente. | Aparece el mensaje de la API junto al buscador y se retira el clima anterior. |

La cancelación se maneja en [`Weather.jsx`](../src/components/Weather.jsx) con `AbortController`. La temperatura se muestra en °C, la humedad en porcentaje y el viento en m/s.

Si el buscador muestra un error de autenticación, revisa el valor de `VITE_APP_ID` en tu `.env`. Vite incluye las variables `VITE_` en el código que recibe el navegador, así que usa una clave destinada a este cliente.

Para comprobar el código y crear la versión de producción, ejecuta `npm run lint` y `npm run build`.

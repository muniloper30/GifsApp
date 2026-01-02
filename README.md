# GifsApp


![GifsApp](image.png)

Esta aplicación de búsqueda de GIFs ha sido diseñada como un vehículo para dominar el desarrollo web con Angular, enfocándose en las prácticas más actuales del framework

## Dev

1. Clonar el repo
2. Instalar dependencias con `npm install`
3. Iniciar el servidor con `ng serve` o `ng serve -o`
4. Navegar a `http://localhost:4200/`


## Detalles del proyecto

🚀 Conceptos de Angular Implementados
El desarrollo de esta app permite comprender y aplicar los pilares fundamentales del framework:
1. Señales (Signals) y Reactividad
El proyecto abandona la dependencia tradicional de zone.js para adoptar un enfoque Zoneless mediante el uso de Signals.
• Se implementan Writable Signals para manejar el estado de los GIFs y términos de búsqueda.
• Se utilizan Computed Signals para crear señales de solo lectura que dependen de otros valores (como el historial de búsqueda).
• El uso de señales permite que Angular realice una actualización quirúrgica del DOM, mejorando drásticamente el rendimiento.
2. Componentes Standalone
Siguiendo los estándares modernos, la app utiliza Standalone Components.
• Se elimina la necesidad de los AppModule tradicionales, permitiendo que cada componente gestione sus propias dependencias a través de la propiedad imports.
• Se practica la comunicación entre componentes utilizando las nuevas funciones de Signal Inputs (input()) y Outputs (output()).
3. Arquitectura de Servicios e Inyección de Dependencias
La lógica de negocio y las peticiones a la API de Giphy están centralizadas en Servicios.
• Se utiliza la función inject(), que es la forma moderna y recomendada de realizar la Inyección de Dependencias en Angular.
• Los servicios actúan como un Singleton, manteniendo el estado de la aplicación incluso al navegar entre diferentes páginas.
4. Consumo de APIs con HTTP Client y RXJS
Para interactuar con la API de Giphy, se utiliza el HttpClient.
• Se trabaja con Observables y operadores de RXJS como map y tap para transformar y procesar la información antes de que llegue a los componentes.
• Se implementan Mappers personalizados para asegurar que la aplicación trabaje con interfaces propias y no dependa directamente de la estructura volátil de un API externo.
5. Enrutamiento Avanzado y Lazy Loading
La aplicación gestiona la navegación mediante el Angular Router.
• Se implementa Lazy Loading mediante loadComponent para cargar las páginas (Trending, Search) solo cuando el usuario las necesita, optimizando el tamaño inicial de la app.
• Se utilizan Rutas Hijas (Children) para mantener estructuras complejas como el dashboard lateral.
6. Persistencia y Efectos
Para evitar la pérdida de datos al recargar la página, se utiliza el LocalStorage.
• Se hace uso de la función effect(), que dispara acciones automáticas cada vez que una señal cambia, permitiendo sincronizar el historial de GIFs con el almacenamiento del navegador.
7. Directivas y Pipes
• Uso del nuevo Control Flow (@for, @if) para renderizar listas y manejar estados condicionales de forma más eficiente y legible que las directivas estructurales antiguas.
• Implementación de Pipes (como upperCase) para transformar la apariencia visual de la data sin modificar el valor real.

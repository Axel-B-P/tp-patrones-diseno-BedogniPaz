Desafío 1 — Patrón Singleton
¿Qué patrón se aplicó?
Singleton. Garantiza que una clase tenga una única instancia en toda la aplicación y proporciona un punto de acceso global a ella.
¿Por qué mejora el código?
Evita que se creen múltiples objetos de configuración con valores distintos.
Cualquier modificación se refleja en todos los módulos que usan la instancia.
Se reduce el consumo de memoria al reutilizar el mismo objeto.

Desafío 2 — Patrón Decorator
¿Qué patrón se aplicó?
Decorator. Permite añadir comportamiento a objetos individuales dinámicamente, envolviéndolos en objetos decoradores, sin modificar la clase original.
¿Por qué mejora el código?
Se evita la explosión combinatoria de clases (una por cada combinación de ingredientes).
Los ingredientes se añaden o quitan en tiempo de ejecución con total flexibilidad.
Respeta el principio Open/Closed: la pizza base no se modifica para agregar nuevas funciones.

Desafío 3 — Patrón Adapter
¿Qué patrón se aplicó?
Adapter. Convierte la interfaz de una clase en otra que el cliente espera. Actúa como traductor entre dos interfaces incompatibles.
¿Por qué mejora el código?
Permite integrar la librería nueva (ejecutarPago) sin cambiar una línea de procesarVenta.
El código existente queda intacto, reduciendo el riesgo de introducir bugs.
Facilita reemplazar el sistema de pago en el futuro con otro adaptador.

Desafío 4 — Patrón Mediator
¿Qué patrón se aplicó?
Mediator. Define un objeto que encapsula cómo interactúan otros objetos. Reduce las dependencias directas entre ellos.
¿Por qué mejora el código?
Ningún usuario necesita conocer a los demás: todos se comunican sólo con ChatRoom.
Agregar o eliminar usuarios no requiere modificar otras clases.
La lógica de distribución de mensajes está centralizada y es fácil de mantener.

Desafío 5 — Arquitectura MVC / Clean
¿Qué patrón se aplicó?
Arquitectura MVC (Modelo – Vista – Controlador). Separa las responsabilidades en tres capas independientes.
¿Por qué mejora el código?
Modelo: única fuente de verdad para los datos. Fácil de reemplazar (base de datos, API, etc.).
Controlador: contiene la lógica de filtrado/procesamiento, testeable de forma aislada.
Vista: se encarga solo de mostrar; puede cambiarse por una interfaz gráfica sin tocar el resto.
Si algo falla, sabemos exactamente en qué capa buscar.

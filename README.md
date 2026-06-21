Comercio Electrónico: Alertas de Stock ("Avísame apenas llegue a estar disponible") En este ejrccio es uno bastante comun hoy en día debido a que estan en la mayoria de aplicaciones sean de comercio elecrnico juegos, etc; Pero en este caso sera de una tienda online que vende articulos del mundo del gaming

El Sujeto (Observable): El Producto que viene a ser la consola de videojuegos se encuentra en (producto_Sujeto.ts).

Los Observadores: Son los Clientes que le dieron clic al botón de "Notificar cuando haya stock". El sujeto se encarga de guardarlos en una lista, y en el main2.ts es donde hacemos que todo corra para que las alertas se puedan ver en la terminal.

La Interfaz: La armé en observador_Interfaz.ts. Sirve para asegurarnos de que cualquier clase que quiera ser un observador tenga, sí o sí, la función actualizar(). Esta función está hecha para recibir el nombre del producto y cuántas unidades llegaron.

El Funcionamiento: Cuando el camión del proveedor llega al almacén y el administrador actualiza el stock del producto de 0 a 50 (producto_Sujeto), el objeto Producto automáticamente dispara una notificación a la lista de clientes interesados diciendo: "¡Ya puedes comprar tu consola!". o el "¡El articulo a sido rebastecido!" (notificacion_Concreta.ts)

El mismo texto se encuentra en la carpeta bien.

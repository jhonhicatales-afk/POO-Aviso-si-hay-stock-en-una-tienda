import { Producto } from './producto';
import { Cliente } from './cliente1';

// Creamos un producto sin stock
const consola = new Producto("PlayStation 5", 499.99);

// Clientes interesados
const cliente1 = new Cliente("Carlos López", "carlos@email.com");
const cliente2 = new Cliente("Ana Martínez", "ana@email.com");

console.log('--- Configurando Alertas de Clientes ---');
consola.suscribir(cliente1);
consola.suscribir(cliente2);

// Llega el camión del proveedor con stock
consola.actualizarStock(50);

console.log('\n--- Modificando Preferencias ---');
consola.desuscribir(cliente2);

// Siguiente reabastecimiento
consola.actualizarStock(30);

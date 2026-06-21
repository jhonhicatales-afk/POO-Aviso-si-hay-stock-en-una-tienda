import { IStockObserver } from './observador_Interfaz';

export class Cliente implements IStockObserver {
    constructor(
        public nombre: string, 
        public email: string
    ) {}

    actualizar(nombreProducto: string, stockDisponible: number): void {
        console.log(`[✉️ EMAIL enviado a ${this.email}]: ¡Hola ${this.nombre}! El producto '${nombreProducto}' ya tiene stock disponible (${stockDisponible} uds). ¡Compra rápido!`);
    }
}
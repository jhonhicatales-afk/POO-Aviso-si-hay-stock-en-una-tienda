import { IStockObserver } from './observador_Interfaz';

export class Producto {
    public stock: number = 0;
    private observadores: IStockObserver[] = [];

    constructor(
        public nombre: string,
        public precio: number
    ) {}

    public suscribir(observador: IStockObserver): void {
        if (!this.observadores.includes(observador)) {
            this.observadores.push(observador);
            console.log(`✅ Suscripción exitosa al sistema de alertas de '${this.nombre}'.`);
        }
    }

    public desuscribir(observador: IStockObserver): void {
        const indice = this.observadores.indexOf(observador);
        if (indice !== -1) {
            this.observadores.splice(indice, 1);
            console.log('❌ Alerta cancelada para un usuario.');
        }
    }

    private notificarObservadores(): void {
        for (const observador of this.observadores) {
            observador.actualizar(this.nombre, this.stock);
        }
    }

    public actualizarStock(nuevoStock: number): void {
        console.log(`\n📦 ALMACÉN: Ha llegado mercancía. Stock de '${this.nombre}' actualizado de ${this.stock} a ${nuevoStock}.`);
        
        const huboCambioDeCero = this.stock === 0 && nuevoStock > 0;
        this.stock = nuevoStock;

        if (huboCambioDeCero) {
            console.log(`📢 SISTEMA: El producto estuvo agotado y ahora tiene stock. Disparando alertas...`);
            this.notificarObservadores();
        }
    }
}
import { IStockObserver } from './observador_Interfaz';

export class ProductoSujeto {
    public stock = 0;
    private observadores: IStockObserver[] = [];

    constructor(public nombre: string, public precio: number) {}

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

    public reponerStock(cantidadEntrante: number): void {
        console.log(`\n🚚 ALMACÉN: El camión del proveedor ha llegado con ${cantidadEntrante} unidades de '${this.nombre}'.`);

        const huboCambioDeCero = this.stock === 0 && cantidadEntrante > 0;
        this.stock += cantidadEntrante;

        if (huboCambioDeCero) {
            console.log(`📢 SISTEMA: El producto estuvo agotado y ahora tiene stock. Disparando alertas...`);
            this.notificarObservadores();
        }
    }
}

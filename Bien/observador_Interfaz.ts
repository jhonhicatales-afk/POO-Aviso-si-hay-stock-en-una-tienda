export interface IStockObserver {
    actualizar(nombreProducto: string, stockDisponible: number): void;
}

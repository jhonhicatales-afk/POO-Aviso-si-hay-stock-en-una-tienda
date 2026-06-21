import { IStockObserver } from './observador_Interfaz';

export class NotificacionEmail implements IStockObserver {
    constructor(public nombreUsuario: string, public email: string) {}

    actualizar(nombreProducto: string, stockDisponible: number): void {
        console.log(`[✉️ EMAIL enviado a ${this.email}]: ¡Hola ${this.nombreUsuario}! '${nombreProducto}' ya está disponible. Quedan ${stockDisponible} unidades.`);
    }
}

export class NotificacionSMS implements IStockObserver {
    constructor(public nombreUsuario: string, public telefono: string) {}

    actualizar(nombreProducto: string, stockDisponible: number): void {
        console.log(`[📱 SMS enviado al ${this.telefono}]: ¡Apúrate ${this.nombreUsuario}! ${nombreProducto} en stock (${stockDisponible} uds). Compra desde la App.`);
    }
}

export class CanalTelegramBot implements IStockObserver {
    constructor(public nombreCanal: string) {}

    actualizar(nombreProducto: string, stockDisponible: number): void {
        console.log(`[🤖 TELEGRAM BOT en ${this.nombreCanal}]: Broadcast: El artículo '${nombreProducto}' ha sido reabastecido.`);
    }
}
  export class WhatsappBot implements IStockObserver {
    constructor(public nombreBot: string) {}
    actualizar(nombreProducto: string, stockDisponible: number): void {
        console.log(`[🤖 WHATSAPP BOT ${this.nombreBot}]: Broadcast: El artículo '${nombreProducto}' ha sido reabastecido.`);
    }
}

import { ProductoSujeto } from './producto_Sujeto';
import { NotificacionEmail, NotificacionSMS, CanalTelegramBot, WhatsappBot  } from './notificacion_Concretas';

const consolaPs5 = new ProductoSujeto('PlayStation 5 Pro', 799.99);
const usuarioJuan = new NotificacionEmail('Juan Pérez', 'juan@email.com');
const usuarioMaria = new NotificacionSMS('María Gómez', '+51999888777');
const grupoOfertasTelegram = new CanalTelegramBot('@OfertasGamerLatam');
const whatsappBot = new WhatsappBot('OfertasGamerBot');
const usuarioCarlos = new NotificacionEmail('Carlos Rodríguez', 'carlos@email.com');

console.log('--- Configurando Alertas de Usuarios ---');
consolaPs5.suscribir(usuarioJuan);
consolaPs5.suscribir(usuarioMaria);
consolaPs5.suscribir(grupoOfertasTelegram);
consolaPs5.suscribir(whatsappBot);
consolaPs5.suscribir(usuarioCarlos);
consolaPs5.reponerStock(16);

console.log('\n--- Modificando Preferencias ---');
consolaPs5.desuscribir(usuarioMaria);

consolaPs5.reponerStock(20);

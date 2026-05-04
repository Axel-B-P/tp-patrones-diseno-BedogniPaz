class ChatRoom {
  constructor() { this.usuarios = []; }
  registrar(usuario) { this.usuarios.push(usuario); usuario.chatRoom = this; }
  enviarMensaje(mensaje, emisor) {
    this.usuarios.forEach(u => {
      if (u !== emisor) u.recibirMensaje(mensaje, emisor.nombre);
    });
  }
}
class Usuario {
  constructor(nombre) { this.nombre = nombre; this.chatRoom = null; }
  enviar(mensaje) {
    console.log(`${this.nombre} envia: ${mensaje}`);
    this.chatRoom.enviarMensaje(mensaje, this);
  }
  recibirMensaje(msg, de) { console.log(`  ${this.nombre} recibe de ${de}: ${msg}`); }
}

const sala = new ChatRoom();
const ana = new Usuario('Ana'); sala.registrar(ana);
const bob = new Usuario('Bob'); sala.registrar(bob);
ana.enviar('Hola!');
// Ana envia: Hola!
//   Bob recibe de Ana: Hola!

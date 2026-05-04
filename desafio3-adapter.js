class SistemaNuevoPago {
  ejecutarPago(monto) {
    console.log(`Sistema nuevo: procesando pago de $${monto}`);
  }
}
class AdaptadorPago {
  constructor(sistemaNuevo) { this.sistemaNuevo = sistemaNuevo; }
  pagar(monto) { this.sistemaNuevo.ejecutarPago(monto); }
}
function procesarVenta(metodoPago, total) {
  metodoPago.pagar(total);
}

const sistemaNuevo = new SistemaNuevoPago();
const adaptador = new AdaptadorPago(sistemaNuevo);
procesarVenta(adaptador, 1500);
// Sistema nuevo: procesando pago de $1500

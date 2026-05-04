class ModeloFrutas {
  obtenerFrutas() {
    return [
      { nombre: 'Manzana', calorias: 52 },
      { nombre: 'Banana',  calorias: 89 },
      { nombre: 'Naranja', calorias: 47 },
      { nombre: 'Mango',   calorias: 60 },
    ];
  }
}
class ControladorFrutas {
  constructor(modelo) { this.modelo = modelo; }
  obtenerFrutasBajasCalorias(limite = 55) {
    return this.modelo.obtenerFrutas().filter(f => f.calorias < limite);
  }
}
class VistaFrutas {
  mostrar(frutas) {
    console.log('Frutas con menos de 55 cal:');
    frutas.forEach(f => console.log(`  - ${f.nombre}: ${f.calorias} cal`));
  }
}

const modelo = new ModeloFrutas();
const controlador = new ControladorFrutas(modelo);
const vista = new VistaFrutas();
vista.mostrar(controlador.obtenerFrutasBajasCalorias());
// Frutas con menos de 55 cal:
//   - Manzana: 52 cal
//   - Naranja: 47 cal

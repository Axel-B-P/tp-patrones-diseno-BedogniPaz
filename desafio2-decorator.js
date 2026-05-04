class PizzaBase {
  constructor() { this.descripcion = 'Pizza base'; this.precio = 500; }
  obtenerDescripcion() { return this.descripcion; }
  obtenerPrecio() { return this.precio; }
}
class DecoradorIngrediente {
  constructor(pizza) { this.pizza = pizza; }
  obtenerDescripcion() { return this.pizza.obtenerDescripcion(); }
  obtenerPrecio() { return this.pizza.obtenerPrecio(); }
}
class Queso extends DecoradorIngrediente {
  obtenerDescripcion() { return this.pizza.obtenerDescripcion() + ', Queso'; }
  obtenerPrecio() { return this.pizza.obtenerPrecio() + 100; }
}
class Pepperoni extends DecoradorIngrediente {
  obtenerDescripcion() { return this.pizza.obtenerDescripcion() + ', Pepperoni'; }
  obtenerPrecio() { return this.pizza.obtenerPrecio() + 150; }
}

let miPizza = new PizzaBase();
miPizza = new Queso(miPizza);
miPizza = new Pepperoni(miPizza);
console.log(miPizza.obtenerDescripcion()); // Pizza base, Queso, Pepperoni
console.log('Precio: $' + miPizza.obtenerPrecio()); // Precio: $750

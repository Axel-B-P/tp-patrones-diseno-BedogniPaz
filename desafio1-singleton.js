
class ConfiguracionApp {
  constructor() {
    if (ConfiguracionApp._instancia) {
      return ConfiguracionApp._instancia;
    }
    this.idioma = 'es';
    this.tema = 'oscuro';
    ConfiguracionApp._instancia = this;
  }
  static obtenerInstancia() {
    if (!ConfiguracionApp._instancia) {
      new ConfiguracionApp();
    }
    return ConfiguracionApp._instancia;
  }
}

const config1 = ConfiguracionApp.obtenerInstancia();
const config2 = ConfiguracionApp.obtenerInstancia();
config1.idioma = 'en';
console.log(config2.idioma);           // 'en'
console.log(config1 === config2);      // true

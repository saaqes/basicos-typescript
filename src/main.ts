// paso 1: Crear un enum para los tipos de combustible
enum TipoCombustible {
  Gasolina,
  Diesel,
  Electrico
}

// paso 2: Crear una interfaz con los datos de un vehículo
interface DatosVehiculo {
  marca: string;
  modelo: string;
  anio: number;
  tipo: TipoCombustible;
}

// paso 3: Crear una clase abstracta "Vehiculo"
abstract class Vehiculo {
  protected datos: DatosVehiculo;
  protected kilometros: number = 0;

  constructor(datos: DatosVehiculo) {
    this.datos = datos;
  }

  // metodos abstractos
  abstract encender(): void;
  abstract apagar(): void;

  // metodo común para todos los vehículos
  conducir(distancia: number) {
    this.kilometros += distancia;
    console.log(`${this.datos.marca} ${this.datos.modelo} recorrió ${distancia} km. Total: ${this.kilometros} km.`)
    console.log("------------------------------------------------------------------------------------------------");
  }

  // muestra informacion general del vehículo
  obtenerInfo(): string {
    return `${this.datos.marca} ${this.datos.modelo} (${this.datos.anio}) - ${TipoCombustible[this.datos.tipo]}`;
  }
}

// paso 4: crear una clase "Carro" que herede de "Vehiculo"
class Carro extends Vehiculo {
  encender(): void {
    console.log(`El carro ${this.datos.marca} ${this.datos.modelo} fue encendido.`);
  }

  apagar(): void {
    console.log(`El carro ${this.datos.marca} ${this.datos.modelo} fue apagado.`);
  }
}

// paso 5: crear una clase "Camion" que también herede de "Vehiculo"
class Camion extends Vehiculo {
  encender(): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} fue encendido.`);
  }

  apagar(): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} fue apagado.`);
  }

  // metodo propio del camión
  cargar(peso: number): void {
    console.log(`Se cargaron ${peso} kg en el camión ${this.datos.marca} ${this.datos.modelo}.`)
    console.log("-----------------------------------------------------------------------------");
  }
}

// paso 6: crear una función que simule un viaje
function esperar(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
}

async function simularViaje(vehiculo: Vehiculo, distancia: number, tiempo: number) {
  console.log(`\nIniciando viaje con ${vehiculo.obtenerInfo()}...`);
  vehiculo.encender();
  await esperar(tiempo);
  vehiculo.conducir(distancia);
  vehiculo.apagar();
  console.log(`Viaje terminado con ${vehiculo.obtenerInfo()}.\n`)
  console.log("------------------------------------------------");
}

// paso 7: crear el "main" donde probamos el programa
async function main() {
  const carro = new Carro({ marca: "el murcielago", modelo: "Lamborghini", anio: 2001, tipo: TipoCombustible.Gasolina });
  const camion = new Camion({ marca: "Volvo", modelo: "FH", anio: 2021, tipo: TipoCombustible.Diesel });

  camion.cargar(4000);

  await simularViaje(carro, 40, 1000);
  await simularViaje(camion, 100, 1500);
}

// ejecutar la función principal
main();

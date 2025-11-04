"use strict";
// paso 1: Crear un enum para los tipos de combustible
var TipoCombustible;
(function (TipoCombustible) {
    TipoCombustible[TipoCombustible["Gasolina"] = 0] = "Gasolina";
    TipoCombustible[TipoCombustible["Diesel"] = 1] = "Diesel";
    TipoCombustible[TipoCombustible["Electrico"] = 2] = "Electrico";
})(TipoCombustible || (TipoCombustible = {}));
// paso 3: Crear una clase abstracta "Vehiculo"
class Vehiculo {
    constructor(datos) {
        this.kilometros = 0;
        this.datos = datos;
    }
    // metodo común para todos los vehículos
    conducir(distancia) {
        this.kilometros += distancia;
        console.log(`${this.datos.marca} ${this.datos.modelo} recorrió ${distancia} km. Total: ${this.kilometros} km.`);
        console.log("------------------------------------------------------------------------------------------------");
    }
    // muestra informacion general del vehículo
    obtenerInfo() {
        return `${this.datos.marca} ${this.datos.modelo} (${this.datos.anio}) - ${TipoCombustible[this.datos.tipo]}`;
    }
}
// paso 4: crear una clase "Carro" que herede de "Vehiculo"
class Carro extends Vehiculo {
    encender() {
        console.log(`El carro ${this.datos.marca} ${this.datos.modelo} fue encendido.`);
    }
    apagar() {
        console.log(`El carro ${this.datos.marca} ${this.datos.modelo} fue apagado.`);
    }
}
// paso 5: crear una clase "Camion" que también herede de "Vehiculo"
class Camion extends Vehiculo {
    encender() {
        console.log(`El camión ${this.datos.marca} ${this.datos.modelo} fue encendido.`);
    }
    apagar() {
        console.log(`El camión ${this.datos.marca} ${this.datos.modelo} fue apagado.`);
    }
    // metodo propio del camión
    cargar(peso) {
        console.log(`Se cargaron ${peso} kg en el camión ${this.datos.marca} ${this.datos.modelo}.`);
        console.log("-----------------------------------------------------------------------------");
    }
}
// paso 6: crear una función que simule un viaje
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function simularViaje(vehiculo, distancia, tiempo) {
    console.log(`\nIniciando viaje con ${vehiculo.obtenerInfo()}...`);
    vehiculo.encender();
    await esperar(tiempo);
    vehiculo.conducir(distancia);
    vehiculo.apagar();
    console.log(`Viaje terminado con ${vehiculo.obtenerInfo()}.\n`);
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

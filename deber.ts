// Clase abstracta
abstract class Vehiculo {
  marca: string;
  modelo: string;
  año: number;

  constructor(marca: string, modelo: string, año: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
  }

  encender(): void {
    console.log(`${this.marca} ${this.modelo} ha sido encendido.`);
  }

  abstract mover(): void;
}

// Subclase Auto
class Auto extends Vehiculo {
  mover(): void {
    console.log("El auto se mueve por la carretera.");
  }
}

// Subclase Moto
class Moto extends Vehiculo {
  mover(): void {
    console.log("La moto avanza rápidamente.");
  }
}

// Subclase Camion
class Camion extends Vehiculo {
  mover(): void {
    console.log("El camión transporta carga pesada.");
  }
}

// Crear objetos
const auto = new Auto("Toyota", "Corolla", 2024);
const moto = new Moto("Yamaha", "R15", 2023);
const camion = new Camion("Volvo", "FH16", 2022);

// Pruebas
auto.encender();
auto.mover();

moto.encender();
moto.mover();

camion.encender();
camion.mover();

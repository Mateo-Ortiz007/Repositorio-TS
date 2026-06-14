// Clase abstracta
abstract class Animal {
  nombre: string;
  edad: number;

  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  comer(): void {
    console.log(`${this.nombre} está comiendo.`);
  }

  abstract hacerSonido(): void;
}

// Subclase Perro
class Perro extends Animal {
  hacerSonido(): void {
    console.log("Guau guau");
  }
}

// Subclase Gato
class Gato extends Animal {
  hacerSonido(): void {
    console.log("Miau");
  }
}

// Subclase León
class Leon extends Animal {
  hacerSonido(): void {
    console.log("¡Roooar!");
  }
}

// Subclase Elefante
class Elefante extends Animal {
  hacerSonido(): void {
    console.log("Prrrrrr");
  }
}

// Crear objetos
const perro = new Perro("Max", 3);
const gato = new Gato("Michi", 2);
const leon = new Leon("Simba", 5);
const elefante = new Elefante("Dumbo", 8);

// Probar métodos
perro.comer();
perro.hacerSonido();

console.log("----------------");

gato.comer();
gato.hacerSonido();

console.log("----------------");

leon.comer();
leon.hacerSonido();

console.log("----------------");

elefante.comer();
elefante.hacerSonido();

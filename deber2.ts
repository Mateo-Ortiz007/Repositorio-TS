// Clase abstracta
abstract class Empleado {
  nombre: string;
  salarioBase: number;

  constructor(nombre: string, salarioBase: number) {
    this.nombre = nombre;
    this.salarioBase = salarioBase;
  }

  mostrarInformacion(): void {
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Salario Total: $${this.calcularSalario()}`);
  }

  abstract calcularSalario(): number;
}

// Subclase Desarrollador
class Desarrollador extends Empleado {
  calcularSalario(): number {
    const bono = 500;
    return this.salarioBase + bono;
  }
}

// Subclase Diseñador
class Diseñador extends Empleado {
  calcularSalario(): number {
    const bono = 300;
    return this.salarioBase + bono;
  }
}

// Subclase Gerente
class Gerente extends Empleado {
  calcularSalario(): number {
    const bono = 1000;
    return this.salarioBase + bono;
  }
}

// Arreglo de empleados (Polimorfismo)
const empleados: Empleado[] = [
  new Desarrollador("Juan", 1500),
  new Diseñador("María", 1400),
  new Gerente("Carlos", 2500),
];

// Recorrer arreglo
for (const empleado of empleados) {
  empleado.mostrarInformacion();
  console.log("-------------------");
}

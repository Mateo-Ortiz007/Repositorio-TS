// Clase base
class Curso {
  titulo: string;
  instructor: string;
  duracion: number;

  constructor(titulo: string, instructor: string, duracion: number) {
    this.titulo = titulo;
    this.instructor = instructor;
    this.duracion = duracion;
  }

  mostrarCurso(): void {
    console.log(`Título: ${this.titulo}`);
    console.log(`Instructor: ${this.instructor}`);
    console.log(`Duración: ${this.duracion} horas`);
  }
}

// Subclase CursoGratis
class CursoGratis extends Curso {
  precio: number = 0;

  obtenerAcceso(): string {
    return "Acceso limitado al contenido básico.";
  }
}

// Subclase CursoPago
class CursoPago extends Curso {
  precio: number = 50;

  obtenerAcceso(): string {
    return "Acceso completo al curso.";
  }
}

// Subclase CursoPremium
class CursoPremium extends Curso {
  precio: number = 100;

  obtenerAcceso(): string {
    return "Acceso completo, certificado y soporte personalizado.";
  }
}

// Crear objetos
const curso1 = new CursoGratis("Introducción a TypeScript", "Juan Pérez", 10);

const curso2 = new CursoPago("Desarrollo Web con React", "María Gómez", 20);

const curso3 = new CursoPremium("Backend con Django", "Carlos Ruiz", 30);

// Mostrar información
curso1.mostrarCurso();
console.log(`Precio: $${curso1.precio}`);
console.log(curso1.obtenerAcceso());

console.log("-------------------");

curso2.mostrarCurso();
console.log(`Precio: $${curso2.precio}`);
console.log(curso2.obtenerAcceso());

console.log("-------------------");

curso3.mostrarCurso();
console.log(`Precio: $${curso3.precio}`);
console.log(curso3.obtenerAcceso());

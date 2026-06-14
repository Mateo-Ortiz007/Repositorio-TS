// Clase abstracta
abstract class CuentaBancaria {
  titular: string;
  saldo: number;

  constructor(titular: string, saldo: number) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(monto: number): void {
    this.saldo += monto;
    console.log(`Depósito realizado: $${monto}`);
  }

  retirar(monto: number): void {
    if (monto > this.saldo) {
      console.log("Error: Saldo insuficiente.");
      return;
    }

    this.saldo -= monto;
    console.log(`Retiro realizado: $${monto}`);
  }

  abstract calcularInteres(): number;
}

// Cuenta de Ahorros
class CuentaAhorros extends CuentaBancaria {
  calcularInteres(): number {
    return this.saldo * 0.05; // 5%
  }
}

// Cuenta Corriente
class CuentaCorriente extends CuentaBancaria {
  calcularInteres(): number {
    return this.saldo * 0.02; // 2%
  }
}

// Cuenta Empresarial
class CuentaEmpresarial extends CuentaBancaria {
  calcularInteres(): number {
    return this.saldo * 0.08; // 8%
  }
}

// Crear cuentas
const ahorro = new CuentaAhorros("Juan", 1000);
const corriente = new CuentaCorriente("María", 2000);
const empresarial = new CuentaEmpresarial("Empresa XYZ", 5000);

// Operaciones
ahorro.depositar(500);
ahorro.retirar(300);
console.log(`Interés: $${ahorro.calcularInteres()}`);

console.log("------------------");

corriente.retirar(2500); // Saldo insuficiente
console.log(`Interés: $${corriente.calcularInteres()}`);

console.log("------------------");

empresarial.depositar(1000);
console.log(`Interés: $${empresarial.calcularInteres()}`);

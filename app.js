alert("Bienvenido a mi billetera digital");

let nombre = prompt("¿Cual es tu nombre?");

alert(`Bienvenido ${nombre} a tu billetera digital`);

//------------------------------------------------------------------------------------------

class Billetera {
  constructor(nombre, ingresos, gastos) {
    (this.nombre = nombre), (this.ingresos = ingresos), (this.gastos = gastos);
  }

  mostrarSaldo() {
    let totalIngresos = this.ingresos.reduce(
      (acc, elemt) => acc + elemt.monto,
      0
    );
    let totalGastos = this.gastos.reduce((acc, elemt) => acc + elemt.monto, 0);
    let saldo = totalIngresos - totalGastos;
    alert(`Tu saldo actual disponible es: $${saldo}`);
  }

  mostrarHistorial() {
    let detalle = this.ingresos
      .map(
        (elemt) =>
          `Descripcion: ${elemt.descripcion}, Monto: ${elemt.monto}`
      )
      .join("\n");
    alert(`Tus ingresos realizados son:\n ${detalle}`);
  }

  transaccion(tipo) {
    let descripcion = prompt("¿Cual es la descripcion de la operacion?").trim();
    if (descripcion.length == 0) {
      alert("Descripcion invalida");
      return; // Detener la ejecucion de la funcion
    }
    let monto = Number(prompt("¿Cual es el monto de la operacion?"));
    if (monto <= 0) {
      alert("Monto invalido");
      return; // Detener la ejecucion de la funcion
    }
    const operacion = {
      descripcion: descripcion,
      monto: monto,
      tipo: tipo,
    };

    if (tipo == "ingreso") {
      this.ingresos.push(operacion);
      alert("Operacion realizado correctamente");
    } else {
      let totalIngresos = this.ingresos.reduce(
        (acc, elemt) => acc + elemt.monto,
        0
      );
      let totalGastos = this.gastos.reduce(
        (acc, elemt) => acc + elemt.monto,
        0
      );
      let saldo = totalIngresos - totalGastos;
      if (saldo < operacion.monto) {
        alert(
          `No tienes saldo suficiente para completar esta operacion, tu saldo actual es $ ${saldo}`
        );
        return;
      } else {
        this.gastos.push(operacion);
        alert("Operacion realizado correctamente");
      }
    }
  }
}

//---------------------------------------------------------------------------------

const miBilletera = new Billetera(nombre, [], []);

let opcion = prompt(`¿Cual es la operacion que vas a realizar?
   1- Ingresar dinero
   2- Realizar una compra o un retiro
   3- Mostrar Saldo actual
   4- Mostrar Historial de Ingresos
   0- Salir
   `);

while (opcion !== "0") {
  if (opcion == "1") {
    miBilletera.transaccion("ingreso");
  }

  if (opcion == "2") {
    miBilletera.transaccion("retiro");
  }

  if (opcion == "3") {
    miBilletera.mostrarSaldo();
  }

   if (opcion == "4") {
    miBilletera.mostrarHistorial();
  }

  opcion = prompt(`¿Cual es la operacion que vas a realizar?
   1- Ingresar dinero
   2- Realizar una compra o un retiro
   3- Mostrar Saldo actual
   4- Mostrar Historial de Ingresos
   0- Salir
   `);
}

alert("Gracias por usar la billetera digital");

/* function operacionBilletera(tipoOperacion) {
  let descripcion = prompt("¿Cual es la descripcion de la operacion?").trim();
  if (descripcion.length == 0) {
    alert("Descripcion invalida");
    return; // Detener la ejecucion de la funcion
  }
  let monto = Number(prompt("¿Cual es el monto de la operacion?"));
  if (monto <= 0) {
    alert("Monto invalido");
    return;
  }
  // Vamos a crear un objeto literal
  const operacion = {
    descripcion: descripcion,
    monto: monto,
    tipo: tipoOperacion,
  };
  billetera.push(operacion);
  alert("Operacion realizado correctamente");
  console.log(billetera);
}
 */

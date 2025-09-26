/*Ventas diarias
Se requiere crear un programa que registre las ventas de una tienda durante 7 días y determina:

El total vendido en la semana

El promedio diario

El día con la venta máxima */

let arrVentasSemana = [];
let venta = 1;

for (let i = 0; i < 7; i++) {
  let totalVentasDia = 0;

  do {
    venta = Number(
      prompt(
        `Favor ingresar la venta, al terminar de insertar las ventas del dia ${
          i + 1
        } inserte 0 `
      )
    );

    if (venta !== 0) {
      totalVentasDia += venta;
    }
  } while (venta !== 0);

  arrVentasSemana.push(totalVentasDia);
}

const totalVendido = arrVentasSemana.reduce(function (a, b) {
  return a + b;
});

const promedioDiario = (totalVendido / 7).toFixed(2);

//conseguir el dia con la venta max
let diaVentaMax = 0;
let ventaMax = arrVentasSemana[0];
const arrDiasSemana = [
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
  "sabado",
  "domingo",
];

for (let i = 0; i < arrVentasSemana.length; i++) {
  if (arrVentasSemana[i] > ventaMax) {
    ventaMax = arrVentasSemana[i];
    diaVentaMax = i;
  }
}

console.log(`El total vendido en la semana ha sido: ${totalVendido} pesos`);
console.log(
  `El promedio de venta que se ha hecho por dia durante la semana ha sido de ${promedioDiario} pesos.`
);
console.log(
  `El dia en el que se realizo la mayor cantidad de ventas fue el ${arrDiasSemana[diaVentaMax]}`
);

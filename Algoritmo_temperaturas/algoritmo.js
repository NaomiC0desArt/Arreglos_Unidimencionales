/*Temperaturas
Se requiere craear un programa que almacene en un arreglo las 
temperaturas de una ciudad durante 10 días y determina:

Temperatura más alta y más baja

Promedio de temperaturas

Cuántos días estuvieron por encima de 30°C */

let arrTemp = [];

for (let i = 0; i < 7; i++) {
  let temp = Number(prompt(`Inserte la temperatura del día ${i + 1}`));
  arrTemp.push(temp);
}

console.log(temperaturaAltaoBaja(arrTemp));
console.log(`El promedio de temperaturas es: ${promedioTemp(arrTemp)}°C.`);
console.log(`Los días por encima de 30°C fueron ${diasEncimaDe30(arrTemp)}`);
25;

function temperaturaAltaoBaja(arrTemp) {
  let tempAlta = arrTemp[0];
  let tempBaja = arrTemp[0];

  for (let i = 0; i < arrTemp.length; i++) {
    if (arrTemp[i] > tempAlta) {
      tempAlta = arrTemp[i];
    }
    if (arrTemp[i] < tempBaja) {
      tempBaja = arrTemp[i];
    }
  }

  return `Temperatura más alta: ${tempAlta}°C | Temperatura más baja: ${tempBaja}°C`;
}

function promedioTemp(arrTemp) {
  const sumTemp = arrTemp.reduce(function (a, b) {
    return a + b;
  });

  return (sumTemp / arrTemp.length).toFixed(2);
}

function diasEncimaDe30(arreglo) {
  const resultado = arreglo.filter((temp) => temp > 30);

  return resultado.length;
}

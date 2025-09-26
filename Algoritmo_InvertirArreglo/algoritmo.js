/*
Inversión de arreglo

Crea un programa que almacene 6 números en un arreglo y 
luego imprima el arreglo en orden inverso.*/

const arrNumeros = [5, 8, 10, 20, 1, 2];

for (let i = arrNumeros.length - 1; i >= 0; i--) {
  console.log(arrNumeros[i]);
}

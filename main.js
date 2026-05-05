// Selfwork Array 1
// Scrivi un programma che dato un array di 10 numeri interi ordinati in modo casuale li riordini in modo decrescente.
// Esempio:
// Input: array = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25]
// Output: [25, 12, 8, 7, 6, 5, 3, 2, 1, -2, -4]
// Variante:
// Prova ad ordinali in modo crescente.git status



//il mio array definito
  let numbers = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25];

//con il metodo per dare ordine a me scelto: .sort() a funzione, ordino il mio array.
//prima definiamo la funzione che li potrebbe confrontare
//array con metodo .sort

numbers.sort(function(a, b) {
    return b - a;
});

// stampare risultato,
console.log("Array ordinato descrescente:");
console.log(numbers);

console.log("Output: " + numbers.join(" "));
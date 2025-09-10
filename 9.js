function addEvenIndexElements(arr) {
    for(i in arr) {
        if(i % 2 === 0){
            arr.push(arr[i])
        }
    }
}
console.log(addEvenIndexElements( [1,2,3,4]))



// Juft indeks nima? 0, 2, 4, 6... kabi indekslar. Array oxiriga juft indeksdagi elementlarni qo'shing.

// Misol:

// Kiruvchi: [1,2,3,4]
// Chiquvchi: [1,2,3,4,1,3]
// Tushuntirish:

// Indeks 0: 1 (juft indeks) ✓
// Indeks 1: 2 (toq indeks)
// Indeks 2: 3 (juft indeks) ✓
// Indeks 3: 4 (toq indeks)
// Natija: asl array + [1,3]
// Funksiya:

// function addEvenIndexElements(arr) {
//     // Kodingizni bu yerga yozing
// }
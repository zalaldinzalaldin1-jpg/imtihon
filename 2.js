function sortByFrequency(arr) {
    const freqMap = new Map();
    for (const num of arr) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }
    return arr.slice().sort((a, b) => {
        const freqA = freqMap.get(a);
        const freqB = freqMap.get(b);
        if (freqA !== freqB) {
            return freqB - freqA; 
        } else {
            return a - b; 
        }
    });
}
const input = [4, 1, 2, 1, 2, 3, 3, 3];
const output = sortByFrequency(input);
console.log(output);



// Chastota nima? Elementning arrayda necha marta takrorlanishi. Eng ko'p takrorlangan elementlarni boshga, kam takrorlanganlarni oxiriga qo'ying.

// Misol:

// Kiruvchi: [4,1,2,1,2,3,3,3]
// Chiquvchi: [3,3,3,1,1,2,2,4]
// Tushuntirish:

// 3 raqami → 3 marta takrorlangan (eng ko'p)
// 1 raqami → 2 marta takrorlangan
// 2 raqami → 2 marta takrorlangan
// 4 raqami → 1 marta takrorlangan (eng kam)
// Funksiya:

// function sortByFrequency(arr) {
//     // Kodingizni bu yerga yozing
// }
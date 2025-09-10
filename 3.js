function rotateArray(arr, k) {
    const n = arr.length;
    k = k % n;
    return arr.slice(n - k).concat(arr.slice(0, n - k));
}
const input = [1, 2, 3, 4, 5, 6, 7];
const k = 3;
const output = rotateArray(input, k);
console.log(output);   

// Aylantirish nima? Arrayning oxirgi elementlarini boshiga ko'chirish. k=3 bo'lsa, oxirgi 3 ta elementni boshiga o'tkazamiz.

// Misol:

// Kiruvchi: [1,2,3,4,5,6,7], k = 3
// Chiquvchi: [5,6,7,1,2,3,4]
// Tushuntirish:

// Asl array: [1,2,3,4,5,6,7]
// Oxirgi 3 ta element (5,6,7) ni boshiga o'tkazdik
// Natija: [5,6,7,1,2,3,4]
// Funksiya:

// function rotateArray(arr, k) {
//     // Kodingizni bu yerga yozing
// }
function findCommonElements(arr1, arr2) {
    let arr = []
    for(let i of arr2) {
        if(arr1.includes(i)){
            arr.push(i)
        }
    }
    return arr
}
console.log(findCommonElements([1, 2, 3][2, 3, 5]))

// Ikki arrayda ham mavjud bo'lgan elementlarni qaytaring.

// Misol:

// Kiruvchi: [1, 2, 3] va [2, 3, 4]
// Chiquvchi: [2, 3]
// Tushuntirish:

// 1 → faqat birinchi arrayda bor
// 2 → ikkalasida ham bor ✓
// 3 → ikkalasida ham bor ✓
// 4 → faqat ikkinchi arrayda bor
// Funksiya:

// function findCommonElements(arr1, arr2) {
//     // Kodingizni bu yerga yozing
// }
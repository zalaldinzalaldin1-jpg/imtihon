function groupAnagrams(words) {
    const map = new Map();

    for (const word of words) {
        const sorted = word.split('').sort().join('');  
        if (!map.has(sorted)) {
            map.set(sorted, []);
        }
        map.get(sorted).push(word);
    }
    return Array.from(map.values());
}
const input = ["bat", "tab", "tap", "pat", "cat"];
const result = groupAnagrams(input);
console.log(result);




// Anagramma nima? Bir xil harflardan tashkil topgan, lekin tartib almashtirilib yozilgan so'zlar. Masalan: "bat" va "tab" anagramma (ikkalasida ham b-a-t harflari bor)

// Anagramma bo'lgan so'zlarni bir guruhga jamlang.

// Misol:

// Kiruvchi: ["bat", "tab", "tap", "pat", "cat"]
// Chiquvchi: [["bat", "tab"], ["tap", "pat"], ["cat"]]
// Tushuntirish:

// "bat" va "tab" → b,a,t harflaridan iborat (anagramma)
// "tap" va "pat" → t,a,p harflaridan iborat (anagramma)
// "cat" → yolg'iz qoldi (anagrammasi yo'q)
// Funksiya:

// function groupAnagrams(words) {
//     // Kodingizni bu yerga yozing
// }
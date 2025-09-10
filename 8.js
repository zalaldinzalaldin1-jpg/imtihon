function removeKDigits(str) {
    for(let i = 0; i < str.length; i++) {
        if(str[0] == "@"){
            return "hatolik @manamuni hato yozgnsiz"
        }else if(str[length-1] === ". "){
            return "hatolik tochkani hato yozgansiz"
        }
    }
}
console.log(removeKDigits("hello@loremipsum"));
console.log(removeKDigits("hello@lorem.ipsum"));
console.log(removeKDigits("he.llo@loremipsum."));
console.log(removeKDigits("@hello.loremipsum"));
console.log(removeKDigits("@helloloremipsum"));
console.log(removeKDigits("hello.lor@emipsum"));
console.log(removeKDigits("hello@world.com"));

// Email manzilining to'g'ri ekanligini tekshiring.

// Misollar:

// "hello@loremipsum" → false (nuqta yo'q)
// "hello@lorem.ipsum" → true
// "he.llo@loremipsum." → false (oxirida nuqta)
// "@hello.loremipsum" → false (boshida @)
// "@helloloremipsum" → false (boshida @)
// "hello.lor@emipsum" → false (@ dan keyin nuqta yo'q)
// "hello@world.com" → true
// Email qoidalari:

// @ belgisi bo'lishi kerak
// @ dan oldin va keyin ma'lumot bo'lishi kerak
// @ dan keyin nuqta bo'lishi kerak
// Oxirida nuqta bo'lmasligi kerak
// Funksiya:

// function isValidEmail(email) {
//     // Kodingizni bu yerga yozing
// }
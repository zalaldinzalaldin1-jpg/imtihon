function areIsomorphic(str1, str2) {
    
}


// Izomorf nima? Birinchi stringdagi har bir harf ikkinchi stringdagi aniq bir harfga mos kelsa. Masalan: e→a, g→d kabi.

// Misollar:

// "egg" va "add" → true (e→a, g→d)
// "hello" va "salom" → false
// Tushuntirish:

// "egg" da: e→a, g→d (har doim bir xil moslik)
// "hello" da: h→s, e→a, l→l, l→o, o→m
// Lekin l harfi ham 'l' ga ham 'o' ga mos kelmoqchi (xato!)
// Funksiya:

// function areIsomorphic(str1, str2) {
    
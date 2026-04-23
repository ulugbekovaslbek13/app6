// GitHub Daily Code - Day 1
// Raqam topish o'yini

const targetNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess(guess) {
    attempts++;
    if (guess === targetNumber) {
        return `Tabriklayman! Siz ${attempts} urinishda ${targetNumber} sonini topdingiz!`;
    } else if (guess > targetNumber) {
        return "Kichikroq son kiriting...";
    } else {
        return "Kattaroq son kiriting...";
    }
}

// Sinov uchun (Konsolga chiqaradi)
console.log("1 dan 100 gacha bo'lgan son o'ylandi.");
console.log(checkGuess(50)); // Taxminiy tekshirish
let number = 5;

if (number < 6) {
    console.log("Менше");
}    else {
    console.log("Больше");
}

function twoNumbers(a, b) {
    if (a === b) {
        return "Равен";
    } else {
        return "Не равен";
    }
}

console.log(twoNumbers(5, 5))
console.log(twoNumbers(5, 6))

function isEven(number) {
    if (number % 2 === 0) {
        return "Чётный";
    
    } else {
        return "Не чётный";
    }
}

console.log(isEven(8))
console.log(isEven(11))



function evenNumbers(array) {
 let result = []

 for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
        result.push(array[i]);
    }
 }

 return result;
}

let numbersArr = [12, 3, 4, 10, 11];
let arrayNumbers = [21, 23, 24, 25, 53];

console.log(evenNumbers(numbersArr))
console.log(evenNumbers(arrayNumbers))

function findMaxNumber(array) {
    if (array.length === 0) {
        return "es empty";
    } else {
        return Math.max(...array);
    }
}

console.log(findMaxNumber([]))
console.log(findMaxNumber(numbersArr))
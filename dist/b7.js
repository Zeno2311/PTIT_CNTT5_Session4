"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isPrime(num) {
    if (num < 2 || !Number.isInteger(num))
        return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0)
            return false;
    }
    return true;
}
function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$/.test(input)) {
            const numberValue = Number(input);
            console.log(numberValue ** 2);
        }
        else {
            const checkArr = input.match(/([a-zA-Z]+)/g);
            console.log(checkArr);
        }
    }
    if (typeof input === "number") {
        if (isPrime(input)) {
            console.log(`Là số nguyên tố`);
        }
        else {
            console.log(`Không là số nguyên tố`);
        }
    }
    if (typeof input === "boolean") {
        console.log(input ? "Giá trị là True - tiến hành xử lý" : "Giá trị là False - không tiến hành xử lý");
    }
}
processInput("12345");
processInput("abc123");
processInput(29);
processInput(true);

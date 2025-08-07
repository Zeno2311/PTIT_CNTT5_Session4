"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let input;
function handleUnionType(input) {
    if (typeof input === 'number') {
        if (input % 2 === 0) {
            console.log(`Đây là số chẵn`);
        }
        else {
            console.log(`Đây là số lẻ`);
        }
    }
    if (typeof input === 'string') {
        console.log(`output: ${input.length} ký tự`);
    }
}
handleUnionType(10);
handleUnionType("Hello, TypeScript!");

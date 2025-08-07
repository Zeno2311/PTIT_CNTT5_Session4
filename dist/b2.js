"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let score = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sumScore = 0;
score.forEach((value) => {
    sumScore += value;
    return sumScore;
});
sumScore = sumScore / score.length;
console.log(`Điểm trung bình: ${sumScore.toFixed(2)}`);

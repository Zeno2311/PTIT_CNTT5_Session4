let score: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sumScore: number = 0;
score.forEach((value: number) => { 
    sumScore += value;
    return sumScore;
});
sumScore = sumScore / score.length;
console.log(`Điểm trung bình: ${sumScore.toFixed(2)}`);
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let students = [
    { name: "Sơn", age: 20, email: "son@example.com" },
    { name: "Hiếu", age: 22, email: "hieu@example.com" },
    { name: "Chiến", age: 21, email: "chien@example.com" },
    { name: "Thắng", age: 23, email: "thang@example.com" },
    { name: "Kỳ Lừa", age: 19, email: "ky_lua@example.com" },
];
function displayStudents(students) {
    students.forEach((student) => {
        console.log(`Tôi tên là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}`);
    });
}
displayStudents(students);

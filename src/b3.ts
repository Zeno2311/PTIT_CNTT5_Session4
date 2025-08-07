type Student = {
  name: string;
  age: number;
  email: string;
}[];

let students: Student = [
  { name: "Sơn", age: 20, email: "son@example.com" },
  { name: "Hiếu", age: 22, email: "hieu@example.com" },
  { name: "Chiến", age: 21, email: "chien@example.com" },
  { name: "Thắng", age: 23, email: "thang@example.com" },
  { name: "Kỳ Lừa", age: 19, email: "ky_lua@example.com" },
];

function displayStudents(students: Student): void {
  students.forEach((student) => {
    console.log(
      `Tôi tên là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}`
    );
  });
}
displayStudents(students);

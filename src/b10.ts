type Student = {
  readonly studentId: string;
  name: string;
  email: string;
  hasCompleted: boolean;
  finalScore?: number;
};

type Course = {
  courseId: string;
  title: string;
  instructor: string;
  students: Student[];
  isActive: boolean;
};

type CourseManger = {
  schoolName: string;
  year: number;
  courses: Course[];
};

function getCompletedStudents(course: Course): Student[] {
//   let students: Student[] = course.students;
//   let finishStudents: Student[] = students.filter((student) => student.hasCompleted
// //     {
// //     if (student.hasCompleted === true) {
// //       return true;
// //     }
// //     return false;
// //   }
// );
    return course.students.filter((student) => student.hasCompleted);
}

function calculateAverageScore(course: Course): number | null {
    // B1: lọc các sinh viên có điểm
    let studentWithScore: Student[] = course.students.filter(
        (student) => typeof student.finalScore === "number"
    )
    // B2: Nếu không có sinh viên nào thì trả về null
    if (studentWithScore.length === 0) {
        return null;
    }
    // B3: Tính tổng điểm của các sinh viên có điểm
    let totalScore: number = studentWithScore.reduce(
        (total, student) => total + (student.finalScore || 0),
        0
    );
    // B4: tính điểm trung bình
    let averageScore: number = totalScore / studentWithScore.length;
    // B5: Trả về kết quả
    return averageScore;
}

// function printCourseReport(manager: CourseManager): void {
//     manager.forEach((course, index) => {
//         console.log(`${index + 1}. Khóa: ${course.title} (GV: ${})`);
        
//     })
// }

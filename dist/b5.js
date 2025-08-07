"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let staff = {
    name: "John Doe",
    age: 30,
    employeeId: "E123",
    department: "HR"
};
function printStaffInfo(staff) {
    console.log(`Name: ${staff.name}`);
    console.log(`Age: ${staff.age}`);
    console.log(`Employee ID: ${staff.employeeId}`);
    console.log(`Department: ${staff.department}`);
}
printStaffInfo(staff);

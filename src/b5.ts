type Person = {
    name: string;
    age: number;
}

type Employee = {
    employeeId: string;
    department: string;
}

type StaffMember = Person & Employee;

let staff : StaffMember = {
    name: "John Doe",
    age: 30,
    employeeId: "E123",
    department: "HR"
};

function printStaffInfo(staff: StaffMember): void {
    console.log(`Name: ${staff.name}`);
    console.log(`Age: ${staff.age}`);
    console.log(`Employee ID: ${staff.employeeId}`);
    console.log(`Department: ${staff.department}`);
}
printStaffInfo(staff);

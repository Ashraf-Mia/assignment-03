const studentIntroduction = (student) => {
  const keys = Object.keys(student);
  if (
    typeof student !== "object" ||
    !keys.includes("name") ||
    !keys.includes("age") ||
    !keys.includes("course")
  ) {
    return "Invalid";
  }
  return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;
};
const students = { name: "Rafi", age: 18, course: "JavaScript" };
// const students = "student";
console.log(studentIntroduction(students));

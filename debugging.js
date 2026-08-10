/* Find and fix every bug. Do not change the function name. */
function generateLeaderboard(students) {
  if (!Array.isArray(students)) {
    return "Invalid";
  }

  if (students.length === 0) {
    return "Invalid";
  }

  if (
    students.some(
      (u) =>
        typeof u !== "object" ||
        !u.hasOwnProperty("name") ||
        !u.hasOwnProperty("score") ||
        typeof u.score !== "number",
    )
  ) {
    return "Invalid";
  }
  const qualified = students.filter((student) => student.score >= 70);

  const names = qualified.map(({ name }) => {
    return name.toUpperCase();
  });

  return names.slice(0, 3);
}

// const students = [
//   { name: "Rafi", score: 90 },
//   { name: "Sadia", score: 65 },
//   { name: "Karim", score: 85 },
//   { name: "Nafis", score: 75 },
// ];
// // const students = [{ name: "Rafi", score: "90" }];
// console.log(generateLeaderboard(students));

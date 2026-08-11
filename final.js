//Problem-01: Student Introduction Generator
const studentIntroduction = (student) => {
  if (typeof student !== "object" || student === null) {
    return "Invalid";
  }

  const keys = Object.keys(student);

  if (
    !keys.includes("name") ||
    !keys.includes("age") ||
    !keys.includes("course")
  ) {
    return "Invalid";
  }

  return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;
};

//Problem-02: Active User Filter
const filterActiveUsers = (users) => {
  if (!Array.isArray(users) || users.length === 0) {
    return "Invalid";
  }

  if (
    users.some(
      (u) =>
        typeof u !== "object" || u === null || !u.hasOwnProperty("isActive"),
    )
  ) {
    return "Invalid";
  }
  const activeUser = users.filter((user) => user.isActive);
  return activeUser;
};

//Problem-03: Trending Hashtag Counter
const countHashtags = (caption) => {
  if (typeof caption !== "string") {
    return "Invalid";
  }
  const allWords = caption.split(" ");
  const hashtagWords = allWords.filter((tag) => tag.startsWith("#"));

  let longestCaption = "";

  hashtagWords.forEach((element) => {
    const capWord = element.slice(1);

    if (capWord.length > longestCaption.length) {
      longestCaption = capWord;
    }
  });
  const result = {
    hashtagCount: hashtagWords.length,
    longestTag: longestCaption,
  };
  return result;
};

//Problem-04: Bonus Score Calculator
function bonusScore(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return "Invalid";
  }

  if (scores.some((item) => typeof item !== "number")) {
    return "Invalid";
  }
  const numberArr = scores.map((num) => num + 10);

  const total = numberArr.reduce((acc, current) => {
    return acc + current;
  }, 0);
  return total;
}

//Problem-05: Debugging Challenge - AI Leaderboard Generator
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
        u === null ||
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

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
// // const scoresNumber = [80, 65, 90, 75];
// const scoresNumber = [80, "90", 70];
// console.log(bonusScore(scoresNumber));

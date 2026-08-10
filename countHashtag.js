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
// const input = "Loving this weather today #sunny #vibes #weekend";
// // const input = ["#fun"];
// console.log(countHashtags(input));

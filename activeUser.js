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

// const allUsers = [{ name: "A" }];
// const allUsers = [
//   { name: "A", isActive: true },
//   { name: "B", isActive: false },
// ];

// console.log(filterActiveUsers(allUsers));

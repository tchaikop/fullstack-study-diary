export const levelList = [
  {
    levelId: 1,
    name: "완전 쉬움",
    emoji: "😄",
    color: "#64c964",
  },
  {
    levelId: 2,
    name: "쉬움",
    emoji: "🙂",
    color: "#9dd772",
  },
  {
    levelId: 3,
    name: "보통",
    emoji: "😐",
    color: "#fdce17",
  },
  {
    levelId: 4,
    name: "어려움",
    emoji: "😟",
    color: "#fd8446",
  },
  {
    levelId: 5,
    name: "매우 어려움",
    emoji: "🤯",
    color: "#fd565f",
  },
];

export const getLevelData = (levelId) => {
  return levelList.find((item) => String(item.levelId) === String(levelId));
};

export const getFormattedDate = (targetDate) => {
  let year = targetDate.getFullYear();
  let month = targetDate.getMonth() + 1;
  let date = targetDate.getDate();

  if (month < 10) month = `0${month}`;
  if (date < 10) date = `0${date}`;

  return `${year}-${month}-${date}`;
};
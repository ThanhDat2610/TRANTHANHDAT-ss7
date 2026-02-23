let players = [];
let goals = [];

function addPlayer(name, goal) {
  players.push(name);
  goals.push(Number(goal));
  console.log("Đã thêm " + name + " thành công.");
}

function showSquad() {
  if (players.length === 0) {
    console.log("Danh sách đội bóng đang trống.");
    return;
  }

  for (let i = 0; i < players.length; i++) {
    console.log(i + 1 + ". " + players[i] + " - " + goals[i] + " bàn");
  }
}

const getTotalGoals = function () {
  let sum = 0;
  for (let i = 0; i < goals.length; i++) {
    sum += goals[i];
  }
  return sum;
};

function findMostGoals(goalsArray) {
  if (goalsArray.length === 0) return 0;

  let max = goalsArray[0];
  for (let i = 1; i < goalsArray.length; i++) {
    if (goalsArray[i] > max) {
      max = goalsArray[i];
    }
  }
  return max;
}

let choice;

do {
  choice = prompt(
    "--- QUẢN LÝ ĐỘI BÓNG ---\n" +
      "1. Nhập cầu thủ mới\n" +
      "2. Xem danh sách đội hình\n" +
      "3. Xem thành tích toàn đội\n" +
      "4. Tìm Vua phá lưới\n" +
      "0. Thoát\n\n" +
      "Người dùng chọn:",
  );

  switch (choice) {
    case "1":
      let name = prompt("Nhập tên:");
      let goal = prompt("Nhập số bàn thắng:");
      addPlayer(name, goal);
      break;

    case "2":
      showSquad();
      break;

    case "3":
      let total = getTotalGoals();
      console.log("Tổng số bàn thắng của cả đội là: " + total + " bàn.");
      break;

    case "4":
      let maxGoals = findMostGoals(goals);
      if (maxGoals === 0 && goals.length === 0) {
        console.log("Chưa có dữ liệu.");
      } else {
        let index = goals.indexOf(maxGoals);
        console.log(
          "Vua phá lưới hiện tại: " +
            players[index] +
            " - " +
            maxGoals +
            " bàn.",
        );
      }
      break;

    case "0":
      console.log("Đã thoát chương trình.");
      break;

    default:
      console.log("Lựa chọn không hợp lệ.");
  }
} while (choice !== "0");

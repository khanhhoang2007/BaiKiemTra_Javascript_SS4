let n = prompt("Nhập số nguyên dương bất kì: ");
if (n % 2 == 0) {
  console.log(n, "là số chẵn.");
} else {
  console.log(n, "là số lẻ.");
}

if (n > 0) {
  console.log(n, "là số dương");
  for (let i = 0; i <= n; i++)
    console.log("các số từ 1 đến", n + " " + "là: ", i);
} else {
  console.log(n, "bé hơn hoặc bằng 0, số không hợp lệ");
}

let number = prompt("Nhập các số từ 1 > 50:");
if (number < 1 || number > 50) {
  while (number < 1 || number > 50) {
    alert("Yêu cầu nhập lại!!");
    let number = prompt("Nhập các số từ 1 > 50:");
  }
} else {
  alert("Nhập thành công");
}
if (number % 3 == 0) {
  console.log("Fizz");
} else if (number % 5 == 0) {
  console.log("Buzz");
} else if (number % 3 == 0 && number % 5 == 0) {
  console.log("FizzBuzz");
}

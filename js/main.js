document.getElementById("button-salary").onclick = function () {
  let workingDaysInput = document.getElementById("workingDays").value;
  let basicSalaryInput = document.getElementById("basicSalary").value;
  let workingDays = Number(workingDaysInput);
  let basicSalary = Number(basicSalaryInput);

  let totalSalary = workingDays * basicSalary;
  document.getElementById(
    "result-salary"
  ).innerHTML = `Tổng lương nhân viên: ${totalSalary} VND`;
};

// bài tập 2 tính giá trị trung bình
// input: người dung nhập 5 số thực
// output: giá trị trung bình tổng 5 số người dùng nhập chia cho 5
// process:
document.getElementById("button-average").onclick = function () {
    let number1Input = document.getElementById("nhapGiaTri1").value;
    let number2Input = document.getElementById("nhapGiaTri2").value;
    let number3Input = document.getElementById("nhapGiaTri3").value;
    let number4Input = document.getElementById("nhapGiaTri4").value;
    let number5Input = document.getElementById("nhapGiaTri5").value;
    let number1 = Number(number1Input);
    let number2 = Number(number2Input);
    let number3 = Number(number3Input);
    let number4 = Number(number4Input);
    let number5 = Number(number5Input);
    let averageValue = (number1 + number2 + number3 + number4 + number5) / 5;
    document.getElementById(
      "result-average"
    ).innerHTML = `Giá trị trung bình là: ${averageValue}`;
  }

  // Bài 3: USD -> VND

document.getElementById("button-convert").onclick = function () {
  let usdInput = document.getElementById("usdAmount").value;
  let usdAmount = Number(usdInput);

  const EXCHANGE_RATE = 23500;
  let vndAmount = usdAmount * EXCHANGE_RATE;

  let resultConvertDiv = document.getElementById("result-convert");
  resultConvertDiv.innerHTML = `USD -> VND: ${vndAmount} VND`;
};

// Bài 4: Tính diện tích, chu vi hình chữ nhật
document.getElementById("button-hinhChuNhat").onclick = function () {
    let widthInput = document.getElementById("widthInput").value;
    let heightInput = document.getElementById("heightInput").value;
    let width = Number(widthInput);
    let height = Number(heightInput);

    let dienTich = width * height;
    let chuVi = (width + height) * 2;
    
    let resultHinhChuNhatDiv = document.getElementById("result-hinhChuNhat");
    resultHinhChuNhatDiv.innerHTML = `Diện tích: ${dienTich} - Chu vi: ${chuVi}`;
}
  // bài 5: Tính tổng 2 ký số
document.getElementById("button-tongHaiSo").onclick = function() {
    var e = document.getElementById("twoDigitNumber").value
      , t = Math.floor(e / 10)
      , n = e % 10;
    document.getElementById("result-tongHaiSo").innerHTML = t + n
}
;
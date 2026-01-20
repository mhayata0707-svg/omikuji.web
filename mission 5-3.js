function omikujishow() {
  var number1 = Math.random();
  var number2 = number1 * 3;
  var number = Math.floor(number2);

  var message = "";

  if (number == 0) {
    message = "大吉";
  } else if (number == 1) {
    message = "中吉";
  } else {
    message = "小吉";
  }


  var object = document.getElementById("omikuji");
  object.innerText = message;
}
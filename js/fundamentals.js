const birthyear = prompt("Enter birthyear: ");

if (birthyear >= 1946 && birthyear <= 1964) {
  alert("You are baby boomers");
} else if (birthyear >= 1965 && birthyear <= 1980) {
  alert("You are a gen x");
} else if (birthyear >= 1981 && birthyear <= 1996) {
  alert("You are a millennials");

  const answer = prompt("are you single?");

  if (answer === "yes") {
    alert("please get married");
  } else {
    alert("congratulation");
  }
} else if (birthyear >= 1997 && birthyear <= 2012) {
  alert("You are a gen z");
}

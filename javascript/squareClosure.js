function makeSquareClosure() {
  function square(n) {
    return n * n;
  }

  return function (value) {
    const result = square(value);
    document.getElementById("output").innerHTML =
      `Square of ${value} is ${result}`;
  };
}

const squareIt = makeSquareClosure();

document.getElementById("btnSquare").addEventListener("click", () => {
  const input = parseFloat(document.getElementById("numInput").value);
  if (!isNaN(input)) {
    squareIt(input);
  } else {
    alert("Please enter a valid number.");
  }
});
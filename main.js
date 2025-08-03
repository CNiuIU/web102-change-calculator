// Write your JavaScript here
document.getElementById("calculate-change").addEventListener("click", function () {
  const amountDue = parseFloat(document.getElementById("amount-due").value);
  const amountReceived = parseFloat(document.getElementById("amount-received").value);
  //parsefloat handles empty,symbols,alphabet input (shows NaN not a number)
if (isNaN(amountDue) || isNaN(amountReceived)) {
  alert("Please enter valid amounts in both fields.");
  return;
}
//displays popup, shows message, pauses code

  let change = Math.round((amountReceived - amountDue) * 100); // in cents
//calculates the amount of change due, in cents, 
// and rounds it to the nearest whole number if repeating
  if (change < 0) {
    alert("Customer has not provided enough money.");
    return;
  }

  const denominations = {
    twenty: 2000,
    ten: 1000,
    five: 500,
    two: 200,
    one: 100
  };

  let remaining = change;

  const twenty = Math.floor(remaining / denominations.twenty);
  remaining %= denominations.twenty;

  const ten = Math.floor(remaining / denominations.ten);
  remaining %= denominations.ten;

  const five = Math.floor(remaining / denominations.five);
  remaining %= denominations.five;

  const two = Math.floor(remaining / denominations.two);
  remaining %= denominations.two;

  const one = Math.floor(remaining / denominations.one);
  remaining %= denominations.one;

  const quarters = Math.floor(remaining / 25);
  remaining %= 25;

  const dimes = Math.floor(remaining / 10);
  remaining %= 10;

  const nickels = Math.floor(remaining / 5);
  remaining %= 5;

  const pennies = remaining;

  // Output dollar bills
  document.getElementById("twenty-output").textContent = twenty;
  document.getElementById("ten-output").textContent = ten;
  document.getElementById("five-output").textContent = five;
  document.getElementById("two-output").textContent = two;
  document.getElementById("one-output").textContent = one;
  

const totalDollars = (20 * twenty) + (10 * ten) + (5 * five) + (2 * two) + (1 * one);
document.getElementById("dollars-output").textContent = totalDollars;

  // Output coins
  document.getElementById("quarters-output").textContent = quarters;
  document.getElementById("dimes-output").textContent = dimes;
  document.getElementById("nickels-output").textContent = nickels;
  document.getElementById("pennies-output").textContent = pennies;
});



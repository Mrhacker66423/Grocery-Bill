const sugarQty = document.querySelector("#sugarQty");
const milkQty = document.querySelector("#milkQty");
const riceQty = document.querySelector("#riceQty");
const oilQty = document.querySelector("#oilQty");
const totalText = document.querySelector("#total");

function calculateBill() {
  const sugarTotal = Number(sugarQty.value) * 165;
  const milkTotal = Number(milkQty.value) * 290;
  const riceTotal = Number(riceQty.value) * 380;
  const oilTotal = Number(oilQty.value) * 520;

  const grandTotal = sugarTotal + milkTotal + riceTotal + oilTotal;
  totalText.innerHTML = "<b>"+grandTotal+"</b>";
}
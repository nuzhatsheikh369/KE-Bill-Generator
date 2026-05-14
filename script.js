function generateBill() {

  let name = document.getElementById("name").value;
  let units = parseFloat(document.getElementById("units").value);

  if(name === "" || units === "") {
    alert("Please fill all fields");
    return;
  }

  let perUnit = 18;
  let bill = units * perUnit;
  let tax = bill * 0.17;
  let total = bill + tax;

  document.getElementById("customerName").innerText = name;
  document.getElementById("totalUnits").innerText = units;
  document.getElementById("unitPrice").innerText = perUnit;
  document.getElementById("tax").innerText = tax.toFixed(2);
  document.getElementById("totalBill").innerText = total.toFixed(2);

  document.getElementById("billBox").style.display = "block";
}
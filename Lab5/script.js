function splitBill() {
  let billamount = parseFloat(document.getElementById("billAmount").value);
  let ppl_count = parseInt(document.getElementById("peopleCount").value);
  let disc_perc = parseFloat(document.getElementById("discountPercent").value) || 0;
  let tip_perc = parseFloat(document.getElementById("tipPercent").value) || 0;

  if (isNaN(billamount) || isNaN(ppl_count)) {
    alert("Bill amount and number of people cannot be blank.");
    return;
  }
  if (billamount <= 0 || ppl_count <= 0) {
    alert("Bill amount and number of people must be greater than 0.");
    return;
  }

  let discountedAmount = (billamount * (disc_perc / 100));

  let tipAmount = (billamount - discountedAmount) * (tip_perc / 100);

  let totalWithTip = billamount - discountedAmount + tipAmount;

  let per_Person = totalWithTip / ppl_count;

  document.getElementById("discountedAmount").textContent = discountedAmount.toFixed(2);
  document.getElementById("totalTip").textContent = tipAmount.toFixed(2);
  document.getElementById("totalWithTip").textContent = totalWithTip.toFixed(2);
  document.getElementById("perPerson").textContent = per_Person.toFixed(2);

  document.getElementById("resultBox").style.display = "block";
}

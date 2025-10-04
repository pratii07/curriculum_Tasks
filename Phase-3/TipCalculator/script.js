function calculateTip() {
    const bill = parseFloat(document.getElementById("bill").value);
    const tipPercent = parseFloat(document.getElementById("tip").value);
    const people = parseInt(document.getElementById("people").value);

    if (isNaN(bill) || isNaN(tipPercent) || isNaN(people) || people <= 0) {
    document.getElementById("result").textContent = "Please enter valid numbers!";
    return;
    }

    const tip = (bill * tipPercent) / 100;
    const total = bill + tip;
    const perPerson = total / people;

    document.getElementById("result").textContent =
    `Tip: ₹ ${tip.toFixed(2)} | Total: ₹ ${total.toFixed(2)} | Per Person: ₹ ${perPerson.toFixed(2)}`;
}
// Static currency rates (JSON object)
const rates = {
    INR: 1,
    USD: 83,
    EUR: 90,
    GBP: 105
};

const from = document.getElementById("fromCurrency");
const to = document.getElementById("toCurrency");

// Populate dropdowns
for (let currency in rates) {
    from.innerHTML += `<option value="${currency}">${currency}</option>`;
    to.innerHTML += `<option value="${currency}">${currency}</option>`;
}

from.value = "USD";
to.value = "INR";

// Convert currency
function convert() {
    const amount = document.getElementById("amount").value;

    if (amount === "" || amount <= 0) {
        document.getElementById("result").innerText = "Please enter a valid amount";
        return;
    }

    const converted =
        (amount * rates[to.value]) / rates[from.value];

    document.getElementById("result").innerText =
        `${amount} ${from.value} = ${converted.toFixed(2)} ${to.value}`;
}


// Swap currencies
function swap() {
    [from.value, to.value] = [to.value, from.value];
}

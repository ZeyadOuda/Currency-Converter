
const amountInput = document.getElementById("amount");

const fromCurrency = document.getElementById("fromCurrency");

const toCurrency = document.getElementById("toCurrency");

const convertButton = document.getElementById("convertButton");

const result = document.getElementById("result");

const updateDate = document.getElementById("updateDate");


// Fixed exchange rates based on USD

const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 150,
    CAD: 1.36,
    AUD: 1.52,
    EGP: 50,
    SAR: 3.75
};


function convertCurrency() {

    const amount = Number(amountInput.value);

    const from = fromCurrency.value;

    const to = toCurrency.value;


    if (
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        result.textContent = "Please enter a valid amount!";

        updateDate.textContent = "";

        return;

    }


    if (from === to) {

        result.textContent =
            amount.toFixed(2) + " " + to;

        updateDate.textContent = "No conversion needed.";

        return;

    }


    const amountInUSD = amount / exchangeRates[from];

    const convertedAmount = amountInUSD * exchangeRates[to];


    result.textContent =
        convertedAmount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + " " + to;


    updateDate.textContent = "Using fixed exchange rates";

}


convertButton.addEventListener("click", convertCurrency);

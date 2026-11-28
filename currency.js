
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const convertButton = document.getElementById("convertButton");
const result = document.getElementById("result");
const updateDate = document.getElementById("updateDate");

const API_URL = "https://api.frankfurter.dev/v2";


async function loadCurrencies() {

    try {

        const response = await fetch(`${API_URL}/currencies`);

        if (!response.ok) {
            throw new Error("Could not load currencies.");
        }

        let currencies = await response.json();

        currencies = currencies.filter(function(currency) {
            return currency.type === "currency";
        });

        currencies.sort(function(a, b) {
            return a.iso_code.localeCompare(b.iso_code);
        });

        fromCurrency.innerHTML = "";
        toCurrency.innerHTML = "";

        currencies.forEach(function(currency) {

            const option1 = document.createElement("option");
            const option2 = document.createElement("option");

            option1.value = currency.iso_code;
            option1.textContent =
                currency.iso_code + " - " + currency.name;

            option2.value = currency.iso_code;
            option2.textContent =
                currency.iso_code + " - " + currency.name;

            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);

        });

        fromCurrency.value = "USD";
        toCurrency.value = "SAR";

        fromCurrency.disabled = false;
        toCurrency.disabled = false;
        convertButton.disabled = false;

    } catch (error) {

        fromCurrency.innerHTML =
            '<option value="">Failed to load currencies</option>';

        toCurrency.innerHTML =
            '<option value="">Failed to load currencies</option>';

        result.textContent = "Could not load currencies.";

        console.log(error);

    }

}


async function convertCurrency() {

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

    if (!from || !to) {

        result.textContent = "Please select currencies!";
        return;

    }

    if (from === to) {

        result.textContent =
            amount.toLocaleString("en-US") + " " + to;

        updateDate.textContent = "No conversion needed.";

        return;

    }

    convertButton.disabled = true;
    result.textContent = "Loading...";
    updateDate.textContent = "";

    try {

        const response = await fetch(
            `${API_URL}/rate/${from}/${to}`
        );

        if (!response.ok) {
            throw new Error("Exchange rate is not available.");
        }

        const data = await response.json();

        if (typeof data.rate !== "number" || !Number.isFinite(data.rate)) {
            throw new Error("Invalid exchange rate.");
        }

        const convertedAmount = amount * data.rate;

        result.textContent =
            convertedAmount.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + " " + to;

        updateDate.textContent =
            "Last updated: " + data.date;

    } catch (error) {

        result.textContent = "Conversion not available!";

        updateDate.textContent =
            "Please try another currency pair.";

        console.log(error);

    } finally {

        convertButton.disabled = false;

    }

}


convertButton.addEventListener("click", convertCurrency);

loadCurrencies();

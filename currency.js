
async function convertCurrency() {

    let amount = Number(document.getElementById("amount").value);

    let from = document.getElementById("fromCurrency").value;

    let to = document.getElementById("toCurrency").value;

    let result = document.getElementById("result");

    let updateDate = document.getElementById("updateDate");

    if (document.getElementById("amount").value === "" ||
        !Number.isFinite(amount) || amount <= 0) {

        result.textContent = "Please enter a valid amount!";
        updateDate.textContent = "";
        return;
    }

    result.textContent = "Loading...";

    try {

        if (from === to) {

            result.textContent = amount + " " + to;
            updateDate.textContent = "No conversion needed.";
            return;

        }

        let response = await fetch(
            `https://api.frankfurter.dev/v2/rate/${from}/${to}`
        );

        if (!response.ok) {
            throw new Error("Currency not available");
        }

        let data = await response.json();

        let convertedAmount = amount * data.rate;

        result.textContent =
            convertedAmount.toFixed(2) + " " + to;

        updateDate.textContent =
            "Last updated: " + data.date;

    }

    catch (error) {

        result.textContent = "Something went wrong!";

        updateDate.textContent =
            "Please check your internet connection.";

    }

}

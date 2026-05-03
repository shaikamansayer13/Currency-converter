const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");

const currencies = ["USD", "INR", "EUR", "GBP", "AED"];

currencies.forEach((cur) => {
  const option1 = document.createElement("option");
  option1.value = cur;
  option1.text = cur;
  fromCurrency.appendChild(option1);
  const option2 = document.createElement("option");
  option2.value = cur;
  option2.text = cur;
  toCurrency.appendChild(option2);
});

async function convertCurrency() {
  let amt = amount.value;
  let fromCur = fromCurrency.value;
  let toCur = toCurrency.value;

  if (amt === "" || isNaN(amt)) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  try {
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${fromCur}`,
    );
    const data = await response.json();
    const rate = data.rates[toCur];
    const convertedAmount = (amt * rate).toFixed(2);
    result.textContent = `${amt} ${fromCur} = ${convertedAmount} ${toCur}`;
  } catch (error) {
    result.textContent = "Error occurred while fetching exchange rates.";
  }
}

document.getElementById("convert").addEventListener("click", convertCurrency);


document.getElementById("swap").addEventListener("click", () => {
  let temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
});

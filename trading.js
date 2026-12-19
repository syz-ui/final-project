
let buyPrice = document.querySelector("#buy-price");
let sellPrice = document.querySelector("#sell-price");
let result = document.querySelector("#result");
let tradeButton = document.querySelector("#calculate-button");

function calculateTrade() {
    let buy = Number(buyPrice.value);
    let sell = Number(sellPrice.value);
    if (buy <= 0 || sell <= 0 ||
        !Number.isFinite(buy) || !Number.isFinite(sell)) {
        result.value = "Please enter valid prices.";
        return;
    }
    let change = (sell - buy) / buy * 100;
    let signal;
    if (change <= -20) {
        signal = "SELL - Stop Loss";
    } else if (change >= 30) {
        signal = "SELL - Take Profit";
    } else if (change >= 10 && change <= 20) {
        signal = "BUY";
    } else {
        signal = "HOLD";
    }
    result.value =
        "Price Change: " + change.toFixed(2) + "%\n" +
        "Trading Signal: " + signal;
}

tradeButton.addEventListener("click", calculateTrade);

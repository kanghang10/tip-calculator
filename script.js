const billAmount = document.getElementById('billAmount');
const tipPercent = document.getElementById('tipPercentage');
const buttonElement = document.getElementById('calculateButton');
const result = document.getElementById('result');


buttonElement.addEventListener('click', () => {
        calculation();
});

function calculation () {
    let total = 0;
    const bill = Number(billAmount.value);
    const tip = Number(tipPercent.value);

    total = (bill + bill * (tip / 100));

    result.innerHTML = `${total.toFixed(2)}`;
}
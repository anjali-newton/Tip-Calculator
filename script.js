function calc() {
    const billValue = document.getElementById("bill").value;
    const tipValue = document.getElementById("tip").value;
    const totalSpan = document.getElementById("total");
    const result = billValue * (1 + tipValue / 100);
    totalSpan.textContent = result.toFixed(2);
}

function onBtnInterestClicked() {
    let principal = parseFloat(document.getElementById("inp-principal").value);
    let rate = parseFloat(document.getElementById("inp-rate").value);
    let compounded = parseFloat(document.getElementById("inp-compounded").value);
    let year = parseFloat(document.getElementById("inp-years").value);

    let money = principal * ((1 + (rate / compounded)) ** (compounded * year));

    let output = `The total money you owe after ${year} years is ${money}`;

    document.getElementById("result").innerText = output;
}


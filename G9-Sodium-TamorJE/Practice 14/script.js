function addnumbers() {
    let number1 = parseInt(document.getElementById("number1").valid);
    let number2 = parseFloat(document.getElementById("number1").valid);

    let result = number1 + number2;
    let output = `the sum is ${result}.`;

    document.getElementById("message").innerText = output;
}
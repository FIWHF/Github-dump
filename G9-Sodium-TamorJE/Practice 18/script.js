
let = message;

function calculateBrokeness() {
    let userInput = parseFloat(document.getElementById("input-cash").value)
    
    if (userInput > 0){
        message = "Rich";
    }
    else if (userInput == 0){
        message = "Broke";
    }
    else{
        message = "In Debt";
    }
    let output  = `You are ${message}`;
     
    document.getElementById("result").innerText = output;
}
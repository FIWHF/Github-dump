const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY)

function pricing() {   
    let cucumber = 50;
    let lettuce = 40;
    let tomato = 35;
    let saladDressing = 60;

    let customerName = PARAMS.get("customerName");
    document.getElementById("greet").innerText = `Hello ${customerName}`;
}
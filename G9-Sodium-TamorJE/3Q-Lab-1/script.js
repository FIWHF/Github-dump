function calculateRKE(){
let constantSpeed = (2.9978 * (10**8))
let veclocityInput = parseFloat(document.getElementById("velociy-input").value);
let massInput = parseFloat(document.getElementById("mass-input").value);

let kineticEnergy = (massInput * (constantSpeed**2)) / (Math.sqrt(1/(1-((veclocityInput**2)/(constantSpeed**2)))));
let output = `The total RKE is ${kineticEnergy}`;

document.getElementById("result").innerText = output;
}

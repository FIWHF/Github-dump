function calculateVolumeOfSphere() {
    let radius = parseFloat(document.getElementById("input-radius").value)
    let volume =

    let output = `The volume of the sphere is ${volume}`;
    document.getElementById("sphere-result").innerText = output;
}
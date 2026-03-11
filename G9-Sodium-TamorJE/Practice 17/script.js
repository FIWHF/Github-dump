var currentTime = 0;

var Time = setInterval(
    () => updateTime(),
    100
)

function updateTime() {
    currentTime =+ 0.1;
    document.getElementById("timer").innerText = currentTime;
}
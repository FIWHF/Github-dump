function yourUsername() {
    localStorage.getItem("username");
    document.getElementById("greetings").innerText = `Hello $(username)`;

}
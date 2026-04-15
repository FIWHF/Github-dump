function saveUsername() {
    let username = document.forms["player-form"]["username"].value;  
    localStorage.setItem("username", username);

}
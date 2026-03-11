function validateFormPls() {
    let username = document.forms["SUFS"]["InputUser"].value
    if (username.trim() === ""){
        alert("Username must be filled.");
        return false;
    }

    return true;

}
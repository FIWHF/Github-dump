function validateFormPls() {
    let username = document.forms["formGrades"]["studentName"].value
    document.forms["formGrades"]["studentName"].value = studentName.trim();
    if (username.trim() === ""){
        alert("Username must be filled.");
        return false;
    }

    return true;
}
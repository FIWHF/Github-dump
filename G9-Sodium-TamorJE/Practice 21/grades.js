const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY)

function processData() {
    let studentName = PARAMS.get("studentName");
    document.getElementById("greet").innerText = `Hello ${studentName}`;
    
    let studentGrade = PARAMS.get("previousGrade");
    document.getElementById("previousGrade").innerText = `Your Previous Grade is: ${studentGrade}`;

    let student1Grade = PARAMS.get("tentativeGrade");
    document.getElementById("tentativeGrade").innerText = `Your Tentative Grade is: ${student1Grade}`;

    let result = ((1/3) * studentGrade) + ((2/3) * student1Grade);
    if(result >= 1 && result < 1.126){
        result = "1.00";
    } else if (result >= 1.126 && result < 1.376){
        result = "1.25";
    } else if (result >= 1.376 && result < 1.626){
        result = "1.50";
    } else if (result >= 1.626 && result < 1.876){
        result = "1.75";
    } else if (result >= 1.876 && result < 2.126){
        result = "2.00"
    }
    document.getElementById("result").innerText = `Your Final Grade is ${result}`;
}

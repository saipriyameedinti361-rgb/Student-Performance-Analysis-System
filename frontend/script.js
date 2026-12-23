
function checkPerformance() {

    // Get student name
    let name = document.getElementById("studentName").value;

    // Get student marks
    let marks = Number(document.getElementById("marks").value);

    // Get result section
    let result = document.getElementById("result");

    // Check input values
    if (name.trim() === "" || document.getElementById("marks").value === "") {
        result.innerHTML = "Please enter student name and marks.";
        return;
    }

    // Validate marks
    if (marks < 0 || marks > 100) {
        result.innerHTML = "Please enter marks between 0 and 100.";
        return;
    }

    // Analyse performance
    let performance;

    if (marks >= 90) {
        performance = "Excellent Performance!";
    }
    else if (marks >= 75) {
        performance = "Very Good Performance!";
    }
    else if (marks >= 60) {
        performance = "Good Performance!";
    }
    else if (marks >= 40) {
        performance = "Average Performance!";
    }
    else {
        performance = "Needs Improvement.";
    }

    // Display result
    result.innerHTML =
        "Student Name: " + name +
        "<br>Marks: " + marks +
        "<br>Performance: " + performance;
}

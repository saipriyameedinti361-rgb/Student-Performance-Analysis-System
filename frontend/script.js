
function analysePerformance() {

    // Get student details
    let name = document.getElementById("studentName").value;
    let roll = document.getElementById("rollNumber").value;

    // Get subject marks
    let java = Number(document.getElementById("java").value);
    let python = Number(document.getElementById("python").value);
    let dbms = Number(document.getElementById("dbms").value);
    let maths = Number(document.getElementById("maths").value);
    let networks = Number(document.getElementById("networks").value);

    // Check empty fields
    let fields = ["java", "python", "dbms", "maths", "networks"];

    if (name.trim() === "" || roll.trim() === "") {
        alert("Please enter student name and roll number.");
        return;
    }

    for (let field of fields) {
        let value = document.getElementById(field).value;

        if (value === "" || Number(value) < 0 || Number(value) > 100) {
            alert("Please enter valid marks between 0 and 100 for all subjects.");
            return;
        }
    }

    // Calculate total and average
    let total = java + python + dbms + maths + networks;
    let average = total / 5;
    let percentage = (total / 500) * 100;

    // Calculate grade
    let grade;

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 40) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Display results
    document.getElementById("studentDetails").innerHTML =
        "Student Name: " + name + "<br>Roll Number: " + roll;

    document.getElementById("total").innerHTML =
        "Total Marks: " + total + " / 500";

    document.getElementById("average").innerHTML =
        "Average: " + average.toFixed(2) +
        "<br>Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("grade").innerHTML =
        "Grade: " + grade;

    // Show dashboard
    document.getElementById("dashboard").style.display = "block";
}


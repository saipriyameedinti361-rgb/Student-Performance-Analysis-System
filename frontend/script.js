


let performanceChart = null;

function analysePerformance() {

    // Get student information
    let name = document.getElementById("studentName").value.trim();
    let roll = document.getElementById("rollNumber").value.trim();

    if (name === "" || roll === "") {
        alert("Please enter student name and roll number.");
        return;
    }

    // Subject details
    let subjects = [
        { name: "Java", id: "java" },
        { name: "Python", id: "python" },
        { name: "DBMS", id: "dbms" },
        { name: "Mathematics", id: "maths" },
        { name: "Computer Networks", id: "networks" }
    ];

    let marks = [];

    // Validate marks
    for (let subject of subjects) {

        let input = document.getElementById(subject.id);
        let value = input.value;

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            alert("Enter valid marks between 0 and 100 for " + subject.name);
            input.focus();
            return;
        }

        marks.push(Number(value));
    }

    // Calculate results
    let total = marks.reduce((sum, mark) => sum + mark, 0);
    let average = total / subjects.length;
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

    // Display student details
    document.getElementById("studentDetails").textContent =
        "Student Name: " + name + " | Roll Number: " + roll;

    // Display summary cards
    document.getElementById("total").textContent =
        total + " / 500";

    document.getElementById("average").textContent =
        average.toFixed(2);

    document.getElementById("percentage").textContent =
        percentage.toFixed(2) + "%";

    document.getElementById("grade").textContent = grade;

    // Display dashboard
    document.getElementById("dashboard").style.display = "block";

    // Find highest and lowest subjects
    let highestIndex = marks.indexOf(Math.max(...marks));
    let lowestIndex = marks.indexOf(Math.min(...marks));

    document.getElementById("highestSubject").textContent =
        "Highest Scoring Subject: " + subjects[highestIndex].name +
        " (" + marks[highestIndex] + ")";

    document.getElementById("lowestSubject").textContent =
        "Lowest Scoring Subject: " + subjects[lowestIndex].name +
        " (" + marks[lowestIndex] + ")";

    // Overall status
    let failedCount = marks.filter(mark => mark < 40).length;

    document.getElementById("overallStatus").textContent =
        failedCount === 0
        ? "Overall Result: Passed in all subjects."
        : "Overall Result: " + failedCount + " subject(s) need improvement.";

    // Subject-wise results
    let resultsContainer = document.getElementById("subjectResults");
    resultsContainer.innerHTML = "";

    subjects.forEach((subject, index) => {

        let passed = marks[index] >= 40;

        let result = document.createElement("div");
        result.className = "result-item";

        let subjectName = document.createElement("span");
        subjectName.textContent = subject.name + ": " + marks[index];

        let status = document.createElement("span");
        status.textContent = passed ? "PASS" : "FAIL";
        status.className = passed ? "pass" : "fail";

        result.appendChild(subjectName);
        result.appendChild(status);

        resultsContainer.appendChild(result);
    });

    // Create or update chart
    let ctx = document.getElementById("performanceChart");

    if (performanceChart !== null) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(ctx, {

        type: "bar",

        data: {
            labels: subjects.map(subject => subject.name),

            datasets: [{
                label: "Marks Obtained",
                data: marks,
                backgroundColor: marks.map(mark =>
                    mark >= 40 ? "#4169a1" : "#dc6666"
                ),
                borderRadius: 6,
                barThickness: 35
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    display: true
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: "Marks"
                    }
                },

                x: {
                    title: {
                        display: true,
                        text: "Subjects"
                    }
                }
            }
        }

    });

}

// Reset dashboard
function resetDashboard() {

    document.getElementById("studentName").value = "";
    document.getElementById("rollNumber").value = "";

    let fields = ["java", "python", "dbms", "maths", "networks"];

    fields.forEach(id => {
        document.getElementById(id).value = "";
    });

    document.getElementById("dashboard").style.display = "none";

    if (performanceChart !== null) {
        performanceChart.destroy();
        performanceChart = null;
    }
}

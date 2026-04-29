function clearAll() {
    document.getElementById("result").innerHTML = "";
}

function generateMarksheet() {

    let s1 = document.getElementById("s1").value;
    let s2 = document.getElementById("s2").value;
    let s3 = document.getElementById("s3").value;
    let s4 = document.getElementById("s4").value;
    let s5 = document.getElementById("s5").value;
    let totalMarks = document.getElementById("total").value;

    if (s1 === "" || s2 === "" || s3 === "" || s4 === "" || s5 === "" || totalMarks === "") {
        document.getElementById("result").innerHTML =
            `<p style="color:red;">⚠️ Please fill all fields first!</p>`;
        return;
    }

    s1 = Number(s1);
    s2 = Number(s2);
    s3 = Number(s3);
    s4 = Number(s4);
    s5 = Number(s5);
    totalMarks = Number(totalMarks);

    if (totalMarks <= 0) {
        document.getElementById("result").innerHTML =
            `<p style="color:red;">⚠️ Total marks must be greater than 0!</p>`;
        return;
    }

    let obtained = s1 + s2 + s3 + s4 + s5;
    let percentage = (obtained / totalMarks) * 100;

    let grade, remarks, color;

    if (percentage >= 80) {
        grade = "A-one";
        remarks = "Excellent";
        color = "#22c55e";
    }
    else if (percentage >= 70) {
        grade = "A";
        remarks = "Good";
        color = "#3b82f6";
    }
    else if (percentage >= 60) {
        grade = "B";
        remarks = "Need Improvement";
        color = "#f59e0b";
    }
    else {
        grade = "Fail";
        remarks = "Sorry";
        color = "#ef4444";
    }

    document.getElementById("result").innerHTML = `
        <h5>Total Marks: ${totalMarks}</h5>
        <h5>Obtained Marks: ${obtained}</h5>
        <h5>Percentage: ${percentage.toFixed(2)}%</h5>
        <h5 style="color:${color}">Grade: ${grade}</h5>
        <h6>Remarks: ${remarks}</h6>
    `;
}
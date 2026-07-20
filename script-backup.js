if(localStorage.getItem("notesCount") === null){
    localStorage.setItem("notesCount", "0");
}

if(localStorage.getItem("quizCount") === null){
    localStorage.setItem("quizCount", "0");
}

function generateNotes() {

    const topic = document.getElementById("topic").value;
    const output = document.getElementById("output");

    if(topic === ""){
        output.innerHTML = "Please enter a topic.";
        return;
    }

    let notesCount =
        parseInt(localStorage.getItem("notesCount"));

    localStorage.setItem(
        "notesCount",
        notesCount + 1
    );

    output.innerHTML =
        "<h2>" + topic + "</h2>" +
        "<p>" + topic + " is an important concept used in education and technology.</p>" +
        "<p>It helps students gain knowledge and improve understanding.</p>";
}

function generateQuiz() {

    const topic = document.getElementById("quizTopic").value;
    const output = document.getElementById("quizOutput");

    if(topic === ""){
        output.innerHTML = "Please enter a topic.";
        return;
    }

    let quizCount =
        parseInt(localStorage.getItem("quizCount"));

    localStorage.setItem(
        "quizCount",
        quizCount + 1
    );

    output.innerHTML =
        "<h2>" + topic + " Quiz</h2>" +
        "<p>1. What is " + topic + "?</p>" +
        "<p>2. Mention one application of " + topic + ".</p>" +
        "<p>3. Mention one advantage of " + topic + ".</p>";
}

function solveDoubt() {

    const doubt = document.getElementById("doubtInput").value;
    const output = document.getElementById("doubtOutput");

    if(doubt === ""){
        output.innerHTML = "Please enter a question.";
        return;
    }

    output.innerHTML =
        "<h2>Answer</h2>" +
        "<p>" + doubt + " is an important concept that helps students understand the topic better.</p>";
}
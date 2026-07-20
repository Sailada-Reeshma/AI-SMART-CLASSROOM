const API_KEY = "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";

if(localStorage.getItem("notesCount") === null){
    localStorage.setItem("notesCount","0");
}

if(localStorage.getItem("quizCount") === null){
    localStorage.setItem("quizCount","0");
}

/* NOTES GENERATOR */

async function generateNotes(){

    const topic = document.getElementById("topic").value;
    const output = document.getElementById("output");

    if(topic.trim() === ""){
        output.innerHTML = "Please enter a topic.";
        return;
    }

    output.innerHTML = "Generating AI notes...";

    try{

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": "Bearer " + API_KEY,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openai/gpt-3.5-turbo",
                    messages: [
                        {
                            role: "user",
                            content:
"Generate well-structured study notes on " +
topic +
". Use proper headings, bullet points, spacing and short paragraphs. Include Definition, Key Concepts, Applications, Advantages and Conclusion. Make it easy for students to read."
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        output.innerHTML =
data.choices[0].message.content
.replace(/\n/g, "<br>");
        let notesCount =
        parseInt(localStorage.getItem("notesCount"));

        localStorage.setItem(
            "notesCount",
            notesCount + 1
        );

    }
    catch(error){

        output.innerHTML =
        "Error: " + error.message;
    }
}

/* QUIZ GENERATOR */

async function generateQuiz(){

    const topic = document.getElementById("quizTopic").value;
    const output = document.getElementById("quizOutput");

    if(topic.trim() === ""){
        output.innerHTML = "Please enter a topic.";
        return;
    }

    output.innerHTML = "Generating AI quiz...";

    try{

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": "Bearer " + API_KEY,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openai/gpt-3.5-turbo",
                    messages: [
                        {
                            role: "user",
                           content:
"Generate 5 multiple choice questions on " +
topic +
". Each question must have options A, B, C and D. Put each option on a new line. Leave a blank line between questions. Show the correct answer after each question."
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        output.innerHTML =
data.choices[0].message.content
.replace(/\n/g, "<br>");

        let quizCount =
        parseInt(localStorage.getItem("quizCount"));

        localStorage.setItem(
            "quizCount",
            quizCount + 1
        );

    }
    catch(error){

        output.innerHTML =
        "Error: " + error.message;
    }
}

/* DOUBT SOLVER */

async function solveDoubt(){

    const doubt =
    document.getElementById("doubtInput").value;

    const output =
    document.getElementById("doubtOutput");

    if(doubt.trim() === ""){
        output.innerHTML = "Please enter a question.";
        return;
    }

    output.innerHTML = "Thinking...";

    try{

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": "Bearer " + API_KEY,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openai/gpt-3.5-turbo",
                    messages: [
                        {
                            role: "user",
                            content: doubt
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        output.innerHTML =
data.choices[0].message.content
.replace(/\n/g, "<br>");

    }
    catch(error){

        output.innerHTML =
        "Error: " + error.message;
    }
}
function getProblemData() {
  const title =
    document.querySelector("div.text-title-large")
      ?.innerText || "";

  const description =
    document.querySelector(
      '[data-track-load="description_content"]'
    )?.innerText || "";

  return {
    title,
    description
  };
}
function getCode() {

  const code =
    document.querySelector(".view-lines")
      ?.innerText || "";

  return code;
}
let hintLevel = 0;
let currentProblem = "";
// Mentor Button

const mentorButton = document.createElement("button");

mentorButton.innerText = "🧠 Mentor";

mentorButton.style.position = "fixed";
mentorButton.style.bottom = "20px";
mentorButton.style.right = "20px";
mentorButton.style.zIndex = "9999";
mentorButton.style.padding = "12px 20px";
mentorButton.style.borderRadius = "12px";
mentorButton.style.border = "none";
mentorButton.style.cursor = "pointer";

document.body.appendChild(mentorButton);

// Mentor Panel

const panel = document.createElement("div");

panel.innerHTML = `
<h2
id="mentor-home"
style="
margin:0;
font-size:20px;
font-weight:700;
color:#111827;
cursor:pointer;
user-select:none;
">
🧠 CodeMentor AI
</h2>

<p
id="hint-level"
style="
margin-top:6px;
margin-bottom:14px;
font-size:14px;
color:#6b7280;
">
Ready to help
</p>

<div
id="mentor-content"
style="
height:180px;
overflow-y:auto;
padding:12px;
background:#f9fafb;
border:1px solid #e5e7eb;
border-radius:10px;
font-size:15px;
line-height:1.6;
color:#111827;
"
>

Welcome!

<br><br>

Select one of the tools below to begin.

</div>

<div
style="
margin-top:20px;
display:grid;
grid-template-columns:1fr 1fr;
gap:10px;
"
>

<button id="hint-btn">Hint</button>

<button id="analyze-btn">Analyze</button>

<button id="interview-btn">Interview</button>

<button id="roadmap-btn">Roadmap</button>

</div>
`;

panel.style.position = "fixed";
panel.style.right = "20px";
panel.style.bottom = "80px";
panel.style.width = "400px";
panel.style.background = "white";
panel.style.borderRadius = "16px";
panel.style.padding = "22px";
panel.style.border = "1px solid #d1d5db";
panel.style.boxShadow =
"0 10px 30px rgba(0,0,0,0.18)";
panel.style.zIndex = "999999";
panel.style.display = "none";


document.body.appendChild(panel);
const style = document.createElement("style");

style.textContent = `
#mentor-content::-webkit-scrollbar{
    width:6px;
}

#mentor-content::-webkit-scrollbar-track{
    background:transparent;
}

#mentor-content::-webkit-scrollbar-thumb{
    background:#cbd5e1;
    border-radius:10px;
}

#mentor-content::-webkit-scrollbar-thumb:hover{
    background:#94a3b8;
}
`;

document.head.appendChild(style);
const buttons = panel.querySelectorAll("button");

buttons.forEach(btn => {

    btn.style.padding = "12px";

    btn.style.fontSize = "15px";

    btn.style.fontWeight = "600";

    btn.style.border = "none";

    btn.style.borderRadius = "10px";

    btn.style.cursor = "pointer";

    btn.style.transition = "0.2s";

});


const buttonIds = [
    "hint-btn",
    "analyze-btn",
    "interview-btn",
    "roadmap-btn"
];

buttonIds.forEach(id => {

    const btn = document.getElementById(id);

    btn.style.background = "#374151";
    btn.style.color = "white";

});
function setActiveButton(activeId) {

    const buttonIds = [
        "hint-btn",
        "analyze-btn",
        "interview-btn",
        "roadmap-btn"
    ];

    buttonIds.forEach(id => {

        const btn = document.getElementById(id);

        if (id === activeId) {
            btn.style.background = "#2563eb";
        }
        else {
            btn.style.background = "#374151";
        }

    });

}

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.03)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});
mentorButton.addEventListener("click", () => {

  panel.style.display =
    panel.style.display === "none"
      ? "block"
      : "none";

});

// Get Hint

document.addEventListener("click", (e) => {

  if (e.target.id === "hint-btn") {
    setActiveButton("hint-btn");
    const problem = getProblemData();
    if (currentProblem !== problem.title) {
    currentProblem = problem.title;
    hintLevel = 1;
    document.getElementById("hint-btn").disabled = false;
    document.getElementById("hint-btn").innerText =
        "Hint";
    } 
    document.getElementById(
    "hint-level"
    ).innerText =
    "Hint Level: " + hintLevel;

    

    document.getElementById(
      "mentor-content"
    ).innerText = "Generating hint...";

    chrome.runtime.sendMessage(
    {
        type: "GET_HINT",

        level: hintLevel,

        problem:
            problem.title +
            "\n\n" +
            problem.description
    },

      (response) => {

        const mentorContent =
        document.getElementById("mentor-content");

        mentorContent.style.overflowY = "auto";

        mentorContent.innerText =
            response?.hint || "Error";

        const currentLevel = hintLevel;

        document.getElementById(
        "hint-level"
        ).innerText =
        "Hint Level: " + currentLevel;

        if (hintLevel < 4) {
          hintLevel++;
}
        else {
            document.getElementById("hint-btn").disabled = true;
            document.getElementById("hint-btn").innerText =
                "Max Hint Reached";
            document.getElementById("hint-level").innerText =
                "Hint Level: 4 (Maximum)";
        }
    }
    );
  }

});


document.addEventListener("click", (e) => {

  if (e.target.id === "interview-btn") {

    setActiveButton("interview-btn");
    const problem = getProblemData();
    document.getElementById(
    "hint-level"
    ).innerText =
    "Interview Mode";

    document.getElementById(
      "mentor-content"
    ).innerText =
    "Generating interview questions...";

    chrome.runtime.sendMessage(
      {
        type: "INTERVIEW_MODE",

        problem:
          problem.title +
          "\n\n" +
          problem.description
      },

      (response) => {

      const mentorContent =
        document.getElementById("mentor-content");

      mentorContent.style.overflowY = "auto";

      mentorContent.innerText =
        response.questions ||
        "Could not generate questions.";

      }
    );
  }

});


document.addEventListener("click", (e) => {

  if (e.target.id === "analyze-btn") {
    setActiveButton("analyze-btn");
    const problem = getProblemData();
    const code = getCode();
    document.getElementById(
    "hint-level"
    ).innerText =
    "Code Analysis";

    document.getElementById(
      "mentor-content"
    ).innerText =
      "Analyzing your code...";

    chrome.runtime.sendMessage(
      {
        type: "ANALYZE_CODE",

        problem:
          problem.title +
          "\n\n" +
          problem.description,

        code: code
      },

      (response) => {

        const mentorContent =
          document.getElementById("mentor-content");

        mentorContent.style.overflowY = "auto";

        mentorContent.innerText =
          response.analysis ||
          "Could not analyze.";
      }
    );
  }

});


document.addEventListener("click", (e) => {

  if (e.target.id === "roadmap-btn") {

    setActiveButton("roadmap-btn");

    const problem = getProblemData();

    document.getElementById(
      "hint-level"
    ).innerText =
      "Learning Roadmap";

    document.getElementById(
      "mentor-content"
    ).innerText =
      " Generating roadmap...";

    chrome.runtime.sendMessage(
      {
        type: "ROADMAP",

        problem:
          problem.title +
          "\n\n" +
          problem.description
      },

      (response) => {

        const mentorContent =
          document.getElementById("mentor-content");

        mentorContent.style.overflowY = "auto";

        mentorContent.innerText =
          response.roadmap ||
          "Could not generate roadmap.";

      }
    );

  }

});

document.getElementById("mentor-home").addEventListener("click", () => {

    // Reset active buttons
    const buttonIds = [
        "hint-btn",
        "analyze-btn",
        "interview-btn",
        "roadmap-btn"
    ];

    buttonIds.forEach(id => {

        const btn = document.getElementById(id);

        btn.style.background = "#374151";
        btn.style.color = "white";

    });

    // Reset hint level
    hintLevel = 0;

    // Enable Hint button again
    const hintBtn = document.getElementById("hint-btn");

    hintBtn.disabled = false;
    hintBtn.innerText = "Hint";

    // Reset title
    document.getElementById("hint-level").innerText =
    "Ready to help";

    // Reset content
    document.getElementById("mentor-content").innerHTML = `
 <strong>Welcome!</strong>

<br><br>

Select one of the tools below to begin.
`;

});

const home = document.getElementById("mentor-home");

home.style.transition = "0.2s ease";

home.addEventListener("mouseenter", () => {
    home.style.color = "#2563eb";
    home.style.transform = "scale(1.02)";
});

home.addEventListener("mouseleave", () => {
    home.style.color = "#111827";
    home.style.transform = "scale(1)";
});
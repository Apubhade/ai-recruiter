const API = "http://localhost:3000";
let currentStep = 1;

// Show steps
function showStep(step) {
  currentStep = step;

  for (let i = 1; i <= 5; i++) {
    document.getElementById("step" + i).style.display = "none";
  }

  document.getElementById("step" + step).style.display = "block";

  // Progress bar
  document.getElementById("progress").style.width = (step * 20) + "%";

  // AI Suggestions
  if (step === 2) suggestSkills();

  // AI Summary
  if (step === 5) generateSummary();
}

function nextStep(step) {
  showStep(step);
}

function prevStep(step) {
  showStep(step);
}

// 🤖 AI Skill Suggestion
function suggestSkills() {
  const skills = document.getElementById("skills").value;

  if (skills.includes("HTML")) {
    document.getElementById("suggestions").innerText =
      "💡 Suggestion: Add CSS, JavaScript";
  }
}

// 🤖 AI Summary
function generateSummary() {
  const skills = document.getElementById("skills").value;
  const exp = document.getElementById("experience").value;

  document.getElementById("summary").innerText =
    "AI Summary: Skilled in " + skills + " with experience in " + exp;
}

// Submit
function submitAll() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const skills = document.getElementById("skills").value.split(",");
  const experience = document.getElementById("experience").value;
  const projects = document.getElementById("projects").value;

  fetch(API + "/signup", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email, password })
  });

  fetch(API + "/profile", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, skills, experience, projects })
  }).then(() => {
    alert("Profile Submitted 🚀");
    showStep(1);
  });
}

// Recruiter View
function loadCandidates() {
  fetch(API + "/candidates")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("list");
      list.innerHTML = "";

      data.forEach(u => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <h3>${u.name}</h3>
          <p>${u.summary || ""}</p>
        `;
        list.appendChild(card);
      });
    });
}

// Start
showStep(1);
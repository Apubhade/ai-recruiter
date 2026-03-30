const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = "data.json";

// Test route (IMPORTANT)
app.get("/", (req, res) => {
  res.send("Server is working");
});

// Read data
function readData() {
  try {
    return JSON.parse(fs.readFileSync(FILE));
  } catch {
    return [];
  }
}

// Write data
function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// Signup
app.post("/signup", (req, res) => {
  const users = readData();
  users.push(req.body);
  writeData(users);
  res.send("User Created");
});

// Profile
app.post("/profile", (req, res) => {
  const { email, skills, experience, projects } = req.body;
  let users = readData();

  users = users.map(u => {
    if (u.email === email) {
      const summary = `Skilled in ${skills.join(", ")} with experience in ${experience}`;
      return { ...u, skills, experience, projects, summary };
    }
    return u;
  });

  writeData(users);
  res.send("Profile Saved");
});

// Candidates
app.get("/candidates", (req, res) => {
  res.json(readData());
});

// 🔥 CHANGE PORT TO 3000
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
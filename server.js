import express from "express";
const app = express();
const PORT = 3000;

app.use(express.json());

// Hardcoded user
const user = {
  username: "admin",
  password: "1234"
};

// API Login Route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    return res.json({
      success: true,
      message: "Login successful!"
    });
  }

  return res.json({
    success: false,
    message: "Invalid credentials"
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

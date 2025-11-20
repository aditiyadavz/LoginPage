import readline from "readline";

// Hardcoded user
const user = {
  username: "admin",
  password: "1234"
};

// Setup console input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("=== Console Login Simulation ===");

// Ask Username
rl.question("Enter username: ", (usernameInput) => {

  // Ask Password
  rl.question("Enter password: ", (passwordInput) => {

    if (usernameInput === user.username && passwordInput === user.password) {
      console.log("\n✅ Login successful!");
    } else {
      console.log("\n❌ Invalid credentials!");
    }

    rl.close();
  });

});

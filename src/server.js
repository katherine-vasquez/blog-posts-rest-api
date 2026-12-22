

const app = require("./app");
const pool = require("./db/config");

const PORT = process.env.PORT || 3000;

pool.query("SELECT 1")
  .then(() => console.log("🟢 PostgreSQL connected"))
  .catch((err) => console.error("Database error:", err));

app.get("/", (req, res) => {
  res.send("🚀 API is running");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
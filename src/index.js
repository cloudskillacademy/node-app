const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send({
    message: "Hello from your sample Node + Express app!",
    time: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => {
  res.send({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


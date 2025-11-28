const express = require("express");
const app = express();

const port = 5000;
const path = require("path");
app.use(express.static("./public"));

app.get("/", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./menu-app/index.html"));
});

app.use((req, res) => {
  res.status(404).send("Resource not found");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}!!...`);
});

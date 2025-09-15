const express = require("express")
const cookieParser = require("cookie-parser");
const authMiddleware = require("../middlewares/auth.middleware");

const PORT = process.env.PORT || 8080;
const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/' ,require("./config/auth"));
app.get("/cookie",authMiddleware, (req,res) => {
  res.send("Hello")
})

app.listen(PORT, () => {
  console.log("Server is running ...");
});
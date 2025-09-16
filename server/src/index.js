const express = require("express")
const cookieParser = require("cookie-parser");
const authMiddleware = require("../middlewares/auth.middleware");
const cors = require("cors")
const {router: dynamicRouter} = require("../endpoints/endpoint")

const PORT = process.env.PORT || 8080;
const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}))

app.use('/' ,require("./config/auth"));
app.use('/api/project',authMiddleware, require("../routes/project.route"))
app.use('/api/endpoint',authMiddleware, require("../routes/endpoint.route"))
app.use(`/craft`, dynamicRouter )

app.get("/cookie",authMiddleware, (req,res) => {
  res.send("Hello")
})

app.listen(PORT, () => {
  console.log("Server is running ...");
});
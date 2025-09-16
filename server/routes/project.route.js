const { createProject, getProjectById } = require("../controllers/project.controller")

const router = require("express").Router()


router.post("/", createProject)
router.get("/:id", getProjectById)

module.exports = router
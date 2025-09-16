const { createEndPoints, getEndPointById, getEndPointsByProjectId } = require("../controllers/endpoints.controller")

const router = require("express").Router()


router.post("/:projectId", createEndPoints)
router.get("/:projectId/endpoints", getEndPointsByProjectId)
router.get("/:id", getEndPointById)

module.exports = router
const { getRequest } = require("../controllers/userEndpoint.controller")
const endpointCreator = require("../utils/endpointCreator")

const router = require("express").Router()

const endpointGet = (projectId, endpointPath) => {
    const craftEndpoint = endpointCreator(projectId, endpointPath)
    console.log(craftEndpoint)
    router.get(craftEndpoint, getRequest)
}

module.exports = {router, endpointGet}
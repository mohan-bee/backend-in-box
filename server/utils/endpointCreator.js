 const  endpointCreator = (projectId, path)  => {
    return `/${projectId}/:endPointId${path}`
}

module.exports = endpointCreator